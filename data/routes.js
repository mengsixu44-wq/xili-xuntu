var routes = [
  {
    "id": 1,
    "name": "县城一日精华游",
    "days": 1,
    "summary": "逛古建、登凤山、品美食，一日看尽秦安千年风华。",
    "color": "#C03A2B",
    "stops": [
      {
        "attractionId": 3,
        "time": "08:30-09:30",
        "tips": "参观般若殿和县博物馆，了解秦安历史文化脉络",
        "travel": "步行3分钟"
      },
      {
        "attractionId": 4,
        "time": "09:30-10:15",
        "tips": "欣赏明代彩画和琉璃盘龙，感受儒学文化",
        "travel": "步行5分钟"
      },
      {
        "attractionId": 7,
        "time": "10:15-11:00",
        "tips": "漫步明清古街，逛匾额展览馆，购特色文创",
        "travel": "步行8分钟"
      },
      {
        "attractionId": 2,
        "time": "11:00-13:00",
        "tips": "登泰山庙、蓬莱阁，俯瞰县城全景；午餐可在凤山周边品尝酸辣肚丝汤",
        "travel": "打车10分钟"
      },
      {
        "attractionId": 11,
        "time": "15:00-17:00",
        "tips": "午后前往花篅子赏花拍照，傍晚欣赏\"印台云锁\"景观"
      }
    ],
    "polyline": {
      "points": [
        {
          "latitude": 34.859,
          "longitude": 105.675
        },
        {
          "latitude": 34.859,
          "longitude": 105.672
        },
        {
          "latitude": 34.857,
          "longitude": 105.673
        },
        {
          "latitude": 34.855,
          "longitude": 105.674
        },
        {
          "latitude": 34.852,
          "longitude": 105.688
        }
      ],
      "color": "#C03A2B",
      "width": 4
    },
    "tips": "全程在县城范围内，步行+短途打车即可。建议穿舒适徒步鞋，凤山有登山台阶。",
    "transport": "步行 + 打车（县城内起步价5元）",
    "stats": {
      "stops": 5,
      "duration": "约1天",
      "distance": "约5公里（全程步行）"
    }
  },
  {
    "id": 2,
    "name": "寻根祭祖深度二日游",
    "days": 2,
    "summary": "探访大地湾文明之源，拜谒女娲诞生圣地，追寻三国古战场遗迹。",
    "color": "#D4A853",
    "stops": [
      {
        "attractionId": 1,
        "day": 1,
        "time": "上午 09:00-12:00",
        "tips": "从县城出发约1小时车程。先参观博物馆了解文化背景，再前往遗址区。重点看F901宫殿遗址、地画、彩陶等",
        "travel": "驾车60分钟"
      },
      {
        "attractionId": 8,
        "day": 1,
        "time": "下午 13:30-15:30",
        "tips": "在陇城古镇午餐，推荐大地湾暖锅、莲花锅盔。参观古镇风貌和城墙遗址",
        "travel": "步行5分钟"
      },
      {
        "attractionId": 5,
        "day": 1,
        "time": "下午 15:30-17:00",
        "tips": "拜女娲祠、探女娲洞、看风沟风台等女娲文化遗存",
        "travel": "驾车5分钟"
      },
      {
        "attractionId": 6,
        "day": 1,
        "time": "下午 17:00-18:00",
        "tips": "街亭古战场距女娲祠约3公里，可一并游览",
        "travel": "驾车3分钟"
      },
      {
        "attractionId": 3,
        "day": 2,
        "time": "上午 09:00-10:00",
        "tips": "返回县城，参观兴国寺般若殿和博物馆",
        "travel": "驾车60分钟（返程）"
      },
      {
        "attractionId": 2,
        "day": 2,
        "time": "上午 10:30-12:30",
        "tips": "登凤山，访泰山庙古建筑群，观蓬莱阁",
        "travel": "步行8分钟"
      },
      {
        "attractionId": 10,
        "day": 2,
        "time": "下午 14:00-17:00",
        "tips": "前往千户杏树湾，体验星空房、露营基地、菊园漫步",
        "travel": "驾车30分钟"
      }
    ],
    "polyline": {
      "points": [
        {
          "latitude": 34.86,
          "longitude": 105.68
        },
        {
          "latitude": 35.0114,
          "longitude": 105.9075
        },
        {
          "latitude": 35.023,
          "longitude": 105.893
        },
        {
          "latitude": 35.022,
          "longitude": 105.891
        },
        {
          "latitude": 35.018,
          "longitude": 105.885
        },
        {
          "latitude": 34.86,
          "longitude": 105.68
        },
        {
          "latitude": 34.859,
          "longitude": 105.675
        },
        {
          "latitude": 34.855,
          "longitude": 105.674
        },
        {
          "latitude": 34.818,
          "longitude": 105.622
        }
      ],
      "color": "#D4A853",
      "width": 4
    },
    "tips": "第一天行程较远（约50公里），建议包车或自驾。陇城镇有娲乡农园可供住宿，第二天返回县城。",
    "transport": "包车/自驾（县城至陇城镇约1小时）",
    "stats": {
      "stops": 7,
      "duration": "2天1夜",
      "distance": "约100公里"
    }
  },
  {
    "id": 3,
    "name": "乡村生态休闲游",
    "days": 1,
    "summary": "徜徉万亩桃花源，漫步艺术村落，体验田园诗意生活。",
    "color": "#2E7D32",
    "stops": [
      {
        "attractionId": 9,
        "time": "上午 09:00-11:30",
        "tips": "春季赏万亩桃花，夏秋体验蜜桃采摘。参观田园美术馆",
        "travel": "驾车10分钟"
      },
      {
        "attractionId": 12,
        "time": "上午 11:30-12:30",
        "tips": "参观当代艺术装置，感受乡村与艺术的融合",
        "travel": "驾车5分钟"
      },
      {
        "attractionId": 15,
        "time": "下午 13:30-14:30",
        "tips": "观看传统彩陶制作工艺，亲手体验制陶乐趣",
        "travel": "驾车25分钟"
      },
      {
        "attractionId": 14,
        "time": "下午 15:30-17:30",
        "tips": "牡丹花期赏花（4-5月），其他季节可体验周边农家乐"
      }
    ],
    "polyline": {
      "points": [
        {
          "latitude": 34.872,
          "longitude": 105.702
        },
        {
          "latitude": 34.842,
          "longitude": 105.715
        },
        {
          "latitude": 34.87,
          "longitude": 105.72
        },
        {
          "latitude": 34.908,
          "longitude": 105.638
        }
      ],
      "color": "#2E7D32",
      "width": 4
    },
    "tips": "以县城周边乡村为主，适合春季桃花季或夏秋采摘季出行。沿途有多家农家乐可供午餐。",
    "transport": "自驾/包车（景点间车程10-30分钟）",
    "stats": {
      "stops": 4,
      "duration": "约1天",
      "distance": "约35公里"
    }
  }
]

var seasons = [
  {
    "name": "春·桃花",
    "icon": "/",
    "desc": "4月万亩桃花盛开，参加秦安桃花会，漫步粉色花海",
    "color": "#C4717A",
    "months": "3-5月"
  },
  {
    "name": "夏·蜜桃",
    "icon": "/",
    "desc": "7-8月蜜桃成熟，亲手采摘\"中华名果\"，品尝夏日甜蜜",
    "color": "#A0332E",
    "months": "6-8月"
  },
  {
    "name": "秋·苹果",
    "icon": "/",
    "desc": "9-10月苹果飘香，万亩果园红艳艳，体验丰收喜悦",
    "color": "#8B5A3C",
    "months": "9-11月"
  },
  {
    "name": "冬·雪景",
    "icon": "/",
    "desc": "冬季凤山赏雪，王尹冰雪小镇嬉雪，感受北国风光",
    "color": "#607080",
    "months": "12-2月"
  }
]

module.exports = routes
module.exports.seasons = seasons
