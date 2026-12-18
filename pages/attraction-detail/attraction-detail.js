var attractions = require('../../data/attractions.js')

Page({
  data: {
    attraction: null
  },

  onLoad: function (options) {
    var id = parseInt(options.id)

    if (!id || isNaN(id)) {
      this.setData({
        attraction: { name: '参数错误', summary: '未收到景点ID，请返回重试。ID=' + options.id, openTime: '', ticket: '', distance: '', description: '', tags: [] }
      })
      return
    }

    var attr = attractions.find(function (item) { return item.id === id })

    if (!attr) {
      this.setData({
        attraction: { name: '景点未找到', summary: '未找到ID为' + id + '的景点，可能已被移除。', openTime: '', ticket: '', distance: '', description: '', tags: [] }
      })
      return
    }

    wx.setNavigationBarTitle({ title: attr.name })
    this.setData({ attraction: attr })
  },

  openLocation: function () {
    var attr = this.data.attraction
    if (!attr || !attr.location) return
    wx.openLocation({
      latitude: attr.location.latitude,
      longitude: attr.location.longitude,
      name: attr.name,
      address: '甘肃省天水市秦安县',
      scale: 15
    })
  },

  onShareAppMessage: function () {
    var attr = this.data.attraction
    if (!attr) return { title: '羲里寻途', path: '/pages/index/index' }
    return {
      title: attr.name,
      path: '/pages/attraction-detail/attraction-detail?id=' + attr.id
    }
  }
})
