Page({
  data: {
    honors: [
      '中国名特优经济林桃之乡',
      '中国苹果之乡',
      '中国花椒之乡',
      '全国重点文物保护单位 — 大地湾遗址',
      '全国重点文物保护单位 — 兴国寺',
      '全国重点文物保护单位 — 秦安文庙',
      '中国历史文化名镇 — 陇城镇',
      '中国美丽田园 — 刘坪万亩桃园',
      '甘肃省历史文化名城'
    ]
  },

  goTransport: function () {
    wx.navigateTo({ url: '/pages/transport/transport' })
  }
})
