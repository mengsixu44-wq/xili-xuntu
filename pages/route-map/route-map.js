var routes = require('../../data/routes.js')
var attractions = require('../../data/attractions.js')

Page({
  data: {
    centerLat: 34.88,
    centerLng: 105.78,
    mapScale: 10,
    currentRoute: null,
    markers: [],
    polyline: [],
    stopList: [],
    activeStop: 0
  },

  onLoad: function (options) {
    var routeId = parseInt(options.routeId) || 1
    var route = routes.find(function (r) { return r.id === routeId })
    if (!route) route = routes[0]

    var that = this

    // Build stop names with coords
    var stopList = route.stops.map(function (stop) {
      var attr = attractions.find(function (a) { return a.id === stop.attractionId })
      return {
        name: attr ? attr.name : '未知',
        latitude: attr ? attr.location.latitude : 0,
        longitude: attr ? attr.location.longitude : 0
      }
    })

    // All markers for all attractions in this route
    var ids = []
    route.stops.forEach(function (s) {
      if (ids.indexOf(s.attractionId) === -1) ids.push(s.attractionId)
    })

    var markers = ids.map(function (id, index) {
      var attr = attractions.find(function (a) { return a.id === id })
      if (!attr) return null
      return {
        id: attr.id,
        latitude: attr.location.latitude,
        longitude: attr.location.longitude,
        title: attr.name,
        width: 30,
        height: 36,
        callout: {
          content: attr.name,
          color: '#3E2723',
          fontSize: 13,
          borderRadius: 8,
          padding: 8,
          display: 'ALWAYS'
        },
        label: {
          content: String(index + 1),
          color: '#FFFFFF',
          fontSize: 12,
          x: 15,
          y: -10
        }
      }
    }).filter(Boolean)

    var polyline = [{
      points: route.polyline.points,
      color: route.polyline.color,
      width: 6,
      arrowLine: true
    }]

    // Add all routes as thin lines for context
    routes.forEach(function (r) {
      if (r.id !== routeId) {
        polyline.push({
          points: r.polyline.points,
          color: r.polyline.color,
          width: 2,
          dottedLine: true,
          arrowLine: false
        })
      }
    })

    var firstPt = route.polyline.points[0]
    var lastPt = route.polyline.points[route.polyline.points.length - 1]

    var allPoints = route.polyline.points.slice()
    polyline.forEach(function (pl) {
      pl.points.forEach(function (p) { allPoints.push(p) })
    })

    this.setData({
      currentRoute: route,
      stopList: stopList,
      markers: markers,
      polyline: polyline,
      centerLat: (firstPt.latitude + lastPt.latitude) / 2,
      centerLng: (firstPt.longitude + lastPt.longitude) / 2
    }, function () {
      // Auto-fit map to show all markers
      var pts = markers.map(function (m) {
        return { latitude: m.latitude, longitude: m.longitude }
      })
      var mapCtx = wx.createMapContext('fullMap')
      mapCtx.includePoints({
        points: pts,
        padding: [60, 40, 200, 40]
      })
    })
  },

  focusStop: function (e) {
    var index = e.currentTarget.dataset.index
    var stop = this.data.stopList[index]
    this.setData({ activeStop: index })

    var mapCtx = wx.createMapContext('fullMap')
    mapCtx.moveToLocation({
      latitude: stop.latitude,
      longitude: stop.longitude
    })
  },

  onMarkerTap: function (e) {
    // Find the stop index
    var markerId = e.detail.markerId
    var attr = attractions.find(function (a) { return a.id === markerId })
    if (attr) {
      var idx = this.data.stopList.findIndex(function (s) {
        return Math.abs(s.latitude - attr.location.latitude) < 0.001 &&
               Math.abs(s.longitude - attr.location.longitude) < 0.001
      })
      if (idx >= 0) {
        this.setData({ activeStop: idx })
      }
    }
  },

  goBack: function () {
    wx.navigateBack()
  }
})
