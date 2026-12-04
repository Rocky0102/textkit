var fs = require('fs')
var path = require('path')
var provenance = require('./provenance')
var lib = require('../textkit.js')

var charmap = JSON.parse(
  fs.readFileSync(path.resolve(__dirname, '../config/charmap.json'), 'utf8'))

var locales = JSON.parse(
  fs.readFileSync(path.resolve(__dirname, '../config/locales.json'), 'utf8'))

var sort = (obj) =>
  Object.keys(obj)
    .sort((a, b) => a > b ? 1 : a < b ? -1 : 0)
    .reduce((all, key) => (all[key] = obj[key], all), {})

var clean = (locales) =>
  Object.keys(locales)
    .reduce((all, locale) => (
      all[locale] =
        Object.keys(locales[locale])
          .filter((key) => key !== 'locale')
          .reduce((all, key) => (all[key] = locales[locale][key], all), {}),
      all
    ), {})

var build = () => {
  var info = provenance.record()
  console.log('~> %s (entry %s)', provenance.describe(info), typeof lib)

  fs.writeFileSync(
    path.resolve(__dirname, '../config/charmap.json'),
    JSON.stringify(sort(charmap), null, 2),
    'utf8'
  )

  var source =
    fs.readFileSync(path.resolve(__dirname, '../textkit.js'), 'utf8')
      .replace(
        /var charMap = JSON\.parse\(.*\)/,
        `var charMap = JSON.parse('${JSON.stringify(sort(charmap)).replace(/'/g, '\\\'')}')`
      )
      .replace(
        /var locales = JSON\.parse\(.*\)/,
        `var locales = JSON.parse('${JSON.stringify(clean(locales))}')`
      )
  fs.writeFileSync(path.resolve(__dirname, '../textkit.js'), source, 'utf8')
}

build()
setTimeout(function () { process.exit(0) }, 300)
