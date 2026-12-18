function formatTime(date) {
  var year = date.getFullYear()
  var month = date.getMonth() + 1
  var day = date.getDate()
  return [year, month, day].map(formatNumber).join('-')
}

function formatNumber(n) {
  n = n.toString()
  return n[1] ? n : '0' + n
}

function getDistanceFromLatLon(lat1, lon1, lat2, lon2) {
  var R = 6371
  var dLat = deg2rad(lat2 - lat1)
  var dLon = deg2rad(lon2 - lon1)
  var a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2)
  var c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return (R * c).toFixed(1)
}

function deg2rad(deg) { return deg * (Math.PI / 180) }

function debounce(fn, delay) {
  delay = delay || 500
  var timer = null
  return function () {
    var ctx = this, args = arguments
    if (timer) clearTimeout(timer)
    timer = setTimeout(function () { fn.apply(ctx, args); timer = null }, delay)
  }
}

function throttle(fn, gap) {
  gap = gap || 800
  var lastTime = 0
  return function () {
    var now = Date.now()
    if (now - lastTime < gap) return
    lastTime = now
    fn.apply(this, arguments)
  }
}

module.exports = {
  formatTime: formatTime,
  getDistanceFromLatLon: getDistanceFromLatLon,
  debounce: debounce,
  throttle: throttle
}
