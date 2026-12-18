var routes = require('../../data/routes.js')
var attractions = require('../../data/attractions.js')
var seasonsData = routes.seasons || []
var ords = ['壹','贰','叁','肆','伍','陆','柒']

Page({
  _navLocked: false,
  data: {
    centerLat: 34.88, centerLng: 105.78, mapScale: 10,
    allRoutes: [], activeRoute: 1, currentRoute: null,
    markers: [], polyline: [], stopNames: [], ordinals: [],
    seasons: seasonsData
  },

  onShow: function () {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 2 })
    }
  },

  onLoad: function () {
    var simplified = routes.map(function (r) { return { id: r.id, name: r.name, color: r.color } })
    this.setData({ allRoutes: simplified })
    this.loadRoute(1)
  },

  loadRoute: function (routeId) {
    var route = routes.find(function (r) { return r.id === routeId })
    if (!route) return

    var stopNames = route.stops.map(function (s) {
      var attr = attractions.find(function (a) { return a.id === s.attractionId })
      return attr ? attr.name : '未知'
    })

    var ids = []
    route.stops.forEach(function (s) { if (ids.indexOf(s.attractionId) === -1) ids.push(s.attractionId) })

    var markers = ids.map(function (id, index) {
      var attr = attractions.find(function (a) { return a.id === id })
      if (!attr) return null
      return {
        id: attr.id, latitude: attr.location.latitude, longitude: attr.location.longitude,
        title: attr.name, width: 30, height: 36,
        callout: { content: attr.name, color: '#2C1810', bgColor: '#FFFBF5', fontSize: 13, borderRadius: 4, padding: 8, display: 'BYCLICK' },
        label: { content: String(index + 1), color: '#F0E8D8', fontSize: 12, x: 15, y: -10 }
      }
    }).filter(Boolean)

    var polyline = [{ points: route.polyline.points, color: route.polyline.color, width: 5, arrowLine: true }]

    var p0 = route.polyline.points[0], pn = route.polyline.points[route.polyline.points.length - 1]
    this.setData({
      activeRoute: routeId, currentRoute: route,
      stopNames: stopNames, ordinals: ords.slice(0, stopNames.length),
      markers: markers, polyline: polyline,
      centerLat: (p0.latitude + pn.latitude) / 2, centerLng: (p0.longitude + pn.longitude) / 2
    })
  },

  switchRoute: function (e) {
    if (this._navLocked) return
    this._navLocked = true
    var that = this
    setTimeout(function () { that._navLocked = false }, 500)
    this.loadRoute(e.currentTarget.dataset.id)
  },
  onStopTap: function (e) {
    if (this._navLocked) return
    this._navLocked = true
    var that = this
    setTimeout(function () { that._navLocked = false }, 600)
    var aid = e.currentTarget.dataset.aid
    wx.navigateTo({ url: '/pages/attraction-detail/attraction-detail?id=' + aid })
  },
  goAssistant: function () { wx.navigateTo({ url: '/pages/assistant/assistant' }) },
  onMarkerTap: function (e) { wx.navigateTo({ url: '/pages/attraction-detail/attraction-detail?id=' + e.detail.markerId }) },
  openFullMap: function () {
    if (this._navLocked) return
    this._navLocked = true
    var that = this
    setTimeout(function () { that._navLocked = false }, 500)
    wx.navigateTo({ url: '/pages/route-map/route-map?routeId=' + this.data.activeRoute })
  }
})
