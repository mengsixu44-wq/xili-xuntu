var foods = require('../../data/food.js')

var foodBgs = [
  'linear-gradient(180deg, #5C3820, #8B5A3A, #B87850)',
  'linear-gradient(180deg, #6B4020, #9B6830, #C49850)',
  'linear-gradient(180deg, #2C482C, #3D6B3D, #5A9A5A)',
  'linear-gradient(180deg, #4A3A20, #786030, #A89848)',
  'linear-gradient(180deg, #3A2840, #5C4068, #8A6098)',
  'linear-gradient(180deg, #283848, #385868, #588898)',
  'linear-gradient(180deg, #4A3020, #786040, #A89060)',
  'linear-gradient(180deg, #283448, #385068, #587898)',
  'linear-gradient(180deg, #582820, #8B4030, #B86048)',
  'linear-gradient(180deg, #284028, #3D603D, #5A885A)',
  'linear-gradient(180deg, #342844, #524068, #7E6098)',
  'linear-gradient(180deg, #502030, #783048, #A84868)'
]

Page({
  data: { foods: [] },

  onShow: function () {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 3 })
    }
  },

  onLoad: function () {
    var list = foods.map(function (item, index) {
      var hasImg = item.image && item.image.length > 0
      return Object.assign({}, item, {
        bg: foodBgs[index % foodBgs.length],
        showDetail: false,
        imgLoaded: !hasImg,     // 无图直接跳过 skeleton
        imgError: false
      })
    })
    this.setData({ foods: list })
  },

  toggleDetail: function (e) {
    var id = e.currentTarget.dataset.id
    var list = this.data.foods.map(function (item) {
      if (item.id === id) item.showDetail = !item.showDetail
      return item
    })
    this.setData({ foods: list })
  },

  goAssistant: function () {
    wx.navigateTo({ url: '/pages/assistant/assistant' })
  },

  onImgLoad: function (e) {
    var id = e.currentTarget.dataset.id
    var idx = this.data.foods.findIndex(function (x) { return x.id === id })
    if (idx >= 0) this.setData({ ['foods[' + idx + '].imgLoaded']: true })
  },

  onImgError: function (e) {
    var id = e.currentTarget.dataset.id
    var idx = this.data.foods.findIndex(function (x) { return x.id === id })
    if (idx >= 0) this.setData({ ['foods[' + idx + '].imgError']: true })
  }
})
