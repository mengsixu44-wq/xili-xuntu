var DEEPSEEK_API_KEY = 'YOUR_DEEPSEEK_API_KEY'

var attractions = require('../../data/attractions.js')
var routes = require('../../data/routes.js')
var foods = require('../../data/food.js')
var util = require('../../utils/util.js')

function buildKnowledge() {
  var parts = ['你是秦安旅游小助手，以下是秦安所有景点、美食、路线信息，请根据这些真实数据回答问题：\n']
  parts.push('=== 景点 ===')
  attractions.forEach(function (a) {
    parts.push(a.name + ' | 分类:' + a.category + ' | 标签:' + a.tags.join('/') + ' | ' + a.summary + ' | 开放:' + a.openTime + ' | 门票:' + a.ticket + ' | 位置:' + a.distance)
  })
  parts.push('=== 路线 ===')
  routes.forEach(function (r) {
    parts.push(r.name + '（' + r.days + '日游）| ' + r.summary + ' | 交通:' + r.transport)
  })
  parts.push('=== 美食 ===')
  foods.forEach(function (f) {
    parts.push(f.name + '（' + f.category + '）| ' + f.summary)
  })
  parts.push('回答要求：简短亲切，2-5句即可，结合用户偏好推荐景点，每次推荐不超过3个景点，附推荐理由。')
  return parts.join('\n')
}

var knowledgeBase = buildKnowledge()

Page({
  _sending: false,

  data: {
    messages: [],
    inputText: '',
    scrollToView: '',
    quickQuestions: [
      '带孩子玩，推荐哪里？',
      '只有半天时间，去哪好？',
      '喜欢历史文化，推荐一下',
      '想拍照打卡，哪儿出片？',
      '春天去秦安，有什么特别推荐？',
      '帮我安排一个一日游'
    ]
  },

  onLoad: function () {
    var greeting = '你好！我是秦安旅游小助手 !\n\n我了解秦安所有14个景点、3条经典路线和11道特色美食，可以根据你的喜好、时间、季节帮你推荐最适合的去处。\n\n试试告诉我：你喜欢什么类型的玩法？有多少时间？'
    var msgs = [{ role: 'assistant', content: greeting }]
    this.setData({ messages: msgs, scrollToView: 'msg-0' })
  },

  onInput: function (e) { this.setData({ inputText: e.detail.value }) },

  quickAsk: function (e) {
    if (this._sending) return
    this.setData({ inputText: e.currentTarget.dataset.q })
    this.sendMessage()
  },

  sendMessage: function () {
    if (this._sending) return

    var text = this.data.inputText.trim()
    if (!text) return

    this._sending = true
    var msgs = this.data.messages.slice()
    msgs.push({ role: 'user', content: text })

    this.setData({ messages: msgs, inputText: '', scrollToView: 'msg-' + msgs.length })

    msgs.push({ role: 'assistant', content: '', typing: true })
    var idx = msgs.length
    this.setData({ messages: msgs, scrollToView: 'msg-' + idx })

    wx.showLoading({ title: '思考中...', mask: false })

    this.callDeepSeek(msgs)
  },

  callDeepSeek: function (msgs) {
    var that = this

    var apiMessages = [{ role: 'system', content: knowledgeBase }]
    var recent = msgs.filter(function (m) { return !m.typing }).slice(-11)
    recent.forEach(function (m) {
      apiMessages.push({ role: m.role === 'assistant' ? 'assistant' : 'user', content: m.content })
    })

    wx.request({
      url: 'https://api.deepseek.com/chat/completions',
      method: 'POST',
      header: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + DEEPSEEK_API_KEY
      },
      data: {
        model: 'deepseek-chat',
        messages: apiMessages,
        temperature: 0.8,
        max_tokens: 500
      },
      success: function (res) {
        wx.hideLoading()
        that._sending = false
        var msgs = that.data.messages.slice()
        msgs = msgs.filter(function (m) { return !m.typing })

        if (res.statusCode === 200 && res.data.choices && res.data.choices[0]) {
          var reply = res.data.choices[0].message.content.trim()
          msgs.push({ role: 'assistant', content: reply })
        } else {
          wx.showToast({ title: '响应异常', icon: 'none', duration: 2000 })
          msgs.push({ role: 'assistant', content: '抱歉，API 响应异常。\n\n错误码: ' + res.statusCode })
        }
        var lastIdx = msgs.length - 1
        that.setData({ messages: msgs, scrollToView: 'msg-' + lastIdx })
      },
      fail: function (err) {
        wx.hideLoading()
        that._sending = false
        var msgs = that.data.messages.slice()
        msgs = msgs.filter(function (m) { return !m.typing })

        var toastMsg = '网络异常，请稍后重试'
        var detailMsg = ''
        if (err.errMsg.indexOf('timeout') !== -1) {
          toastMsg = '请求超时'
          detailMsg = '请求超时，请检查网络连接。'
        } else if (err.errMsg.indexOf('fail') !== -1) {
          toastMsg = '网络连接失败'
          detailMsg = '网络异常，请稍后重试。\n\n提示：需要在微信公众平台后台添加 request 合法域名：api.deepseek.com'
        } else {
          detailMsg = err.errMsg
        }

        wx.showToast({ title: toastMsg, icon: 'none', duration: 2000 })
        msgs.push({ role: 'assistant', content: detailMsg })
        var lastIdx = msgs.length - 1
        that.setData({ messages: msgs, scrollToView: 'msg-' + lastIdx })
      }
    })
  }
})
