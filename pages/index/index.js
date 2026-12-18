var attractions = require('../../data/attractions.js')
var foods = require('../../data/food.js')

// 每日推荐池（景点+美食交替）
var dailyPool = [
  { type: 'attraction', id: 1, tip: '走进八千年前的华夏第一村' },
  { type: 'food',     id: 1, tip: '秦安待客的当家花旦' },
  { type: 'attraction', id: 2, tip: '登蓬莱阁，一山融三教' },
  { type: 'food',     id: 2, tip: '秦安人早餐的灵魂' },
  { type: 'attraction', id: 5, tip: '探寻女娲诞生圣地' },
  { type: 'food',     id: 6, tip: '秋冬最暖心的那锅热汤' },
  { type: 'attraction', id: 3, tip: '七百年元代木构的坚守' },
  { type: 'food',     id: 3, tip: '蒜香浓郁，一口入魂' },
  { type: 'attraction', id: 9, tip: '万亩桃花，中国美丽田园' },
  { type: 'food',     id: 12, tip: '桃花入酒，清雅芬芳' },
  { type: 'attraction', id: 7, tip: '青石板上走出明清旧梦' },
  { type: 'food',     id: 8, tip: '一口硬两口酥三口香' },
  { type: 'attraction', id: 10, tip: '星空为被，菊香入眠' },
  { type: 'food',     id: 10, tip: '冰镇一碗，暑气全消' },
  { type: 'attraction', id: 12, tip: '黄土塬上的艺术村庄' },
]

Page({
  _navLocked: false,
  data: {
    banners: [
      { title: '大地湾遗址', sub: '华夏第一村 · 八千载文明之光', bg: 'linear-gradient(180deg, #2C1A10 0%, #3A2418 40%, #5C3826 100%)', image: '/images/大地湾遗址.jpg' },
      { title: '凤山胜境',   sub: '一山融三教 · 蓬莱阁上览秦安', bg: 'linear-gradient(180deg, #181C18 0%, #222E22 40%, #386E48 100%)', image: '/images/凤山景区.jpg' },
      { title: '万亩桃花源', sub: '中国桃之乡 · 醉美四月天',      bg: 'linear-gradient(180deg, #24101C 0%, #381830 40%, #5C2848 100%)', image: '/images/刘坪田园综合体.jpg' }
    ],
    entries: [
      { icon: '🏯', label: '景点打卡', desc: '14处精选', url: '/pages/attractions/attractions', gradient: 'linear-gradient(160deg, #8B3A2A, #B85550)' },
      { icon: '🗺️', label: '路线攻略', desc: '3条经典路线', url: '/pages/routes/routes', gradient: 'linear-gradient(160deg, #8B6838, #C4A362)' },
      { icon: '🍜', label: '美食推荐', desc: '11道风味', url: '/pages/food/food', gradient: 'linear-gradient(160deg, #4A7C59, #6BA880)' },
      { icon: '🎁', label: '特产文创', desc: '10款好物', url: '/pages/specialties/specialties', gradient: 'linear-gradient(160deg, #6B4838, #9B6E58)' }
    ],
    recommends: [],
    dailyItem: null,
    loading: true
  },

  onShow: function () {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 0 })
    }
  },

  onLoad: function () {
    var ids = [1, 2, 5, 3, 7, 9]
    var bgs = [
      'linear-gradient(180deg, #2C1A10, #3A2418, #5C3826)',
      'linear-gradient(180deg, #181C18, #222E22, #386E48)',
      'linear-gradient(180deg, #201020, #382038, #5C3868)',
      'linear-gradient(180deg, #2A1810, #402418, #6E3828)',
      'linear-gradient(180deg, #1C1410, #2E2018, #5C3E28)',
      'linear-gradient(180deg, #2C1818, #442828, #6E4848)'
    ]
    var recommends = ids.map(function (id, i) {
      var attr = attractions.find(function (a) { return a.id === id })
      return { id: attr.id, name: attr.name, tags: attr.tags.slice(0, 2), bg: bgs[i], image: attr.image }
    })
    this.setData({ recommends: recommends, loading: false })

    // 今日推荐：根据日期选
    var dayIndex = new Date().getDate() % dailyPool.length
    var pick = dailyPool[dayIndex]
    var dailyItem = null
    if (pick.type === 'attraction') {
      var attr = attractions.find(function (a) { return a.id === pick.id })
      if (attr) {
        dailyItem = {
          type: 'attraction', id: attr.id, name: attr.name, tip: pick.tip,
          bg: 'linear-gradient(135deg, #3A2010, #5C3826)',
          icon: '🏯'
        }
      }
    } else {
      var food = foods.find(function (f) { return f.id === pick.id })
      if (food) {
        dailyItem = {
          type: 'food', id: food.id, name: food.name, tip: pick.tip,
          bg: 'linear-gradient(135deg, #5A3A22, #8B5A3A)',
          icon: '🍜'
        }
      }
    }
    this.setData({ dailyItem: dailyItem })
  },

  _lockAndDo: function (fn) {
    if (this._navLocked) return
    this._navLocked = true
    var that = this
    setTimeout(function () { that._navLocked = false }, 600)
    fn.call(that)
  },

  onDailyTap: function (e) {
    var that = this
    this._lockAndDo(function () {
      var type = e.currentTarget.dataset.type
      if (type === 'attraction') {
        wx.navigateTo({ url: '/pages/attraction-detail/attraction-detail?id=' + e.currentTarget.dataset.id })
      } else {
        wx.switchTab({ url: '/pages/food/food' })
      }
    })
  },

  goAssistant: function () {
    var that = this
    this._lockAndDo(function () { wx.navigateTo({ url: '/pages/assistant/assistant' }) })
  },

  goAbout: function () {
    var that = this
    this._lockAndDo(function () { wx.navigateTo({ url: '/pages/about/about' }) })
  },

  goTransport: function () {
    var that = this
    this._lockAndDo(function () { wx.navigateTo({ url: '/pages/transport/transport' }) })
  },

  onEntry: function (e) {
    var that = this
    this._lockAndDo(function () {
      var url = e.currentTarget.dataset.url
      if (url.indexOf('specialties') !== -1) {
        wx.navigateTo({ url: url })
      } else {
        wx.switchTab({ url: url })
      }
    })
  },

  onRecTap: function (e) {
    var that = this
    this._lockAndDo(function () {
      var id = e.currentTarget.dataset.id
      wx.navigateTo({ url: '/pages/attraction-detail/attraction-detail?id=' + id })
    })
  }
})
