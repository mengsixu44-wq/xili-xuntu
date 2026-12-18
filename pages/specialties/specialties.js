var specialties = require('../../data/specialties.js')
var g = [
  'linear-gradient(180deg, #4A2028, #602838, #804050)',
  'linear-gradient(180deg, #3A1A10, #502818, #783828)',
  'linear-gradient(180deg, #1C301C, #2C482C, #406840)',
  'linear-gradient(180deg, #304020, #486030, #688040)',
  'linear-gradient(180deg, #483018, #684828, #987038)',
  'linear-gradient(180deg, #30241A, #483828, #705038)',
  'linear-gradient(180deg, #281810, #402418, #683828)',
  'linear-gradient(180deg, #241810, #3C2818, #624020)',
  'linear-gradient(180deg, #241828, #3C2848, #684068)',
  'linear-gradient(180deg, #182030, #283050, #485878)'
]

Page({
  data: {
    tabs: [
      { key: 'all', label: '全部' },
      { key: 'fruit', label: '果品特产' },
      { key: 'cultural', label: '文创好物' }
    ],
    activeTab: 'all', list: [], filteredList: []
  },

  onLoad: function () {
    var list = specialties.map(function (item, index) {
      return Object.assign({}, item, { bg: g[index % g.length], showDetail: false })
    })
    this.setData({ list: list, filteredList: list })
  },

  switchTab: function (e) {
    var key = e.currentTarget.dataset.key
    this.setData({
      activeTab: key,
      filteredList: key === 'all' ? this.data.list : this.data.list.filter(function (item) { return item.category === key })
    })
  },

  toggleDetail: function (e) {
    var id = e.currentTarget.dataset.id
    var list = this.data.filteredList.map(function (item) {
      if (item.id === id) item.showDetail = !item.showDetail
      return item
    })
    this.setData({ filteredList: list })
  }
})
