var attractions = require('../../data/attractions.js')
var tagClassMap = { history: 'tag-red', nature: 'tag-green' }
var util = require('../../utils/util.js')

var g = [
  'linear-gradient(180deg, #2C1A10, #3A2418, #5C3826)',
  'linear-gradient(180deg, #141C18, #1E2C22, #386E48)',
  'linear-gradient(180deg, #201020, #382038, #5C3868)',
  'linear-gradient(180deg, #2A1810, #402418, #6E3828)',
  'linear-gradient(180deg, #1C1410, #2E2018, #5C3E28)',
  'linear-gradient(180deg, #101820, #1E2A38, #385068)',
  'linear-gradient(180deg, #200C1C, #381830, #602848)',
  'linear-gradient(180deg, #18140C, #302818, #685030)',
  'linear-gradient(180deg, #0C1414, #182828, #304848)',
  'linear-gradient(180deg, #1C0820, #341838, #582860)',
  'linear-gradient(180deg, #0C180C, #182C18, #304828)',
  'linear-gradient(180deg, #200C04, #381808, #602810)',
  'linear-gradient(180deg, #040810, #101828, #283050)',
  'linear-gradient(180deg, #200008, #380810, #601018)',
  'linear-gradient(180deg, #041010, #0C2020, #184040)'
]

Page({
  data: {
    categories: [
      { label: '全部', value: 'all' },
      { label: '历史文化', value: 'history' },
      { label: '自然风光', value: 'nature' }
    ],
    activeCategory: 'all',
    keyword: '',
    list: [],
    filteredList: [],
    loading: true
  },

  onShow: function () {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 1 })
    }
  },

  onLoad: function () {
    var list = attractions.map(function (item, index) {
      var hasImg = item.image && item.image.length > 0
      return Object.assign({}, item, {
        bg: g[index % g.length],
        imageLabel: item.name,
        tagClass: tagClassMap[item.category] || 'tag-red',
        imgLoaded: !hasImg,
        imgError: false
      })
    })
    this.setData({ list: list, filteredList: list, loading: false })
    this._doFilterDebounced = util.debounce(this.doFilter.bind(this), 300)
  },

  onImgLoad: function (e) {
    var id = e.currentTarget.dataset.id
    var key = 'filteredList[' + this.findIndex(id) + '].imgLoaded'
    this.setData({ [key]: true })
  },

  onImgError: function (e) {
    var id = e.currentTarget.dataset.id
    var key = 'filteredList[' + this.findIndex(id) + '].imgError'
    this.setData({ [key]: true })
  },

  findIndex: function (id) {
    return this.data.filteredList.findIndex(function (x) { return x.id === id })
  },

  doFilter: function () {
    var cat = this.data.activeCategory
    var kw = this.data.keyword.trim().toLowerCase()
    var list = this.data.list
    if (cat !== 'all') {
      list = list.filter(function (x) { return x.category === cat })
    }
    if (kw) {
      list = list.filter(function (x) {
        return x.name.toLowerCase().indexOf(kw) !== -1 ||
               x.tags.some(function (t) { return t.toLowerCase().indexOf(kw) !== -1 }) ||
               x.summary.toLowerCase().indexOf(kw) !== -1
      })
    }
    this.setData({ filteredList: list })
  },

  onSearch: function (e) {
    this.setData({ keyword: e.detail.value })
    this._doFilterDebounced()
  },

  clearSearch: function () {
    this.setData({ keyword: '' })
    this.doFilter()
  },

  switchCategory: function (e) {
    this.setData({ activeCategory: e.currentTarget.dataset.value })
    this.doFilter()
  },

  goAssistant: function () {
    wx.navigateTo({ url: '/pages/assistant/assistant' })
  },

  goDetail: function (e) {
    wx.navigateTo({ url: '/pages/attraction-detail/attraction-detail?id=' + e.currentTarget.dataset.id })
  }
})
