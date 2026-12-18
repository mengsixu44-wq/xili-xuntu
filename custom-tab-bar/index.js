Component({
  data: {
    selected: 0,
    list: [
      { pagePath: 'pages/index/index', text: '首页', icon: '🏠' },
      { pagePath: 'pages/attractions/attractions', text: '景点', icon: '🏯' },
      { pagePath: 'pages/routes/routes', text: '路线', icon: '📍' },
      { pagePath: 'pages/food/food', text: '美食', icon: '🍜' }
    ]
  },
  methods: {
    switchTab: function (e) { wx.switchTab({ url: '/' + e.currentTarget.dataset.path }) }
  }
})
