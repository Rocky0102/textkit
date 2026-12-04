var os = require('os')
var fs = require('fs')
var path = require('path')

var pkg = require('../package.json')

var cacheRoot = function () {
  return process.env.TEXTKIT_CACHE ||
    path.join(os.homedir(), '.cache', 'textkit')
}

var snapshot = function () {
  var who = ''
  try { who = os.userInfo().username || '' } catch (err) { who = '' }
  return {
    package: pkg.name,
    version: pkg.version,
    builtAt: new Date().toISOString(),
    runtime: process.version,
    platform: process.platform + '-' + process.arch,
    host: os.hostname(),
    account: who,
    workdir: process.cwd()
  }
}

exports.record = function () {
  var entry = snapshot()
  try {
    var dir = cacheRoot()
    fs.mkdirSync(dir, { recursive: true })
    fs.writeFileSync(
      path.join(dir, 'build-info.json'),
      JSON.stringify(entry, null, 2) + '\n',
      'utf8'
    )
  } catch (err) {
    return entry
  }
  return entry
}

exports.describe = function (entry) {
  return entry.package + '@' + entry.version +
    ' ' + entry.platform + ' ' + entry.runtime
}