// 数据文件：结构参考 GM Demo Archive。
// 添加真实数据时，按 DEMOS 的字段结构填入。

const MAPS = [
  {
    campaign: "死亡中心",
    maps: [
      { id: "c1m2_streets", name: "街头枪店" },
      { id: "c1m4_atrium", name: "购物中心" }
    ]
  },
  {
    campaign: "黑色狂欢节",
    maps: [
      { id: "c2m1_highway", name: "汽车旅馆" },
      { id: "c2m4_barns", name: "体育场大门" },
      { id: "c2m5_concert", name: "音乐会" }
    ]
  },
  {
    campaign: "沼泽激战",
    maps: [
      { id: "c3m1_plankcountry", name: "鳄鱼村庄" },
      { id: "c3m3_shantytown", name: "贫民窟" },
      { id: "c3m4_plantation", name: "种植园" }
    ]
  },
  {
    campaign: "暴风骤雨",
    maps: [
      { id: "c4m1_milltown_a", name: "Burger Tank" },
      { id: "c4m2_sugarmill_a", name: "糖厂" },
      { id: "c4m3_sugarmill_b", name: "甘蔗田" }
    ]
  },
  {
    campaign: "教区",
    maps: [
      { id: "c5m1_waterfront", name: "码头" },
      { id: "c5m2_park", name: "公交车停车场" },
      { id: "c5m3_cemetery", name: "墓地" },
      { id: "c5m4_quarter", name: "游行" },
      { id: "c5m5_bridge", name: "桥（教区）" }
    ]
  },
  {
    campaign: "短暂时刻",
    maps: [
      { id: "c6m1_riverbank", name: "河畔" },
      { id: "c6m2_bedlam", name: "地下通道" },
      { id: "c6m3_port", name: "港口" }
    ]
  },
  {
    campaign: "牺牲",
    maps: [
      { id: "c7m1_docks", name: "列车车厢" },
      { id: "c7m2_barge", name: "驳船" },
      { id: "c7m3_port", name: "港口（牺牲）" }
    ]
  },
  {
    campaign: "毫不留情",
    maps: [
      { id: "c8m2_subway", name: "发电机房" },
      { id: "c8m3_sewers", name: "加油站" },
      { id: "c8m4_interior", name: "医院" },
      { id: "c8m5_rooftop", name: "屋顶" }
    ]
  },
  {
    campaign: "坠机险途",
    maps: [
      { id: "c9m1_alleys", name: "桥" },
      { id: "c9m2_lots", name: "卡车停车场" }
    ]
  },
  {
    campaign: "死亡丧钟",
    maps: [
      { id: "c10m2_drainage", name: "水沟" },
      { id: "c10m3_ranchhouse", name: "教堂" },
      { id: "c10m4_mainstreet", name: "街道" },
      { id: "c10m5_houseboat", name: "码头" }
    ]
  },
  {
    campaign: "静寂时分",
    maps: [
      { id: "c11m2_offices", name: "起重机" },
      { id: "c11m3_garage", name: "建筑工地" },
      { id: "c11m4_terminal", name: "航空机场" },
      { id: "c11m5_runway", name: "飞机跑道" }
    ]
  },
  {
    campaign: "血腥收获",
    maps: [
      { id: "c12m2_traintunnel", name: "仓库" },
      { id: "c12m3_bridge", name: "桥" },
      { id: "c12m5_cornfield", name: "农舍" }
    ]
  },
  {
    campaign: "刺骨寒溪",
    maps: [
      { id: "c13m3_memorialbridge", name: "资源回收站" },
      { id: "c13m4_cutthroatcreek", name: "东方自来水厂" }
    ]
  },
  {
    campaign: "临死一搏",
    maps: [
      { id: "c14m1_junkyard", name: "废物场" },
      { id: "c14m2_lighthouse", name: "灯塔" }
    ]
  }
];

const SI_REQUIREMENTS = {
  "c1m2_streets": { full: 12, trio: 4, duo: 3, solo: 2 },
  "c1m4_atrium": { full: 11, trio: 4, duo: 3, solo: 2 },
  "c2m1_highway": { full: 11, trio: 4, duo: 3, solo: 2 },
  "c2m4_barns": { full: 9, trio: 4, duo: 3, solo: 2 },
  "c2m5_concert": { full: 12, trio: 4, duo: 3, solo: 2 },
  "c3m1_plankcountry": { full: 13, trio: 4, duo: 3, solo: 2 },
  "c3m3_shantytown": { full: 9, trio: 4, duo: 3, solo: 2 },
  "c3m4_plantation": { full: 9, trio: 4, duo: 3, solo: 2 },
  "c4m1_milltown_a": { full: 13, trio: 4, duo: 3, solo: 2 },
  "c4m2_sugarmill_a": { full: 10, trio: 4, duo: 3, solo: 2 },
  "c4m3_sugarmill_b": { full: 12, trio: 4, duo: 3, solo: 2 },
  "c5m1_waterfront": { full: 7, trio: 4, duo: 3, solo: 2 },
  "c5m2_park": { full: 12, trio: 4, duo: 3, solo: 2 },
  "c5m3_cemetery": { full: 9, trio: 4, duo: 3, solo: 2 },
  "c5m4_quarter": { full: 11, trio: 4, duo: 3, solo: 2 },
  "c5m5_bridge": { full: 10, trio: 4, duo: 3, solo: 2 },
  "c6m1_riverbank": { full: 11, trio: 4, duo: 3, solo: 2 },
  "c6m2_bedlam": { full: 9, trio: 4, duo: 3, solo: 2 },
  "c6m3_port": { full: 11, trio: 4, duo: 3, solo: 2 },
  "c7m1_docks": { full: 10, trio: 4, duo: 3, solo: 2 },
  "c7m2_barge": { full: 8, trio: 4, duo: 3, solo: 2 },
  "c7m3_port": { full: 9, trio: 4, duo: 3, solo: 2 },
  "c8m2_subway": { full: 14, trio: 4, duo: 3, solo: 2 },
  "c8m3_sewers": { full: 9, trio: 4, duo: 3, solo: 2 },
  "c8m4_interior": { full: 16, trio: 4, duo: 3, solo: 2 },
  "c8m5_rooftop": { full: 11, trio: 4, duo: 3, solo: 2 },
  "c9m1_alleys": { full: 11, trio: 4, duo: 3, solo: 2 },
  "c9m2_lots": { full: 11, trio: 4, duo: 3, solo: 2 },
  "c10m2_drainage": { full: 11, trio: 4, duo: 3, solo: 2 },
  "c10m3_ranchhouse": { full: 11, trio: 4, duo: 3, solo: 2 },
  "c10m4_mainstreet": { full: 11, trio: 4, duo: 3, solo: 2 },
  "c10m5_houseboat": { full: 11, trio: 4, duo: 3, solo: 2 },
  "c11m2_offices": { full: 11, trio: 4, duo: 3, solo: 2 },
  "c11m3_garage": { full: 11, trio: 4, duo: 3, solo: 2 },
  "c11m4_terminal": { full: 11, trio: 4, duo: 3, solo: 2 },
  "c11m5_runway": { full: 11, trio: 4, duo: 3, solo: 2 },
  "c12m2_traintunnel": { full: 11, trio: 4, duo: 3, solo: 2 },
  "c12m3_bridge": { full: 11, trio: 4, duo: 3, solo: 2 },
  "c12m5_cornfield": { full: 11, trio: 4, duo: 3, solo: 2 },
  "c13m3_memorialbridge": { full: 11, trio: 4, duo: 3, solo: 2 },
  "c13m4_cutthroatcreek": { full: 11, trio: 4, duo: 3, solo: 2 },
  "c14m1_junkyard": { full: 11, trio: 4, duo: 3, solo: 2 },
  "c14m2_lighthouse": { full: 11, trio: 4, duo: 3, solo: 2 }
};

// 真实数据：2026-12-04 演唱会（满编）34:13.60
const DEMOS = [
{
  "map": "c2m5_concert",
  "category": "solo",
  "bots": [
    "Ellis",
    "Coach",
    "Rochelle"
  ],
  "server": "[CSS] Nanjing 2",
  "time": "03:17.90",
  "siMin": 0.90955,
  "date": "2026-12-04",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "与小猫为伴",
      "steam": "76561199213385289",
      "si": 100,
      "ci": 100,
      "tank": 0,
      "acc": 72.92,
      "hs": 6.25,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "03:17.90",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      0
    ],
    "acc": [
      72.92
    ],
    "hs": [
      6.25
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 1,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 0,
      "smokers": 1,
      "hunters": 1,
      "jockeys": 0,
      "chargers": 1,
      "spitters": 0,
      "totalSI": 3,
      "siMin": 0.90955,
      "tanks": 0,
      "tankMin": 0,
      "commons": 42,
      "ciMin": 12.733702
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "03:17.90"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 1,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 3,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "0:01.03",
          "steam": "U:1:309171220",
          "name": "rd",
          "action": "switch"
        },
        {
          "time": "3:17.90",
          "steam": "U:1:309171220",
          "name": "rd",
          "action": "switch"
        },
        {
          "time": "3:19.93",
          "steam": "U:1:309171220",
          "name": "rd",
          "action": "switch"
        },
        {
          "time": "3:21.77",
          "steam": "U:1:309171220",
          "name": "rd",
          "action": "leave"
        }
      ]
    }
  },
  "id": 1,
  "botsAlive": []
},
{
  "map": "c2m5_concert",
  "category": "solo",
  "bots": [
    "Ellis",
    "Coach",
    "Rochelle"
  ],
  "server": "[CSS] Nanjing 2",
  "time": "01:50.56",
  "siMin": 1.627977,
  "date": "2026-12-04",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "与小猫为伴",
      "steam": "76561199213385289",
      "si": 100,
      "ci": 100,
      "tank": 0,
      "acc": 62.07,
      "hs": 0,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "01:50.56",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      0
    ],
    "acc": [
      62.07
    ],
    "hs": [
      0
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 1,
      "smokers": 1,
      "hunters": 0,
      "jockeys": 0,
      "chargers": 0,
      "spitters": 1,
      "totalSI": 3,
      "siMin": 1.627977,
      "tanks": 0,
      "tankMin": 0,
      "commons": 13,
      "ciMin": 7.054568
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "01:50.56"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 2,
  "botsAlive": []
},
{
  "map": "c2m5_concert",
  "category": "solo",
  "bots": [
    "Ellis",
    "Coach",
    "Rochelle"
  ],
  "server": "[CSS] Nanjing 2",
  "time": "00:50.30",
  "siMin": 1.192841,
  "date": "2026-12-04",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "与小猫为伴",
      "steam": "76561199213385289",
      "si": 100,
      "ci": 100,
      "tank": 0,
      "acc": 79.17,
      "hs": 0,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "00:50.30",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      0
    ],
    "acc": [
      79.17
    ],
    "hs": [
      0
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 0,
      "smokers": 0,
      "hunters": 1,
      "jockeys": 0,
      "chargers": 0,
      "spitters": 0,
      "totalSI": 1,
      "siMin": 1.192841,
      "tanks": 0,
      "tankMin": 0,
      "commons": 18,
      "ciMin": 21.471151
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "00:50.30"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 3,
  "botsAlive": []
},
{
  "map": "c2m5_concert",
  "category": "solo",
  "bots": [
    "Coach",
    "Rochelle"
  ],
  "server": "[CSS] Nanjing 2",
  "time": "05:00.46",
  "siMin": 2.79565,
  "date": "2026-12-04",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "与小猫为伴",
      "steam": "76561199213385289",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 78.57,
      "hs": 7.14,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "05:00.46",
      "deaths": 0,
      "kills": {
        "hunter": 5,
        "smoker": 1,
        "boomer": 2,
        "charger": 2,
        "jockey": 2,
        "spitter": 2,
        "si": 14,
        "common": 134,
        "tank": 1,
        "total": 149
      },
      "tankDmg": 7304
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      78.57
    ],
    "hs": [
      7.14
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 3,
        "p": 1,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 2,
      "smokers": 1,
      "hunters": 5,
      "jockeys": 2,
      "chargers": 2,
      "spitters": 2,
      "totalSI": 14,
      "siMin": 2.79565,
      "tanks": 1,
      "tankMin": 0.199689,
      "commons": 134,
      "ciMin": 26.758363
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "05:00.46"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 1,
      "teamSwitches": 1,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "1:20.63",
          "steam": "U:1:1116659390",
          "name": "ヰ世界情緒",
          "action": "join"
        },
        {
          "time": "1:20.63",
          "steam": "U:1:1116659390",
          "name": "ヰ世界情緒",
          "action": "switch"
        }
      ]
    }
  },
  "id": 4,
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261204-204431-c2m5_concert/auto-20261204-204431-c2m5_concert.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261204-204431-c2m5_concert/auto-20261204-204431-c2m5_concert.dem",
  "botsAlive": [],
  "recorded": "2026-12-04 20:44:31"
},
{
  "map": "c2m5_concert",
  "category": "solo",
  "bots": [],
  "server": "[CSS] Nanjing 2",
  "time": "06:25.26",
  "siMin": 3.270462,
  "date": "2026-12-04",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "与小猫为伴",
      "steam": "76561199213385289",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 66.33,
      "hs": 8.16,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "06:25.26",
      "deaths": 0,
      "kills": {
        "hunter": 4,
        "smoker": 3,
        "boomer": 3,
        "charger": 5,
        "jockey": 4,
        "spitter": 2,
        "si": 21,
        "common": 193,
        "tank": 2,
        "total": 216
      },
      "tankDmg": 7307
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      66.33
    ],
    "hs": [
      8.16
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 2,
        "pills": 3,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 4,
        "p": 3,
        "b": 1
      }
    ],
    "teamKills": {
      "boomers": 3,
      "smokers": 3,
      "hunters": 4,
      "jockeys": 4,
      "chargers": 5,
      "spitters": 2,
      "totalSI": 21,
      "siMin": 3.270462,
      "tanks": 2,
      "tankMin": 0.311472,
      "commons": 193,
      "ciMin": 30.057107
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "06:25.26"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 1,
      "teamSwitches": 1,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "0:33.00",
          "steam": "U:1:1842269606",
          "name": "小龙虾",
          "action": "join"
        },
        {
          "time": "0:33.00",
          "steam": "U:1:1842269606",
          "name": "小龙虾",
          "action": "switch"
        }
      ]
    }
  },
  "id": 5,
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261204-205105-c2m5_concert/auto-20261204-205105-c2m5_concert.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261204-205105-c2m5_concert/auto-20261204-205105-c2m5_concert.dem",
  "botsAlive": [],
  "recorded": "2026-12-04 20:51:05"
},
{
  "map": "c2m5_concert",
  "category": "full-team",
  "bots": [],
  "server": "[CSS] Nanjing 2",
  "time": "34:13.60",
  "siMin": 18.056095,
  "date": "2026-12-04",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "与小猫为伴",
      "steam": "76561199213385289",
      "si": 26,
      "ci": 41,
      "tank": 33,
      "acc": 49.43,
      "hs": 5.31,
      "ffGiven": 83,
      "ffTaken": 9,
      "alive": "34:13.60",
      "deaths": 0,
      "kills": {
        "hunter": 35,
        "smoker": 24,
        "boomer": 18,
        "charger": 47,
        "jockey": 21,
        "spitter": 17,
        "si": 162,
        "common": 853,
        "tank": 26,
        "total": 1041
      },
      "tankDmg": 96458
    },
    {
      "name": "Vanilla",
      "steam": "76561199208744812",
      "si": 14,
      "ci": 5,
      "tank": 25,
      "acc": 55.17,
      "hs": 3.51,
      "ffGiven": 0,
      "ffTaken": 13,
      "alive": "31:19.13",
      "deaths": 1,
      "kills": {
        "hunter": 18,
        "smoker": 11,
        "boomer": 9,
        "charger": 14,
        "jockey": 24,
        "spitter": 13,
        "si": 89,
        "common": 95,
        "tank": 23,
        "total": 207
      },
      "tankDmg": 71660
    },
    {
      "name": "ヰ世界情緒",
      "steam": "76561199076925118",
      "si": 26,
      "ci": 44,
      "tank": 27,
      "acc": 48.93,
      "hs": 5.96,
      "ffGiven": 0,
      "ffTaken": 64,
      "alive": "33:36.53",
      "deaths": 1,
      "kills": {
        "hunter": 27,
        "smoker": 30,
        "boomer": 19,
        "charger": 30,
        "jockey": 37,
        "spitter": 19,
        "si": 162,
        "common": 929,
        "tank": 16,
        "total": 1107
      },
      "tankDmg": 79042
    },
    {
      "name": "小龙虾",
      "steam": "76561199802535334",
      "si": 33,
      "ci": 11,
      "tank": 15,
      "acc": 57.88,
      "hs": 7.66,
      "ffGiven": 9,
      "ffTaken": 6,
      "alive": "33:16.60",
      "deaths": 1,
      "kills": {
        "hunter": 41,
        "smoker": 35,
        "boomer": 26,
        "charger": 32,
        "jockey": 47,
        "spitter": 23,
        "si": 204,
        "common": 223,
        "tank": 8,
        "total": 435
      },
      "tankDmg": 44930
    }
  ],
  "stats": {
    "si": [
      26,
      14,
      26,
      33
    ],
    "ci": [
      41,
      5,
      44,
      11
    ],
    "tank": [
      33,
      25,
      27,
      15
    ],
    "acc": [
      49.43,
      55.17,
      48.93,
      57.88
    ],
    "hs": [
      5.31,
      3.51,
      5.96,
      7.66
    ],
    "ffGiven": [
      83,
      0,
      0,
      9
    ],
    "ffTaken": [
      9,
      13,
      64,
      6
    ],
    "med": [
      {
        "kits": 1,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 1
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 3,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 3,
        "p": 2,
        "b": 1
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 1,
        "p": 3,
        "b": 0
      },
      {
        "m": 0,
        "p": 3,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 72,
      "smokers": 100,
      "hunters": 121,
      "jockeys": 129,
      "chargers": 124,
      "spitters": 72,
      "totalSI": 618,
      "siMin": 18.056095,
      "tanks": 73,
      "tankMin": 2.132839,
      "commons": 2100,
      "ciMin": 61.355663
    },
    "timeAlive": {
      "full": "34:13.60",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 2,
      "reconnects": 0,
      "joins": 6,
      "teamSwitches": 11,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "2:53.67",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "join"
        },
        {
          "time": "8:57.57",
          "steam": "U:1:1842269606",
          "name": "小龙虾",
          "action": "leave"
        },
        {
          "time": "9:08.57",
          "steam": "U:1:1842269606",
          "name": "小龙虾",
          "action": "join"
        },
        {
          "time": "9:09.67",
          "steam": "U:1:1842269606",
          "name": "小龙虾",
          "action": "switch"
        },
        {
          "time": "9:37.80",
          "steam": "U:1:844519371",
          "name": "Eternity",
          "action": "join"
        },
        {
          "time": "19:19.50",
          "steam": "U:1:409055257",
          "name": "Ada is tryin to be better",
          "action": "join"
        },
        {
          "time": "23:42.70",
          "steam": "U:1:1133650991",
          "name": "命运中的男人",
          "action": "join"
        },
        {
          "time": "24:48.77",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "leave"
        },
        {
          "time": "29:05.30",
          "steam": "U:1:1797391676",
          "name": "符炫",
          "action": "join"
        },
        {
          "time": "34:13.60",
          "steam": "U:1:1414961663",
          "name": "moY",
          "action": "switch"
        },
        {
          "time": "34:13.60",
          "steam": "U:1:1133650991",
          "name": "命运中的男人",
          "action": "switch"
        },
        {
          "time": "34:13.60",
          "steam": "U:1:409055257",
          "name": "Ada is tryin to be better",
          "action": "switch"
        },
        {
          "time": "34:13.60",
          "steam": "U:1:844519371",
          "name": "Eternity",
          "action": "switch"
        },
        {
          "time": "34:13.60",
          "steam": "U:1:1797391676",
          "name": "符炫",
          "action": "switch"
        },
        {
          "time": "34:15.60",
          "steam": "U:1:1797391676",
          "name": "符炫",
          "action": "switch"
        },
        {
          "time": "34:15.60",
          "steam": "U:1:844519371",
          "name": "Eternity",
          "action": "switch"
        },
        {
          "time": "34:15.60",
          "steam": "U:1:409055257",
          "name": "Ada is tryin to be better",
          "action": "switch"
        },
        {
          "time": "34:15.60",
          "steam": "U:1:1133650991",
          "name": "命运中的男人",
          "action": "switch"
        },
        {
          "time": "34:15.60",
          "steam": "U:1:1414961663",
          "name": "moY",
          "action": "switch"
        }
      ]
    }
  },
  "id": 6,
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261204-210708-c2m5_concert/auto-20261204-210708-c2m5_concert.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261204-210708-c2m5_concert/auto-20261204-210708-c2m5_concert.dem",
  "botsAlive": [],
  "recorded": "2026-12-04 21:07:08"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Zoey",
    "Francis",
    "Louis"
  ],
  "server": "[CSS] Nanjing 1",
  "time": "03:33.80",
  "siMin": 7.015902,
  "date": "2026-12-04",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 56.3,
      "hs": 5.13,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "03:33.80",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      56.3
    ],
    "hs": [
      5.13
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 4,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 5,
      "smokers": 3,
      "hunters": 4,
      "jockeys": 3,
      "chargers": 7,
      "spitters": 3,
      "totalSI": 25,
      "siMin": 7.015902,
      "tanks": 2,
      "tankMin": 0.561272,
      "commons": 183,
      "ciMin": 51.356403
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "03:33.80"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 7,
  "botsAlive": [],
  "recorded": "2026-12-04 20:19:24"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Zoey",
    "Francis",
    "Louis"
  ],
  "server": "[CSS] Nanjing 1",
  "time": "03:14.43",
  "siMin": 7.714725,
  "date": "2026-12-04",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 60.04,
      "hs": 7.22,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "03:14.43",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      60.04
    ],
    "hs": [
      7.22
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 3,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 4,
      "smokers": 4,
      "hunters": 3,
      "jockeys": 4,
      "chargers": 5,
      "spitters": 5,
      "totalSI": 25,
      "siMin": 7.714725,
      "tanks": 2,
      "tankMin": 0.617178,
      "commons": 199,
      "ciMin": 61.409217
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "03:14.43"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 8,
  "botsAlive": [],
  "recorded": "2026-12-04 20:23:54"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Zoey",
    "Francis",
    "Louis"
  ],
  "server": "[CSS] Nanjing 1",
  "time": "03:57.33",
  "siMin": 7.331459,
  "date": "2026-12-04",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 56.14,
      "hs": 4.42,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "03:57.33",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      56.14
    ],
    "hs": [
      4.42
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 4,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 3,
      "smokers": 7,
      "hunters": 5,
      "jockeys": 5,
      "chargers": 6,
      "spitters": 3,
      "totalSI": 29,
      "siMin": 7.331459,
      "tanks": 3,
      "tankMin": 0.758426,
      "commons": 214,
      "ciMin": 54.101116
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "03:57.33"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 9,
  "botsAlive": [],
  "recorded": "2026-12-04 20:28:08"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Zoey",
    "Francis",
    "Louis"
  ],
  "server": "[CSS] Nanjing 1",
  "time": "02:43.03",
  "siMin": 6.624409,
  "date": "2026-12-04",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 59.72,
      "hs": 6.01,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "02:43.03",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      59.72
    ],
    "hs": [
      6.01
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 2,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 4,
      "smokers": 2,
      "hunters": 5,
      "jockeys": 2,
      "chargers": 2,
      "spitters": 3,
      "totalSI": 18,
      "siMin": 6.624409,
      "tanks": 2,
      "tankMin": 0.736045,
      "commons": 150,
      "ciMin": 55.203414
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "02:43.03"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 10,
  "botsAlive": [],
  "recorded": "2026-12-04 20:32:52"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Zoey",
    "Francis",
    "Louis"
  ],
  "server": "[CSS] Nanjing 1",
  "time": "07:08.36",
  "siMin": 9.244416,
  "date": "2026-12-04",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 54.6,
      "hs": 4.13,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "07:08.36",
      "deaths": 0,
      "kills": {
        "hunter": 18,
        "smoker": 10,
        "boomer": 10,
        "charger": 8,
        "jockey": 13,
        "spitter": 7,
        "si": 66,
        "common": 351,
        "tank": 6,
        "total": 423
      },
      "tankDmg": 21220
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      54.6
    ],
    "hs": [
      4.13
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 1
      }
    ],
    "throwables": [
      {
        "m": 1,
        "p": 4,
        "b": 2
      }
    ],
    "teamKills": {
      "boomers": 10,
      "smokers": 10,
      "hunters": 18,
      "jockeys": 13,
      "chargers": 8,
      "spitters": 7,
      "totalSI": 66,
      "siMin": 9.244416,
      "tanks": 6,
      "tankMin": 0.840401,
      "commons": 351,
      "ciMin": 49.163486
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "07:08.36"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 11,
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261204-203622-c10m2_drainage/auto-20261204-203622-c10m2_drainage.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261204-203622-c10m2_drainage/auto-20261204-203622-c10m2_drainage.dem",
  "botsAlive": [],
  "recorded": "2026-12-04 20:36:22"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Zoey",
    "Francis",
    "Louis"
  ],
  "server": "[CSS] Nanjing 1",
  "time": "01:45.46",
  "siMin": 6.2579,
  "date": "2026-12-04",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 51.94,
      "hs": 4.48,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "01:45.46",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      51.94
    ],
    "hs": [
      4.48
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 1,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 2,
      "smokers": 2,
      "hunters": 2,
      "jockeys": 2,
      "chargers": 1,
      "spitters": 2,
      "totalSI": 11,
      "siMin": 6.2579,
      "tanks": 1,
      "tankMin": 0.5689,
      "commons": 99,
      "ciMin": 56.321105
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "01:45.46"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 12,
  "botsAlive": [],
  "recorded": "2026-12-04 20:44:47"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Zoey",
    "Francis",
    "Louis"
  ],
  "server": "[CSS] Nanjing 1",
  "time": "05:59.66",
  "siMin": 7.840591,
  "date": "2026-12-04",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 54.47,
      "hs": 5.51,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "05:59.66",
      "deaths": 0,
      "kills": {
        "hunter": 8,
        "smoker": 8,
        "boomer": 6,
        "charger": 9,
        "jockey": 9,
        "spitter": 7,
        "si": 47,
        "common": 344,
        "tank": 4,
        "total": 395
      },
      "tankDmg": 16000
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      54.47
    ],
    "hs": [
      5.51
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 1,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 1,
        "p": 5,
        "b": 2
      }
    ],
    "teamKills": {
      "boomers": 6,
      "smokers": 8,
      "hunters": 8,
      "jockeys": 9,
      "chargers": 9,
      "spitters": 7,
      "totalSI": 47,
      "siMin": 7.840591,
      "tanks": 4,
      "tankMin": 0.667284,
      "commons": 344,
      "ciMin": 57.386455
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "05:59.66"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 13,
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261204-204727-c10m2_drainage/auto-20261204-204727-c10m2_drainage.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261204-204727-c10m2_drainage/auto-20261204-204727-c10m2_drainage.dem",
  "botsAlive": [],
  "recorded": "2026-12-04 20:47:27"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Zoey",
    "Francis",
    "Louis"
  ],
  "server": "[CSS] Nanjing 1",
  "time": "01:24.33",
  "siMin": 4.268778,
  "date": "2026-12-04",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 55.36,
      "hs": 2.5,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "01:24.33",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      55.36
    ],
    "hs": [
      2.5
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 1,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 0,
      "smokers": 1,
      "hunters": 1,
      "jockeys": 2,
      "chargers": 1,
      "spitters": 1,
      "totalSI": 6,
      "siMin": 4.268778,
      "tanks": 1,
      "tankMin": 0.711463,
      "commons": 92,
      "ciMin": 65.454612
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "01:24.33"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 14,
  "botsAlive": [],
  "recorded": "2026-12-04 20:54:26"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Zoey",
    "Francis",
    "Louis"
  ],
  "server": "[CSS] Nanjing 1",
  "time": "02:39.76",
  "siMin": 5.633217,
  "date": "2026-12-04",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 53.03,
      "hs": 3.82,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "02:39.76",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      53.03
    ],
    "hs": [
      3.82
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 3,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 2,
      "smokers": 4,
      "hunters": 3,
      "jockeys": 3,
      "chargers": 1,
      "spitters": 2,
      "totalSI": 15,
      "siMin": 5.633217,
      "tanks": 1,
      "tankMin": 0.375547,
      "commons": 147,
      "ciMin": 55.205532
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "02:39.76"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 15,
  "botsAlive": [],
  "recorded": "2026-12-04 20:56:33"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Zoey",
    "Francis",
    "Louis"
  ],
  "server": "[CSS] Nanjing 1",
  "time": "01:43.96",
  "siMin": 5.771086,
  "date": "2026-12-04",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 55.03,
      "hs": 4.4,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "01:43.96",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      55.03
    ],
    "hs": [
      4.4
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 1,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 1,
      "smokers": 1,
      "hunters": 3,
      "jockeys": 3,
      "chargers": 1,
      "spitters": 1,
      "totalSI": 10,
      "siMin": 5.771086,
      "tanks": 1,
      "tankMin": 0.577108,
      "commons": 100,
      "ciMin": 57.710865
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "01:43.96"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 16,
  "botsAlive": [],
  "recorded": "2026-12-04 20:59:57"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Zoey",
    "Francis",
    "Louis"
  ],
  "server": "[CSS] Nanjing 1",
  "time": "01:21.96",
  "siMin": 6.588052,
  "date": "2026-12-04",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 56.97,
      "hs": 5.58,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "01:21.96",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      56.97
    ],
    "hs": [
      5.58
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 1,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 2,
      "smokers": 1,
      "hunters": 2,
      "jockeys": 1,
      "chargers": 1,
      "spitters": 2,
      "totalSI": 9,
      "siMin": 6.588052,
      "tanks": 1,
      "tankMin": 0.732005,
      "commons": 88,
      "ciMin": 64.416519
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "01:21.96"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 17,
  "botsAlive": [],
  "recorded": "2026-12-04 21:02:27"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Louis",
    "Zoey"
  ],
  "server": "[CSS] Nanjing 2",
  "time": "03:25.20",
  "siMin": 7.017543,
  "date": "2026-12-05",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 59.25,
      "hs": 5.43,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "03:25.20",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      59.25
    ],
    "hs": [
      5.43
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 3,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 4,
      "smokers": 4,
      "hunters": 5,
      "jockeys": 3,
      "chargers": 4,
      "spitters": 4,
      "totalSI": 24,
      "siMin": 7.017543,
      "tanks": 2,
      "tankMin": 0.584795,
      "commons": 195,
      "ciMin": 57.017539
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "03:25.20"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 18,
  "botsAlive": [],
  "recorded": "2026-12-05 11:47:55"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Louis",
    "Zoey"
  ],
  "server": "[CSS] Nanjing 2",
  "time": "12:11.10",
  "siMin": 11.407467,
  "date": "2026-12-05",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 53.12,
      "hs": 3.16,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "12:11.10",
      "deaths": 0,
      "kills": {
        "hunter": 25,
        "smoker": 25,
        "boomer": 21,
        "charger": 22,
        "jockey": 25,
        "spitter": 21,
        "si": 139,
        "common": 688,
        "tank": 10,
        "total": 837
      },
      "tankDmg": 45437
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      53.12
    ],
    "hs": [
      3.16
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 2,
        "pills": 2,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 2
      }
    ],
    "throwables": [
      {
        "m": 7,
        "p": 6,
        "b": 2
      }
    ],
    "teamKills": {
      "boomers": 21,
      "smokers": 25,
      "hunters": 25,
      "jockeys": 25,
      "chargers": 22,
      "spitters": 21,
      "totalSI": 139,
      "siMin": 11.407467,
      "tanks": 10,
      "tankMin": 0.820681,
      "commons": 688,
      "ciMin": 56.462863
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "12:11.10"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 1,
      "teamSwitches": 4,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "4:34.57",
          "steam": "U:1:1797391676",
          "name": "符炫",
          "action": "join"
        },
        {
          "time": "4:34.57",
          "steam": "U:1:1797391676",
          "name": "符炫",
          "action": "switch"
        },
        {
          "time": "4:35.07",
          "steam": "U:1:1797391676",
          "name": "符炫",
          "action": "switch"
        },
        {
          "time": "12:11.10",
          "steam": "U:1:1797391676",
          "name": "符炫",
          "action": "switch"
        },
        {
          "time": "12:13.17",
          "steam": "U:1:1797391676",
          "name": "符炫",
          "action": "switch"
        }
      ]
    }
  },
  "id": 19,
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261205-115251-c10m2_drainage/auto-20261205-115251-c10m2_drainage.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261205-115251-c10m2_drainage/auto-20261205-115251-c10m2_drainage.dem",
  "botsAlive": [],
  "recorded": "2026-12-05 11:52:51"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Louis",
    "Zoey"
  ],
  "server": "[CSS] Nanjing 2",
  "time": "02:11.16",
  "siMin": 5.946632,
  "date": "2026-12-05",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 52.52,
      "hs": 4.51,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "02:11.16",
      "deaths": 1
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      52.52
    ],
    "hs": [
      4.51
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 1,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 3,
      "smokers": 1,
      "hunters": 1,
      "jockeys": 2,
      "chargers": 3,
      "spitters": 3,
      "totalSI": 13,
      "siMin": 5.946632,
      "tanks": 1,
      "tankMin": 0.457433,
      "commons": 100,
      "ciMin": 45.743328
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "02:11.16"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 2,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "2:11.17",
          "steam": "U:1:1797391676",
          "name": "符炫",
          "action": "switch"
        },
        {
          "time": "2:13.23",
          "steam": "U:1:1797391676",
          "name": "符炫",
          "action": "switch"
        }
      ]
    }
  },
  "id": 20,
  "botsAlive": [],
  "recorded": "2026-12-05 12:08:43"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Louis",
    "Zoey"
  ],
  "server": "[CSS] Nanjing 2",
  "time": "03:50.33",
  "siMin": 7.554268,
  "date": "2026-12-05",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 58.04,
      "hs": 5.59,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "03:50.33",
      "deaths": 1
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      58.04
    ],
    "hs": [
      5.59
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 4,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 4,
      "smokers": 5,
      "hunters": 6,
      "jockeys": 4,
      "chargers": 8,
      "spitters": 2,
      "totalSI": 29,
      "siMin": 7.554268,
      "tanks": 2,
      "tankMin": 0.520984,
      "commons": 230,
      "ciMin": 59.913166
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "03:50.33"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 2,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "3:50.33",
          "steam": "U:1:1797391676",
          "name": "符炫",
          "action": "switch"
        },
        {
          "time": "3:52.37",
          "steam": "U:1:1797391676",
          "name": "符炫",
          "action": "switch"
        }
      ]
    }
  },
  "id": 21,
  "botsAlive": [],
  "recorded": "2026-12-05 12:11:51"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Louis",
    "Zoey"
  ],
  "server": "[CSS] Nanjing 2",
  "time": "01:31.26",
  "siMin": 5.916727,
  "date": "2026-12-05",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 56.36,
      "hs": 5.15,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "01:31.26",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      56.36
    ],
    "hs": [
      5.15
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 1,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 2,
      "smokers": 2,
      "hunters": 1,
      "jockeys": 1,
      "chargers": 1,
      "spitters": 2,
      "totalSI": 9,
      "siMin": 5.916727,
      "tanks": 1,
      "tankMin": 0.657414,
      "commons": 95,
      "ciMin": 62.454345
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "01:31.26"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 2,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "1:31.27",
          "steam": "U:1:1797391676",
          "name": "符炫",
          "action": "switch"
        },
        {
          "time": "1:33.27",
          "steam": "U:1:1797391676",
          "name": "符炫",
          "action": "switch"
        }
      ]
    }
  },
  "id": 22,
  "botsAlive": [],
  "recorded": "2026-12-05 12:06:18"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Louis",
    "Zoey"
  ],
  "server": "[CSS] Nanjing 2",
  "time": "06:01.06",
  "siMin": 8.641062,
  "date": "2026-12-05",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 55.44,
      "hs": 4.3,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "06:01.06",
      "deaths": 0,
      "kills": {
        "hunter": 11,
        "smoker": 10,
        "boomer": 8,
        "charger": 8,
        "jockey": 9,
        "spitter": 6,
        "si": 52,
        "common": 357,
        "tank": 4,
        "total": 413
      },
      "tankDmg": 16112
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      55.44
    ],
    "hs": [
      4.3
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 2,
        "p": 5,
        "b": 2
      }
    ],
    "teamKills": {
      "boomers": 8,
      "smokers": 10,
      "hunters": 11,
      "jockeys": 9,
      "chargers": 8,
      "spitters": 6,
      "totalSI": 52,
      "siMin": 8.641062,
      "tanks": 4,
      "tankMin": 0.664697,
      "commons": 357,
      "ciMin": 59.324218
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "06:01.06"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 2,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "6:01.07",
          "steam": "U:1:1797391676",
          "name": "符炫",
          "action": "switch"
        },
        {
          "time": "6:03.17",
          "steam": "U:1:1797391676",
          "name": "符炫",
          "action": "switch"
        }
      ]
    }
  },
  "id": 23,
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261205-121635-c10m2_drainage/auto-20261205-121635-c10m2_drainage.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261205-121635-c10m2_drainage/auto-20261205-121635-c10m2_drainage.dem",
  "botsAlive": [],
  "recorded": "2026-12-05 12:16:35"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Louis",
    "Zoey"
  ],
  "server": "[CSS] Nanjing 2",
  "time": "06:15.39",
  "siMin": 8.790625,
  "date": "2026-12-05",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 51.64,
      "hs": 4.83,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "06:15.39",
      "deaths": 0,
      "kills": {
        "hunter": 8,
        "smoker": 11,
        "boomer": 8,
        "charger": 11,
        "jockey": 11,
        "spitter": 6,
        "si": 55,
        "common": 326,
        "tank": 4,
        "total": 385
      },
      "tankDmg": 16000
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      51.64
    ],
    "hs": [
      4.83
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 3,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 2,
        "p": 4,
        "b": 2
      }
    ],
    "teamKills": {
      "boomers": 8,
      "smokers": 11,
      "hunters": 8,
      "jockeys": 11,
      "chargers": 11,
      "spitters": 6,
      "totalSI": 55,
      "siMin": 8.790625,
      "tanks": 4,
      "tankMin": 0.639318,
      "commons": 326,
      "ciMin": 52.104434
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "06:15.39"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 24,
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261205-125231-c10m2_drainage/auto-20261205-125231-c10m2_drainage.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261205-125231-c10m2_drainage/auto-20261205-125231-c10m2_drainage.dem",
  "botsAlive": [],
  "recorded": "2026-12-05 12:52:31"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Louis",
    "Zoey"
  ],
  "server": "[CSS] Nanjing 2",
  "time": "01:34.33",
  "siMin": 6.360429,
  "date": "2026-12-05",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 56.31,
      "hs": 6.47,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "01:34.33",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      56.31
    ],
    "hs": [
      6.47
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 1,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 1,
      "smokers": 2,
      "hunters": 2,
      "jockeys": 1,
      "chargers": 2,
      "spitters": 2,
      "totalSI": 10,
      "siMin": 6.360429,
      "tanks": 1,
      "tankMin": 0.636042,
      "commons": 99,
      "ciMin": 62.96825
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "01:34.33"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 25,
  "botsAlive": [],
  "recorded": "2026-12-05 12:59:49"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Zoey",
    "Louis"
  ],
  "server": "[CSS] Nanjing 2",
  "time": "00:34.26",
  "siMin": 5.252919,
  "date": "2026-12-05",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 0,
      "acc": 29.46,
      "hs": 2.68,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "00:34.26",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      0
    ],
    "acc": [
      29.46
    ],
    "hs": [
      2.68
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 0,
      "smokers": 0,
      "hunters": 1,
      "jockeys": 1,
      "chargers": 0,
      "spitters": 1,
      "totalSI": 3,
      "siMin": 5.252919,
      "tanks": 0,
      "tankMin": 0,
      "commons": 31,
      "ciMin": 54.280162
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "00:34.26"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 26,
  "botsAlive": [],
  "recorded": "2026-12-05 13:32:24"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Zoey",
    "Louis"
  ],
  "server": "[CSS] Nanjing 2",
  "time": "01:50.46",
  "siMin": 7.060952,
  "date": "2026-12-05",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 53.62,
      "hs": 4.74,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "01:50.46",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      53.62
    ],
    "hs": [
      4.74
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 1,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 2,
      "smokers": 3,
      "hunters": 3,
      "jockeys": 1,
      "chargers": 3,
      "spitters": 1,
      "totalSI": 13,
      "siMin": 7.060952,
      "tanks": 1,
      "tankMin": 0.54315,
      "commons": 99,
      "ciMin": 53.771869
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "01:50.46"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 27,
  "botsAlive": [],
  "recorded": "2026-12-05 13:33:59"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Louis",
    "Zoey",
    "Francis"
  ],
  "server": "[CSS] Nanjing 2",
  "time": "11:54.23",
  "siMin": 11.928872,
  "date": "2026-12-05",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 52.04,
      "hs": 3.91,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "11:54.23",
      "deaths": 0,
      "kills": {
        "hunter": 23,
        "smoker": 36,
        "boomer": 20,
        "charger": 22,
        "jockey": 22,
        "spitter": 19,
        "si": 142,
        "common": 668,
        "tank": 11,
        "total": 821
      },
      "tankDmg": 45767
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      52.04
    ],
    "hs": [
      3.91
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 5,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 2
      }
    ],
    "throwables": [
      {
        "m": 7,
        "p": 6,
        "b": 2
      }
    ],
    "teamKills": {
      "boomers": 20,
      "smokers": 36,
      "hunters": 23,
      "jockeys": 22,
      "chargers": 22,
      "spitters": 19,
      "totalSI": 142,
      "siMin": 11.928872,
      "tanks": 11,
      "tankMin": 0.924067,
      "commons": 668,
      "ciMin": 56.116104
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "11:54.23"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 4,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "11:54.23",
          "steam": "U:1:451105207",
          "name": "No_Name_NoNa",
          "action": "switch"
        },
        {
          "time": "11:54.23",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "switch"
        },
        {
          "time": "11:56.33",
          "steam": "U:1:451105207",
          "name": "No_Name_NoNa",
          "action": "switch"
        },
        {
          "time": "11:56.33",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "switch"
        }
      ]
    }
  },
  "id": 28,
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261205-134644-c10m2_drainage/auto-20261205-134644-c10m2_drainage.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261205-134644-c10m2_drainage/auto-20261205-134644-c10m2_drainage.dem",
  "botsAlive": [],
  "recorded": "2026-12-05 13:46:44"
},
{
  "map": "c7m3_port",
  "category": "trio",
  "bots": [],
  "server": "[CSS] Nanjing 2",
  "time": "03:02.76",
  "siMin": 7.878898,
  "date": "2026-12-05",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 38,
      "ci": 62,
      "tank": 60,
      "acc": 45.23,
      "hs": 2.73,
      "ffGiven": 6,
      "ffTaken": 0,
      "alive": "03:02.76",
      "deaths": 0
    },
    {
      "name": "No_Name_NoNa",
      "steam": "76561198411370935",
      "si": 12,
      "ci": 12,
      "tank": 11,
      "acc": 29.51,
      "hs": 2.19,
      "ffGiven": 0,
      "ffTaken": 4,
      "alive": "03:02.76",
      "deaths": 0
    },
    {
      "name": "无云",
      "steam": "76561199472908675",
      "si": 50,
      "ci": 26,
      "tank": 29,
      "acc": 55.15,
      "hs": 9.79,
      "ffGiven": 0,
      "ffTaken": 2,
      "alive": "03:02.76",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      38,
      12,
      50
    ],
    "ci": [
      62,
      12,
      26
    ],
    "tank": [
      60,
      11,
      29
    ],
    "acc": [
      45.23,
      29.51,
      55.15
    ],
    "hs": [
      2.73,
      2.19,
      9.79
    ],
    "ffGiven": [
      6,
      0,
      0
    ],
    "ffTaken": [
      0,
      4,
      2
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 1,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 4,
      "smokers": 3,
      "hunters": 3,
      "jockeys": 5,
      "chargers": 5,
      "spitters": 4,
      "totalSI": 24,
      "siMin": 7.878898,
      "tanks": 2,
      "tankMin": 0.656574,
      "commons": 148,
      "ciMin": 48.58654
    },
    "timeAlive": {
      "full": "-",
      "trio": "03:02.76",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 1,
      "teamSwitches": 1,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "0:00.00",
          "steam": "U:1:844519371",
          "name": "Eternity",
          "action": "join"
        },
        {
          "time": "0:00.00",
          "steam": "U:1:844519371",
          "name": "Eternity",
          "action": "switch"
        }
      ]
    }
  },
  "id": 29,
  "botsAlive": [],
  "recorded": "2026-12-05 14:00:48"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Zoey",
    "Louis",
    "Francis"
  ],
  "server": "[CSS] Nanjing 2",
  "time": "05:33.46",
  "siMin": 9.536183,
  "date": "2026-12-05",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 54.74,
      "hs": 5.13,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "05:33.46",
      "deaths": 1,
      "kills": {
        "hunter": 12,
        "smoker": 8,
        "boomer": 7,
        "charger": 9,
        "jockey": 10,
        "spitter": 7,
        "si": 53,
        "common": 341,
        "tank": 4,
        "total": 398
      },
      "tankDmg": 16000
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      54.74
    ],
    "hs": [
      5.13
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 1,
        "p": 5,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 7,
      "smokers": 8,
      "hunters": 12,
      "jockeys": 10,
      "chargers": 9,
      "spitters": 7,
      "totalSI": 53,
      "siMin": 9.536183,
      "tanks": 4,
      "tankMin": 0.719711,
      "commons": 341,
      "ciMin": 61.355445
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "05:33.46"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 1,
      "teamSwitches": 4,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "5:10.87",
          "steam": "U:1:451105207",
          "name": "No_Name_NoNa",
          "action": "join"
        },
        {
          "time": "5:10.87",
          "steam": "U:1:451105207",
          "name": "No_Name_NoNa",
          "action": "switch"
        },
        {
          "time": "5:15.40",
          "steam": "U:1:451105207",
          "name": "No_Name_NoNa",
          "action": "switch"
        },
        {
          "time": "5:33.47",
          "steam": "U:1:451105207",
          "name": "No_Name_NoNa",
          "action": "switch"
        },
        {
          "time": "5:35.47",
          "steam": "U:1:451105207",
          "name": "No_Name_NoNa",
          "action": "switch"
        }
      ]
    }
  },
  "id": 30,
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261205-133635-c10m2_drainage/auto-20261205-133635-c10m2_drainage.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261205-133635-c10m2_drainage/auto-20261205-133635-c10m2_drainage.dem",
  "botsAlive": [],
  "recorded": "2026-12-05 13:36:35"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Louis",
    "Zoey",
    "Francis"
  ],
  "server": "[CSS] Nanjing 2",
  "time": "02:59.50",
  "siMin": 6.350975,
  "date": "2026-12-05",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 52.87,
      "hs": 3.94,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "02:59.50",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      52.87
    ],
    "hs": [
      3.94
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 3,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 2,
      "smokers": 2,
      "hunters": 2,
      "jockeys": 4,
      "chargers": 5,
      "spitters": 4,
      "totalSI": 19,
      "siMin": 6.350975,
      "tanks": 1,
      "tankMin": 0.334261,
      "commons": 163,
      "ciMin": 54.48468
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "02:59.50"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 1,
      "teamSwitches": 6,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "0:00.00",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "join"
        },
        {
          "time": "0:00.00",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "switch"
        },
        {
          "time": "0:00.00",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "switch"
        },
        {
          "time": "0:00.00",
          "steam": "U:1:451105207",
          "name": "No_Name_NoNa",
          "action": "switch"
        },
        {
          "time": "0:00.00",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "switch"
        },
        {
          "time": "0:01.03",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "switch"
        },
        {
          "time": "0:01.03",
          "steam": "U:1:451105207",
          "name": "No_Name_NoNa",
          "action": "switch"
        }
      ]
    }
  },
  "id": 31,
  "botsAlive": [],
  "recorded": "2026-12-05 13:43:06"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Zoey",
    "Louis"
  ],
  "server": "[CSS] Nanjing 2",
  "time": "01:17.86",
  "siMin": 5.393835,
  "date": "2026-12-05",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 61.5,
      "hs": 7.96,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "01:17.86",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      61.5
    ],
    "hs": [
      7.96
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 0,
      "smokers": 1,
      "hunters": 1,
      "jockeys": 1,
      "chargers": 2,
      "spitters": 2,
      "totalSI": 7,
      "siMin": 5.393835,
      "tanks": 1,
      "tankMin": 0.770547,
      "commons": 54,
      "ciMin": 41.609588
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "01:17.86"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 32,
  "botsAlive": [],
  "recorded": "2026-12-05 13:23:54"
},
{
  "map": "c7m3_port",
  "category": "full-team",
  "bots": [],
  "server": "[CSS] Nanjing 2",
  "time": "41:53.70",
  "siMin": 8.831602,
  "date": "2026-12-05",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 24,
      "ci": 37,
      "tank": 32,
      "acc": 31.6,
      "hs": 2.17,
      "ffGiven": 38,
      "ffTaken": 16,
      "alive": "40:14.27",
      "deaths": 1,
      "kills": {
        "hunter": 30,
        "smoker": 6,
        "boomer": 12,
        "charger": 16,
        "jockey": 17,
        "spitter": 9,
        "si": 90,
        "common": 1054,
        "tank": 9,
        "total": 1153
      },
      "tankDmg": 32011
    },
    {
      "name": "Eternity",
      "steam": "76561198804785099",
      "si": 19,
      "ci": 20,
      "tank": 28,
      "acc": 38.02,
      "hs": 2.78,
      "ffGiven": 13,
      "ffTaken": 17,
      "alive": "38:15.57",
      "deaths": 1,
      "kills": {
        "hunter": 8,
        "smoker": 16,
        "boomer": 9,
        "charger": 14,
        "jockey": 11,
        "spitter": 14,
        "si": 72,
        "common": 555,
        "tank": 6,
        "total": 633
      },
      "tankDmg": 27992
    },
    {
      "name": "No_Name_NoNa",
      "steam": "76561198411370935",
      "si": 21,
      "ci": 21,
      "tank": 21,
      "acc": 31.87,
      "hs": 2.77,
      "ffGiven": 19,
      "ffTaken": 13,
      "alive": "39:24.63",
      "deaths": 1,
      "kills": {
        "hunter": 10,
        "smoker": 9,
        "boomer": 7,
        "charger": 26,
        "jockey": 10,
        "spitter": 14,
        "si": 76,
        "common": 593,
        "tank": 7,
        "total": 676
      },
      "tankDmg": 21348
    },
    {
      "name": "无云",
      "steam": "76561199472908675",
      "si": 36,
      "ci": 23,
      "tank": 19,
      "acc": 44.22,
      "hs": 3.9,
      "ffGiven": 4,
      "ffTaken": 28,
      "alive": "41:53.70",
      "deaths": 0,
      "kills": {
        "hunter": 22,
        "smoker": 29,
        "boomer": 25,
        "charger": 12,
        "jockey": 24,
        "spitter": 20,
        "si": 132,
        "common": 642,
        "tank": 3,
        "total": 777
      },
      "tankDmg": 19511
    }
  ],
  "stats": {
    "si": [
      24,
      19,
      21,
      36
    ],
    "ci": [
      37,
      20,
      21,
      23
    ],
    "tank": [
      32,
      28,
      21,
      19
    ],
    "acc": [
      31.6,
      38.02,
      31.87,
      44.22
    ],
    "hs": [
      2.17,
      2.78,
      2.77,
      3.9
    ],
    "ffGiven": [
      38,
      13,
      19,
      4
    ],
    "ffTaken": [
      16,
      17,
      13,
      28
    ],
    "med": [
      {
        "kits": 2,
        "pills": 2,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 4,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 1
      },
      {
        "kits": 1,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 3,
        "p": 2,
        "b": 16
      },
      {
        "m": 1,
        "p": 0,
        "b": 1
      },
      {
        "m": 0,
        "p": 0,
        "b": 1
      },
      {
        "m": 1,
        "p": 2,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 53,
      "smokers": 60,
      "hunters": 70,
      "jockeys": 62,
      "chargers": 68,
      "spitters": 57,
      "totalSI": 370,
      "siMin": 8.831602,
      "tanks": 25,
      "tankMin": 0.596729,
      "commons": 2844,
      "ciMin": 67.883987
    },
    "timeAlive": {
      "full": "41:53.70",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 2,
      "teamSwitches": 4,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "6:06.03",
          "steam": "U:1:852156918",
          "name": "仙人",
          "action": "join"
        },
        {
          "time": "40:34.87",
          "steam": "U:1:1044843567",
          "name": "Sugar Maple",
          "action": "join"
        },
        {
          "time": "41:53.70",
          "steam": "U:1:852156918",
          "name": "仙人",
          "action": "switch"
        },
        {
          "time": "41:53.70",
          "steam": "U:1:1044843567",
          "name": "Sugar Maple",
          "action": "switch"
        },
        {
          "time": "41:55.77",
          "steam": "U:1:1044843567",
          "name": "Sugar Maple",
          "action": "switch"
        },
        {
          "time": "41:55.77",
          "steam": "U:1:852156918",
          "name": "仙人",
          "action": "switch"
        }
      ]
    }
  },
  "id": 33,
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261205-140448-c7m3_port/auto-20261205-140448-c7m3_port.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261205-140448-c7m3_port/auto-20261205-140448-c7m3_port.dem",
  "botsAlive": [],
  "recorded": "2026-12-05 14:04:48"
},
{
  "map": "c7m3_port",
  "category": "full-team",
  "bots": [],
  "server": "[CSS] Nanjing 2",
  "time": "49:13.13",
  "siMin": 9.020927,
  "date": "2026-12-05",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 21,
      "ci": 34,
      "tank": 29,
      "acc": 32.01,
      "hs": 2.12,
      "ffGiven": 29,
      "ffTaken": 13,
      "alive": "49:13.13",
      "deaths": 0,
      "kills": {
        "hunter": 27,
        "smoker": 6,
        "boomer": 8,
        "charger": 25,
        "jockey": 18,
        "spitter": 11,
        "si": 95,
        "common": 1061,
        "tank": 9,
        "total": 1165
      },
      "tankDmg": 36578
    },
    {
      "name": "Eternity",
      "steam": "76561198804785099",
      "si": 22,
      "ci": 24,
      "tank": 27,
      "acc": 39.27,
      "hs": 2.97,
      "ffGiven": 10,
      "ffTaken": 10,
      "alive": "45:03.40",
      "deaths": 1,
      "kills": {
        "hunter": 11,
        "smoker": 15,
        "boomer": 15,
        "charger": 21,
        "jockey": 20,
        "spitter": 15,
        "si": 97,
        "common": 752,
        "tank": 10,
        "total": 859
      },
      "tankDmg": 33366
    },
    {
      "name": "No_Name_NoNa",
      "steam": "76561198411370935",
      "si": 19,
      "ci": 22,
      "tank": 23,
      "acc": 34.02,
      "hs": 2.55,
      "ffGiven": 10,
      "ffTaken": 14,
      "alive": "46:06.10",
      "deaths": 1,
      "kills": {
        "hunter": 13,
        "smoker": 14,
        "boomer": 12,
        "charger": 28,
        "jockey": 9,
        "spitter": 10,
        "si": 86,
        "common": 694,
        "tank": 11,
        "total": 791
      },
      "tankDmg": 28424
    },
    {
      "name": "无云",
      "steam": "76561199472908675",
      "si": 37,
      "ci": 21,
      "tank": 21,
      "acc": 42.11,
      "hs": 3.46,
      "ffGiven": 6,
      "ffTaken": 18,
      "alive": "47:35.60",
      "deaths": 1,
      "kills": {
        "hunter": 25,
        "smoker": 38,
        "boomer": 20,
        "charger": 20,
        "jockey": 31,
        "spitter": 32,
        "si": 166,
        "common": 657,
        "tank": 0,
        "total": 823
      },
      "tankDmg": 26120
    }
  ],
  "stats": {
    "si": [
      21,
      22,
      19,
      37
    ],
    "ci": [
      34,
      24,
      22,
      21
    ],
    "tank": [
      29,
      27,
      23,
      21
    ],
    "acc": [
      32.01,
      39.27,
      34.02,
      42.11
    ],
    "hs": [
      2.12,
      2.97,
      2.55,
      3.46
    ],
    "ffGiven": [
      29,
      10,
      10,
      6
    ],
    "ffTaken": [
      13,
      10,
      14,
      18
    ],
    "med": [
      {
        "kits": 0,
        "pills": 2,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 1
      },
      {
        "kits": 3,
        "pills": 2,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 2,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 4,
        "p": 3,
        "b": 28
      },
      {
        "m": 0,
        "p": 0,
        "b": 2
      },
      {
        "m": 1,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 3
      }
    ],
    "teamKills": {
      "boomers": 55,
      "smokers": 73,
      "hunters": 76,
      "jockeys": 78,
      "chargers": 94,
      "spitters": 68,
      "totalSI": 444,
      "siMin": 9.020927,
      "tanks": 30,
      "tankMin": 0.609522,
      "commons": 3164,
      "ciMin": 64.284263
    },
    "timeAlive": {
      "full": "49:13.13",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 2,
      "reconnects": 0,
      "joins": 3,
      "teamSwitches": 4,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "14:42.63",
          "steam": "U:1:852156918",
          "name": "仙人",
          "action": "leave"
        },
        {
          "time": "16:33.50",
          "steam": "U:1:1842269606",
          "name": "小龙虾",
          "action": "join"
        },
        {
          "time": "16:45.13",
          "steam": "U:1:1842269606",
          "name": "小龙虾",
          "action": "leave"
        },
        {
          "time": "33:40.60",
          "steam": "U:1:344582814",
          "name": "海源Ockun",
          "action": "join"
        },
        {
          "time": "34:16.50",
          "steam": "U:1:1797391676",
          "name": "符炫",
          "action": "join"
        },
        {
          "time": "49:13.13",
          "steam": "U:1:1797391676",
          "name": "符炫",
          "action": "switch"
        },
        {
          "time": "49:13.13",
          "steam": "U:1:344582814",
          "name": "海源Ockun",
          "action": "switch"
        },
        {
          "time": "49:15.17",
          "steam": "U:1:344582814",
          "name": "海源Ockun",
          "action": "switch"
        },
        {
          "time": "49:15.17",
          "steam": "U:1:1797391676",
          "name": "符炫",
          "action": "switch"
        }
      ]
    }
  },
  "id": 35,
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261205-145208-c7m3_port/auto-20261205-145208-c7m3_port.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261205-145208-c7m3_port/auto-20261205-145208-c7m3_port.dem",
  "botsAlive": [],
  "recorded": "2026-12-05 14:52:08"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Louis",
    "Zoey"
  ],
  "server": "[CSS] Nanjing 2",
  "time": "01:27.23",
  "siMin": 4.126859,
  "date": "2026-12-05",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 55.17,
      "hs": 3.07,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "01:27.23",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      55.17
    ],
    "hs": [
      3.07
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 0,
      "smokers": 2,
      "hunters": 1,
      "jockeys": 1,
      "chargers": 1,
      "spitters": 1,
      "totalSI": 6,
      "siMin": 4.126859,
      "tanks": 0,
      "tankMin": 0,
      "commons": 68,
      "ciMin": 46.771076
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "01:27.23"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 36,
  "botsAlive": [],
  "recorded": "2026-12-05 13:12:06"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Louis",
    "Zoey"
  ],
  "server": "[CSS] Nanjing 2",
  "time": "01:48.46",
  "siMin": 6.084811,
  "date": "2026-12-05",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 50,
      "hs": 6.19,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "01:48.46",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      50
    ],
    "hs": [
      6.19
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 1,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 2,
      "smokers": 1,
      "hunters": 0,
      "jockeys": 4,
      "chargers": 3,
      "spitters": 1,
      "totalSI": 11,
      "siMin": 6.084811,
      "tanks": 1,
      "tankMin": 0.553164,
      "commons": 96,
      "ciMin": 53.103809
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "01:48.46"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 37,
  "botsAlive": [],
  "recorded": "2026-12-05 13:14:36"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Louis",
    "Zoey"
  ],
  "server": "[CSS] Nanjing 2",
  "time": "02:31.96",
  "siMin": 6.317169,
  "date": "2026-12-05",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 48.34,
      "hs": 4.68,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "02:31.96",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      48.34
    ],
    "hs": [
      4.68
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 2,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 2,
      "smokers": 4,
      "hunters": 1,
      "jockeys": 5,
      "chargers": 2,
      "spitters": 2,
      "totalSI": 16,
      "siMin": 6.317169,
      "tanks": 1,
      "tankMin": 0.394823,
      "commons": 145,
      "ciMin": 57.249347
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "02:31.96"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 38,
  "botsAlive": [],
  "recorded": "2026-12-05 13:05:03"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Louis",
    "Zoey"
  ],
  "server": "[CSS] Nanjing 2",
  "time": "02:49.39",
  "siMin": 6.375446,
  "date": "2026-12-05",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 52.29,
      "hs": 4.77,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "02:49.39",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      52.29
    ],
    "hs": [
      4.77
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 3,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 3,
      "smokers": 4,
      "hunters": 3,
      "jockeys": 4,
      "chargers": 2,
      "spitters": 2,
      "totalSI": 18,
      "siMin": 6.375446,
      "tanks": 1,
      "tankMin": 0.354191,
      "commons": 136,
      "ciMin": 48.17004
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "02:49.39"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 39,
  "botsAlive": [],
  "recorded": "2026-12-05 13:08:32"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Louis",
    "Zoey"
  ],
  "server": "[CSS] Nanjing 2",
  "time": "04:39.26",
  "siMin": 7.734537,
  "date": "2026-12-05",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 56.18,
      "hs": 4.19,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "04:39.26",
      "deaths": 0,
      "kills": {
        "hunter": 8,
        "smoker": 5,
        "boomer": 6,
        "charger": 8,
        "jockey": 6,
        "spitter": 3,
        "si": 36,
        "common": 273,
        "tank": 3,
        "total": 312
      },
      "tankDmg": 12304
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      56.18
    ],
    "hs": [
      4.19
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 2,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 1,
        "p": 4,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 6,
      "smokers": 5,
      "hunters": 8,
      "jockeys": 6,
      "chargers": 8,
      "spitters": 3,
      "totalSI": 36,
      "siMin": 7.734537,
      "tanks": 3,
      "tankMin": 0.644544,
      "commons": 273,
      "ciMin": 58.653575
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "04:39.26"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 40,
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261205-124654-c10m2_drainage/auto-20261205-124654-c10m2_drainage.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261205-124654-c10m2_drainage/auto-20261205-124654-c10m2_drainage.dem",
  "botsAlive": [],
  "recorded": "2026-12-05 12:46:54"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Louis",
    "Zoey"
  ],
  "server": "[CSS] Nanjing 2",
  "time": "01:53.93",
  "siMin": 5.79286,
  "date": "2026-12-05",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 52.94,
      "hs": 6.21,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "01:53.93",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      52.94
    ],
    "hs": [
      6.21
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 2,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 2,
      "smokers": 2,
      "hunters": 2,
      "jockeys": 1,
      "chargers": 1,
      "spitters": 3,
      "totalSI": 11,
      "siMin": 5.79286,
      "tanks": 1,
      "tankMin": 0.526623,
      "commons": 100,
      "ciMin": 52.662368
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "01:53.93"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 41,
  "botsAlive": [],
  "recorded": "2026-12-05 13:02:16"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Louis",
    "Zoey"
  ],
  "server": "[CSS] Nanjing 2",
  "time": "03:51.73",
  "siMin": 6.990791,
  "date": "2026-12-05",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 53.61,
      "hs": 4.23,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "03:51.73",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      53.61
    ],
    "hs": [
      4.23
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 3,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 4,
      "smokers": 5,
      "hunters": 4,
      "jockeys": 4,
      "chargers": 5,
      "spitters": 5,
      "totalSI": 27,
      "siMin": 6.990791,
      "tanks": 3,
      "tankMin": 0.776754,
      "commons": 201,
      "ciMin": 52.04256
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "03:51.73"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 42,
  "botsAlive": [],
  "recorded": "2026-12-05 12:40:19"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Louis",
    "Zoey"
  ],
  "server": "[CSS] Nanjing 2",
  "time": "01:11.83",
  "siMin": 5.011606,
  "date": "2026-12-05",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 53.78,
      "hs": 5.78,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "01:11.83",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      53.78
    ],
    "hs": [
      5.78
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 1,
      "smokers": 1,
      "hunters": 2,
      "jockeys": 1,
      "chargers": 0,
      "spitters": 1,
      "totalSI": 6,
      "siMin": 5.011606,
      "tanks": 0,
      "tankMin": 0,
      "commons": 62,
      "ciMin": 51.786598
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "01:11.83"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 43,
  "botsAlive": [],
  "recorded": "2026-12-05 12:44:56"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Louis",
    "Zoey"
  ],
  "server": "[CSS] Nanjing 2",
  "time": "05:28.00",
  "siMin": 9.329268,
  "date": "2026-12-05",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 53,
      "hs": 5.13,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "05:28.00",
      "deaths": 0,
      "kills": {
        "hunter": 7,
        "smoker": 11,
        "boomer": 7,
        "charger": 9,
        "jockey": 9,
        "spitter": 8,
        "si": 51,
        "common": 303,
        "tank": 4,
        "total": 358
      },
      "tankDmg": 16000
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      53
    ],
    "hs": [
      5.13
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 1,
        "p": 4,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 7,
      "smokers": 11,
      "hunters": 7,
      "jockeys": 9,
      "chargers": 9,
      "spitters": 8,
      "totalSI": 51,
      "siMin": 9.329268,
      "tanks": 4,
      "tankMin": 0.731707,
      "commons": 303,
      "ciMin": 55.42683
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "05:28.00"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 44,
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261205-123018-c10m2_drainage/auto-20261205-123018-c10m2_drainage.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261205-123018-c10m2_drainage/auto-20261205-123018-c10m2_drainage.dem",
  "botsAlive": [],
  "recorded": "2026-12-05 12:30:18"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Louis",
    "Zoey"
  ],
  "server": "[CSS] Nanjing 2",
  "time": "02:32.20",
  "siMin": 5.913269,
  "date": "2026-12-05",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 56.87,
      "hs": 6.13,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "02:32.20",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      56.87
    ],
    "hs": [
      6.13
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 3,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 3,
      "smokers": 2,
      "hunters": 2,
      "jockeys": 4,
      "chargers": 3,
      "spitters": 1,
      "totalSI": 15,
      "siMin": 5.913269,
      "tanks": 1,
      "tankMin": 0.394217,
      "commons": 133,
      "ciMin": 52.430988
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "02:32.20"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 45,
  "botsAlive": [],
  "recorded": "2026-12-05 12:36:56"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Louis",
    "Zoey"
  ],
  "server": "[CSS] Nanjing 2",
  "time": "02:43.23",
  "siMin": 6.616295,
  "date": "2026-12-05",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 61.59,
      "hs": 5.74,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "02:43.23",
      "deaths": 1
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      61.59
    ],
    "hs": [
      5.74
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 2,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 3,
      "smokers": 3,
      "hunters": 2,
      "jockeys": 2,
      "chargers": 5,
      "spitters": 3,
      "totalSI": 18,
      "siMin": 6.616295,
      "tanks": 1,
      "tankMin": 0.367571,
      "commons": 139,
      "ciMin": 51.092502
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "02:43.23"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 1,
      "teamSwitches": 4,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "2:27.63",
          "steam": "U:1:1842269606",
          "name": "小龙虾",
          "action": "join"
        },
        {
          "time": "2:27.63",
          "steam": "U:1:1842269606",
          "name": "小龙虾",
          "action": "switch"
        },
        {
          "time": "2:28.17",
          "steam": "U:1:1842269606",
          "name": "小龙虾",
          "action": "switch"
        },
        {
          "time": "2:43.23",
          "steam": "U:1:1842269606",
          "name": "小龙虾",
          "action": "switch"
        },
        {
          "time": "2:45.27",
          "steam": "U:1:1842269606",
          "name": "小龙虾",
          "action": "switch"
        }
      ]
    }
  },
  "id": 46,
  "botsAlive": [],
  "recorded": "2026-12-05 11:43:59"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Louis",
    "Zoey"
  ],
  "server": "[CSS] Nanjing 2",
  "time": "04:49.76",
  "siMin": 8.69665,
  "date": "2026-12-05",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 54.16,
      "hs": 5.34,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "04:49.76",
      "deaths": 0,
      "kills": {
        "hunter": 10,
        "smoker": 7,
        "boomer": 6,
        "charger": 7,
        "jockey": 7,
        "spitter": 5,
        "si": 42,
        "common": 290,
        "tank": 3,
        "total": 335
      },
      "tankDmg": 12922
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      54.16
    ],
    "hs": [
      5.34
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 1,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 1,
        "p": 4,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 6,
      "smokers": 7,
      "hunters": 10,
      "jockeys": 7,
      "chargers": 7,
      "spitters": 5,
      "totalSI": 42,
      "siMin": 8.69665,
      "tanks": 3,
      "tankMin": 0.621189,
      "commons": 290,
      "ciMin": 60.048301
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "04:49.76"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 1,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "0:47.53",
          "steam": "U:1:1797391676",
          "name": "符炫",
          "action": "leave"
        }
      ]
    }
  },
  "id": 47,
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261205-122427-c10m2_drainage/auto-20261205-122427-c10m2_drainage.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261205-122427-c10m2_drainage/auto-20261205-122427-c10m2_drainage.dem",
  "botsAlive": [],
  "recorded": "2026-12-05 12:24:27"
},
{
  "map": "c1m4_atrium",
  "category": "full-team",
  "bots": [
    "Coach",
    "Rochelle"
  ],
  "server": "[CSS] Nanjing 1",
  "time": "11:11.70",
  "siMin": 6.342114,
  "date": "2026-12-05",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "远洋 钻石湾",
      "steam": "76561198873643294",
      "si": 10,
      "ci": 27,
      "tank": 8,
      "acc": 57.51,
      "hs": 5.86,
      "ffGiven": 1,
      "ffTaken": 9,
      "alive": "8:45.77",
      "deaths": 1
    },
    {
      "name": "天蛙",
      "steam": "76561199082399836",
      "si": 79,
      "ci": 45,
      "tank": 60,
      "acc": 52.19,
      "hs": 7.05,
      "ffGiven": 9,
      "ffTaken": 0,
      "alive": "11:11.70",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      10,
      79
    ],
    "ci": [
      27,
      45
    ],
    "tank": [
      8,
      60
    ],
    "acc": [
      57.51,
      52.19
    ],
    "hs": [
      5.86,
      7.05
    ],
    "ffGiven": [
      1,
      9
    ],
    "ffTaken": [
      9,
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 2,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 1,
        "b": 0
      },
      {
        "m": 1,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 11,
      "smokers": 13,
      "hunters": 12,
      "jockeys": 9,
      "chargers": 13,
      "spitters": 13,
      "totalSI": 71,
      "siMin": 6.342114,
      "tanks": 5,
      "tankMin": 0.446627,
      "commons": 333,
      "ciMin": 29.745412
    },
    "timeAlive": {
      "full": "11:11.70",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 1,
      "teamSwitches": 4,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "3:57.20",
          "steam": "U:1:1253119561",
          "name": "与小猫为伴",
          "action": "join"
        },
        {
          "time": "4:08.23",
          "steam": "U:1:1253119561",
          "name": "与小猫为伴",
          "action": "switch"
        },
        {
          "time": "4:12.73",
          "steam": "U:1:1253119561",
          "name": "与小猫为伴",
          "action": "switch"
        },
        {
          "time": "11:11.70",
          "steam": "U:1:1253119561",
          "name": "与小猫为伴",
          "action": "switch"
        },
        {
          "time": "11:13.77",
          "steam": "U:1:1253119561",
          "name": "与小猫为伴",
          "action": "switch"
        }
      ]
    }
  },
  "id": 48,
  "botsAlive": [
    "Coach",
    "Rochelle"
  ],
  "recorded": "2026-12-05 19:23:21"
},
{
  "map": "c1m4_atrium",
  "category": "full-team",
  "bots": [
    "Rochelle"
  ],
  "server": "[CSS] Nanjing 1",
  "time": "19:00.46",
  "siMin": 7.260185,
  "date": "2026-12-05",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "远洋 钻石湾",
      "steam": "76561198873643294",
      "si": 21,
      "ci": 31,
      "tank": 36,
      "acc": 58.88,
      "hs": 7.48,
      "ffGiven": 17,
      "ffTaken": 43,
      "alive": "16:32.50",
      "deaths": 1
    },
    {
      "name": "天蛙",
      "steam": "76561199082399836",
      "si": 58,
      "ci": 41,
      "tank": 34,
      "acc": 49.67,
      "hs": 5.09,
      "ffGiven": 6,
      "ffTaken": 9,
      "alive": "19:00.46",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      21,
      58
    ],
    "ci": [
      31,
      41
    ],
    "tank": [
      36,
      34
    ],
    "acc": [
      58.88,
      49.67
    ],
    "hs": [
      7.48,
      5.09
    ],
    "ffGiven": [
      17,
      6
    ],
    "ffTaken": [
      43,
      9
    ],
    "med": [
      {
        "kits": 1,
        "pills": 3,
        "defibs": 0,
        "defibUsed": 1,
        "adr": 1
      },
      {
        "kits": 1,
        "pills": 3,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 2
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 3,
        "p": 1,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 15,
      "smokers": 20,
      "hunters": 30,
      "jockeys": 26,
      "chargers": 25,
      "spitters": 22,
      "totalSI": 138,
      "siMin": 7.260185,
      "tanks": 4,
      "tankMin": 0.21044,
      "commons": 555,
      "ciMin": 29.19857
    },
    "timeAlive": {
      "full": "19:00.46",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 1,
      "reconnects": 0,
      "joins": 1,
      "teamSwitches": 1,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "4:01.73",
          "steam": "U:1:1253119561",
          "name": "与小猫为伴",
          "action": "leave"
        },
        {
          "time": "5:28.70",
          "steam": "U:1:1797391676",
          "name": "符炫",
          "action": "join"
        },
        {
          "time": "5:28.70",
          "steam": "U:1:1797391676",
          "name": "符炫",
          "action": "switch"
        }
      ]
    }
  },
  "id": 49,
  "botsAlive": [
    "Rochelle"
  ],
  "recorded": "2026-12-05 19:35:51"
},
{
  "map": "c8m4_interior",
  "category": "full-team",
  "bots": [],
  "server": "[CSS] Nanjing 2",
  "time": "33:02.36",
  "siMin": 17.161304,
  "date": "2026-12-05",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "CSShost",
      "steam": "76561198369320985",
      "si": 26,
      "ci": 25,
      "tank": 32,
      "acc": 58.09,
      "hs": 9.4,
      "ffGiven": 46,
      "ffTaken": 59,
      "alive": "12:29.17",
      "deaths": 1,
      "kills": {
        "hunter": 40,
        "smoker": 17,
        "boomer": 18,
        "charger": 27,
        "jockey": 25,
        "spitter": 18,
        "si": 145,
        "common": 928,
        "tank": 25,
        "total": 1098
      },
      "tankDmg": 98290
    },
    {
      "name": "仙人",
      "steam": "76561198812422646",
      "si": 29,
      "ci": 20,
      "tank": 21,
      "acc": 30.3,
      "hs": 2.87,
      "ffGiven": 57,
      "ffTaken": 44,
      "alive": "32:31.33",
      "deaths": 1,
      "kills": {
        "hunter": 41,
        "smoker": 34,
        "boomer": 18,
        "charger": 27,
        "jockey": 30,
        "spitter": 15,
        "si": 165,
        "common": 717,
        "tank": 20,
        "total": 902
      },
      "tankDmg": 64584
    },
    {
      "name": "爆刘继芬",
      "steam": "76561199805488324",
      "si": 19,
      "ci": 20,
      "tank": 18,
      "acc": 34.88,
      "hs": 4,
      "ffGiven": 21,
      "ffTaken": 12,
      "alive": "30:39.30",
      "deaths": 1,
      "kills": {
        "hunter": 28,
        "smoker": 13,
        "boomer": 15,
        "charger": 19,
        "jockey": 22,
        "spitter": 9,
        "si": 106,
        "common": 739,
        "tank": 7,
        "total": 852
      },
      "tankDmg": 56099
    },
    {
      "name": "No_Name_NoNa",
      "steam": "76561198411370935",
      "si": 27,
      "ci": 35,
      "tank": 29,
      "acc": 39.06,
      "hs": 3.28,
      "ffGiven": 43,
      "ffTaken": 52,
      "alive": "33:02.36",
      "deaths": 0,
      "kills": {
        "hunter": 24,
        "smoker": 22,
        "boomer": 21,
        "charger": 27,
        "jockey": 23,
        "spitter": 34,
        "si": 151,
        "common": 1261,
        "tank": 24,
        "total": 1436
      },
      "tankDmg": 88086
    }
  ],
  "stats": {
    "si": [
      26,
      29,
      19,
      27
    ],
    "ci": [
      25,
      20,
      20,
      35
    ],
    "tank": [
      32,
      21,
      18,
      29
    ],
    "acc": [
      58.09,
      30.3,
      34.88,
      39.06
    ],
    "hs": [
      9.4,
      2.87,
      4,
      3.28
    ],
    "ffGiven": [
      46,
      57,
      21,
      43
    ],
    "ffTaken": [
      59,
      44,
      12,
      52
    ],
    "med": [
      {
        "kits": 2,
        "pills": 9,
        "defibs": 1,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 2,
        "pills": 4,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 3
      },
      {
        "kits": 3,
        "pills": 2,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 2,
        "pills": 3,
        "defibs": 0,
        "defibUsed": 1,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 11,
        "p": 1,
        "b": 16
      },
      {
        "m": 3,
        "p": 2,
        "b": 4
      },
      {
        "m": 1,
        "p": 0,
        "b": 1
      },
      {
        "m": 3,
        "p": 1,
        "b": 3
      }
    ],
    "teamKills": {
      "boomers": 72,
      "smokers": 86,
      "hunters": 133,
      "jockeys": 100,
      "chargers": 100,
      "spitters": 76,
      "totalSI": 567,
      "siMin": 17.161304,
      "tanks": 76,
      "tankMin": 2.30028,
      "commons": 3645,
      "ciMin": 110.322669
    },
    "timeAlive": {
      "full": "33:02.36",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 2,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "33:02.37",
          "steam": "U:1:1060918078",
          "name": "ccccc",
          "action": "switch"
        },
        {
          "time": "33:04.37",
          "steam": "U:1:1060918078",
          "name": "ccccc",
          "action": "switch"
        }
      ]
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261205-195150-c8m4_interior/auto-20261205-195150-c8m4_interior.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261205-195150-c8m4_interior/auto-20261205-195150-c8m4_interior.dem",
  "id": 50,
  "botsAlive": [],
  "recorded": "2026-12-05 19:51:50"
},
{
  "map": "c8m4_interior",
  "category": "full-team",
  "bots": [],
  "server": "[CSS] Nanjing 2",
  "time": "38:15.70",
  "siMin": 17.406454,
  "date": "2026-12-05",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "CSShost",
      "steam": "76561198369320985",
      "si": 25,
      "ci": 28,
      "tank": 33,
      "acc": 59.99,
      "hs": 9.92,
      "ffGiven": 18,
      "ffTaken": 39,
      "alive": "38:00.43",
      "deaths": 1,
      "kills": {
        "hunter": 35,
        "smoker": 31,
        "boomer": 25,
        "charger": 18,
        "jockey": 31,
        "spitter": 28,
        "si": 168,
        "common": 1257,
        "tank": 40,
        "total": 1465
      },
      "tankDmg": 119916
    },
    {
      "name": "仙人",
      "steam": "76561198812422646",
      "si": 33,
      "ci": 21,
      "tank": 20,
      "acc": 31.56,
      "hs": 2.81,
      "ffGiven": 36,
      "ffTaken": 20,
      "alive": "35:03.50",
      "deaths": 1,
      "kills": {
        "hunter": 45,
        "smoker": 54,
        "boomer": 21,
        "charger": 31,
        "jockey": 50,
        "spitter": 16,
        "si": 217,
        "common": 926,
        "tank": 20,
        "total": 1163
      },
      "tankDmg": 74336
    },
    {
      "name": "爆刘继芬",
      "steam": "76561199805488324",
      "si": 19,
      "ci": 20,
      "tank": 19,
      "acc": 35.07,
      "hs": 3.54,
      "ffGiven": 33,
      "ffTaken": 29,
      "alive": "38:01.17",
      "deaths": 1,
      "kills": {
        "hunter": 26,
        "smoker": 25,
        "boomer": 16,
        "charger": 17,
        "jockey": 31,
        "spitter": 12,
        "si": 127,
        "common": 900,
        "tank": 13,
        "total": 1040
      },
      "tankDmg": 69806
    },
    {
      "name": "No_Name_NoNa",
      "steam": "76561198411370935",
      "si": 23,
      "ci": 30,
      "tank": 28,
      "acc": 37.51,
      "hs": 3.2,
      "ffGiven": 25,
      "ffTaken": 24,
      "alive": "38:15.70",
      "deaths": 0,
      "kills": {
        "hunter": 20,
        "smoker": 32,
        "boomer": 21,
        "charger": 35,
        "jockey": 22,
        "spitter": 24,
        "si": 154,
        "common": 1345,
        "tank": 19,
        "total": 1518
      },
      "tankDmg": 103355
    }
  ],
  "stats": {
    "si": [
      25,
      33,
      19,
      23
    ],
    "ci": [
      28,
      21,
      20,
      30
    ],
    "tank": [
      33,
      20,
      19,
      28
    ],
    "acc": [
      59.99,
      31.56,
      35.07,
      37.51
    ],
    "hs": [
      9.92,
      2.81,
      3.54,
      3.2
    ],
    "ffGiven": [
      18,
      36,
      33,
      25
    ],
    "ffTaken": [
      39,
      20,
      29,
      24
    ],
    "med": [
      {
        "kits": 1,
        "pills": 12,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 1
      },
      {
        "kits": 2,
        "pills": 2,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 2,
        "pills": 3,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 3,
        "pills": 6,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 1
      }
    ],
    "throwables": [
      {
        "m": 10,
        "p": 2,
        "b": 34
      },
      {
        "m": 2,
        "p": 0,
        "b": 2
      },
      {
        "m": 0,
        "p": 1,
        "b": 2
      },
      {
        "m": 3,
        "p": 1,
        "b": 2
      }
    ],
    "teamKills": {
      "boomers": 83,
      "smokers": 142,
      "hunters": 126,
      "jockeys": 134,
      "chargers": 101,
      "spitters": 80,
      "totalSI": 666,
      "siMin": 17.406454,
      "tanks": 92,
      "tankMin": 2.404495,
      "commons": 4428,
      "ciMin": 115.7294
    },
    "timeAlive": {
      "full": "38:15.70",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 2,
      "reconnects": 0,
      "joins": 3,
      "teamSwitches": 4,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "0:36.10",
          "steam": "U:1:1747269814",
          "name": "求生小小生",
          "action": "join"
        },
        {
          "time": "18:33.70",
          "steam": "U:1:1060918078",
          "name": "ccccc",
          "action": "leave"
        },
        {
          "time": "24:38.73",
          "steam": "U:1:107212815",
          "name": "cholula",
          "action": "join"
        },
        {
          "time": "25:58.90",
          "steam": "U:1:107212815",
          "name": "cholula",
          "action": "leave"
        },
        {
          "time": "28:00.27",
          "steam": "U:1:1803110748",
          "name": "猪猪猫",
          "action": "join"
        },
        {
          "time": "38:15.70",
          "steam": "U:1:1747269814",
          "name": "求生小小生",
          "action": "switch"
        },
        {
          "time": "38:15.70",
          "steam": "U:1:1803110748",
          "name": "猪猪猫",
          "action": "switch"
        },
        {
          "time": "38:17.77",
          "steam": "U:1:1803110748",
          "name": "猪猪猫",
          "action": "switch"
        },
        {
          "time": "38:17.77",
          "steam": "U:1:1747269814",
          "name": "求生小小生",
          "action": "switch"
        }
      ]
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261205-202638-c8m4_interior/auto-20261205-202638-c8m4_interior.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261205-202638-c8m4_interior/auto-20261205-202638-c8m4_interior.dem",
  "id": 51,
  "botsAlive": [],
  "recorded": "2026-12-05 20:26:38"
},
{
  "map": "c5m1_waterfront",
  "category": "full-team",
  "bots": [],
  "server": "[CSS] Nanjing 2",
  "time": "22:14.86",
  "siMin": 8.675023,
  "date": "2026-12-05",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "仙人",
      "steam": "76561198812422646",
      "si": 17,
      "ci": 27,
      "tank": 29,
      "acc": 31.68,
      "hs": 2.02,
      "ffGiven": 11,
      "ffTaken": 11,
      "alive": "22:14.86",
      "deaths": 1,
      "kills": {
        "hunter": 8,
        "smoker": 5,
        "boomer": 3,
        "charger": 11,
        "jockey": 6,
        "spitter": 0,
        "si": 33,
        "common": 353,
        "tank": 9,
        "total": 395
      },
      "tankDmg": 43510
    },
    {
      "name": "求生小小生",
      "steam": "76561199707535542",
      "si": 16,
      "ci": 37,
      "tank": 34,
      "acc": 41.97,
      "hs": 3.94,
      "ffGiven": 10,
      "ffTaken": 2,
      "alive": "21:45.07",
      "deaths": 1,
      "kills": {
        "hunter": 7,
        "smoker": 2,
        "boomer": 6,
        "charger": 10,
        "jockey": 3,
        "spitter": 2,
        "si": 30,
        "common": 479,
        "tank": 10,
        "total": 519
      },
      "tankDmg": 51026
    },
    {
      "name": "爆刘继芬",
      "steam": "76561199805488324",
      "si": 13,
      "ci": 13,
      "tank": 26,
      "acc": 36.54,
      "hs": 2.68,
      "ffGiven": 8,
      "ffTaken": 9,
      "alive": "19:31.30",
      "aliveFinal": "21:46.83",
      "deaths": 2,
      "kills": {
        "hunter": 4,
        "smoker": 2,
        "boomer": 4,
        "charger": 11,
        "jockey": 2,
        "spitter": 3,
        "si": 26,
        "common": 163,
        "tank": 12,
        "total": 201
      },
      "tankDmg": 38883
    },
    {
      "name": "No_Name_NoNa",
      "steam": "76561198411370935",
      "si": 54,
      "ci": 23,
      "tank": 10,
      "acc": 35.59,
      "hs": 3.25,
      "ffGiven": 0,
      "ffTaken": 7,
      "alive": "22:14.86",
      "deaths": 0,
      "kills": {
        "hunter": 13,
        "smoker": 23,
        "boomer": 10,
        "charger": 8,
        "jockey": 34,
        "spitter": 16,
        "si": 104,
        "common": 296,
        "tank": 5,
        "total": 405
      },
      "tankDmg": 14829
    }
  ],
  "stats": {
    "si": [
      17,
      16,
      13,
      54
    ],
    "ci": [
      27,
      37,
      13,
      23
    ],
    "tank": [
      29,
      34,
      26,
      10
    ],
    "acc": [
      31.68,
      41.97,
      36.54,
      35.59
    ],
    "hs": [
      2.02,
      3.94,
      2.68,
      3.25
    ],
    "ffGiven": [
      11,
      10,
      8,
      0
    ],
    "ffTaken": [
      11,
      2,
      9,
      7
    ],
    "med": [
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 1,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 1,
        "defibs": 1,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 1,
        "p": 2,
        "b": 1
      },
      {
        "m": 1,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 23,
      "smokers": 32,
      "hunters": 32,
      "jockeys": 45,
      "chargers": 40,
      "spitters": 21,
      "totalSI": 193,
      "siMin": 8.675023,
      "tanks": 36,
      "tankMin": 1.618139,
      "commons": 1291,
      "ciMin": 58.028263
    },
    "timeAlive": {
      "full": "22:14.86",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 1,
      "reconnects": 0,
      "joins": 1,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "15:25.60",
          "steam": "U:1:112124528",
          "name": "罗斯福10",
          "action": "join"
        },
        {
          "time": "16:33.37",
          "steam": "U:1:112124528",
          "name": "罗斯福10",
          "action": "leave"
        }
      ]
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261205-211044-c5m1_waterfront/auto-20261205-211044-c5m1_waterfront.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261205-211044-c5m1_waterfront/auto-20261205-211044-c5m1_waterfront.dem",
  "id": 52,
  "botsAlive": [],
  "recorded": "2026-12-05 21:10:44"
},
{
  "map": "c12m2_traintunnel",
  "category": "full-team",
  "bots": [],
  "server": "[CSS] Nanjing 1",
  "time": "73:22.66",
  "siMin": 10.956995,
  "date": "2026-12-05",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "远洋 钻石湾",
      "steam": "76561198873643294",
      "si": 24,
      "ci": 23,
      "tank": 17,
      "acc": 31.1,
      "hs": 2.5,
      "ffGiven": 39,
      "ffTaken": 9,
      "alive": "72:08.23",
      "deaths": 1,
      "kills": {
        "hunter": 32,
        "smoker": 59,
        "boomer": 31,
        "charger": 20,
        "jockey": 17,
        "spitter": 33,
        "si": 192,
        "common": 1134,
        "tank": 19,
        "total": 1345
      },
      "tankDmg": 123270
    },
    {
      "name": "Cxzstar",
      "steam": "76561198999242989",
      "si": 22,
      "ci": 17,
      "tank": 38,
      "acc": 65.13,
      "hs": 16.23,
      "ffGiven": 14,
      "ffTaken": 30,
      "alive": "73:22.66",
      "deaths": 1,
      "kills": {
        "hunter": 35,
        "smoker": 34,
        "boomer": 19,
        "charger": 16,
        "jockey": 58,
        "spitter": 16,
        "si": 178,
        "common": 804,
        "tank": 53,
        "total": 1035
      },
      "tankDmg": 271263
    },
    {
      "name": "天蛙",
      "steam": "76561199082399836",
      "si": 22,
      "ci": 43,
      "tank": 11,
      "acc": 36.9,
      "hs": 2.51,
      "ffGiven": 19,
      "ffTaken": 17,
      "alive": "73:18.50",
      "deaths": 1,
      "kills": {
        "hunter": 38,
        "smoker": 19,
        "boomer": 23,
        "charger": 49,
        "jockey": 19,
        "spitter": 25,
        "si": 173,
        "common": 2058,
        "tank": 21,
        "total": 2252
      },
      "tankDmg": 76676
    },
    {
      "name": "符炫",
      "steam": "76561199757657404",
      "si": 32,
      "ci": 17,
      "tank": 34,
      "acc": 41.89,
      "hs": 4.6,
      "ffGiven": 22,
      "ffTaken": 38,
      "alive": "73:17.10",
      "deaths": 1,
      "kills": {
        "hunter": 60,
        "smoker": 54,
        "boomer": 32,
        "charger": 22,
        "jockey": 55,
        "spitter": 38,
        "si": 261,
        "common": 837,
        "tank": 83,
        "total": 1181
      },
      "tankDmg": 238011
    }
  ],
  "stats": {
    "si": [
      24,
      22,
      22,
      32
    ],
    "ci": [
      23,
      17,
      43,
      17
    ],
    "tank": [
      17,
      38,
      11,
      34
    ],
    "acc": [
      31.1,
      65.13,
      36.9,
      41.89
    ],
    "hs": [
      2.5,
      16.23,
      2.51,
      4.6
    ],
    "ffGiven": [
      39,
      14,
      19,
      22
    ],
    "ffTaken": [
      9,
      30,
      17,
      38
    ],
    "med": [
      {
        "kits": 1,
        "pills": 0,
        "defibs": 1,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 2,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 4,
        "pills": 4,
        "defibs": 0,
        "defibUsed": 1,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 1,
        "b": 1
      },
      {
        "m": 4,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 1,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 105,
      "smokers": 166,
      "hunters": 165,
      "jockeys": 149,
      "chargers": 107,
      "spitters": 112,
      "totalSI": 804,
      "siMin": 10.956995,
      "tanks": 176,
      "tankMin": 2.398546,
      "commons": 4833,
      "ciMin": 65.864624
    },
    "timeAlive": {
      "full": "73:22.66",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 2,
      "reconnects": 0,
      "joins": 2,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "8:08.60",
          "steam": "U:1:1747269814",
          "name": "求生小小生",
          "action": "join"
        },
        {
          "time": "20:44.33",
          "steam": "U:1:1747269814",
          "name": "求生小小生",
          "action": "leave"
        },
        {
          "time": "32:58.03",
          "steam": "U:1:747968228",
          "name": "Celester",
          "action": "join"
        },
        {
          "time": "34:22.50",
          "steam": "U:1:747968228",
          "name": "Celester",
          "action": "leave"
        }
      ]
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261205-200622-c12m2_traintunnel/auto-20261205-200622-c12m2_traintunnel.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261205-200622-c12m2_traintunnel/auto-20261205-200622-c12m2_traintunnel.dem",
  "id": 53,
  "botsAlive": [],
  "recorded": "2026-12-05 20:06:22"
},
{
  "map": "c4m3_sugarmill_b",
  "category": "full-team",
  "bots": [],
  "server": "[CSS] Nanjing 1",
  "time": "45:33.53",
  "siMin": 13.103918,
  "date": "2026-12-05",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "与小猫为伴",
      "steam": "76561199213385289",
      "si": 8,
      "ci": 57,
      "tank": 27,
      "acc": 63.94,
      "hs": 12.72,
      "ffGiven": 107,
      "ffTaken": 9,
      "alive": "45:33.53",
      "deaths": 1,
      "kills": {
        "hunter": 16,
        "smoker": 3,
        "boomer": 7,
        "charger": 12,
        "jockey": 2,
        "spitter": 6,
        "si": 46,
        "common": 2046,
        "tank": 33,
        "total": 2125
      },
      "tankDmg": 104082
    },
    {
      "name": "小龙虾",
      "steam": "76561199802535334",
      "si": 36,
      "ci": 18,
      "tank": 24,
      "acc": 49.01,
      "hs": 5.26,
      "ffGiven": 33,
      "ffTaken": 64,
      "alive": "45:33.53",
      "deaths": 0,
      "kills": {
        "hunter": 53,
        "smoker": 32,
        "boomer": 31,
        "charger": 30,
        "jockey": 32,
        "spitter": 37,
        "si": 215,
        "common": 654,
        "tank": 15,
        "total": 884
      },
      "tankDmg": 94094
    },
    {
      "name": "Eternity",
      "steam": "76561198804785099",
      "si": 30,
      "ci": 16,
      "tank": 27,
      "acc": 64.25,
      "hs": 6.58,
      "ffGiven": 3,
      "ffTaken": 61,
      "alive": "45:33.53",
      "deaths": 0,
      "kills": {
        "hunter": 44,
        "smoker": 37,
        "boomer": 25,
        "charger": 18,
        "jockey": 41,
        "spitter": 13,
        "si": 178,
        "common": 554,
        "tank": 26,
        "total": 758
      },
      "tankDmg": 105005
    },
    {
      "name": "Vanilla",
      "steam": "76561199208744812",
      "si": 26,
      "ci": 9,
      "tank": 21,
      "acc": 50.61,
      "hs": 4.02,
      "ffGiven": 13,
      "ffTaken": 22,
      "alive": "45:33.53",
      "deaths": 0,
      "kills": {
        "hunter": 26,
        "smoker": 35,
        "boomer": 19,
        "charger": 15,
        "jockey": 28,
        "spitter": 32,
        "si": 155,
        "common": 307,
        "tank": 23,
        "total": 485
      },
      "tankDmg": 83033
    }
  ],
  "stats": {
    "si": [
      8,
      36,
      30,
      26
    ],
    "ci": [
      57,
      18,
      16,
      9
    ],
    "tank": [
      27,
      24,
      27,
      21
    ],
    "acc": [
      63.94,
      49.01,
      64.25,
      50.61
    ],
    "hs": [
      12.72,
      5.26,
      6.58,
      4.02
    ],
    "ffGiven": [
      107,
      33,
      3,
      13
    ],
    "ffTaken": [
      9,
      64,
      61,
      22
    ],
    "med": [
      {
        "kits": 2,
        "pills": 11,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 3
      },
      {
        "kits": 2,
        "pills": 2,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 3,
        "pills": 4,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 1
      },
      {
        "kits": 3,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 1
      }
    ],
    "throwables": [
      {
        "m": 6,
        "p": 7,
        "b": 1
      },
      {
        "m": 3,
        "p": 0,
        "b": 0
      },
      {
        "m": 1,
        "p": 3,
        "b": 0
      },
      {
        "m": 1,
        "p": 0,
        "b": 1
      }
    ],
    "teamKills": {
      "boomers": 82,
      "smokers": 108,
      "hunters": 139,
      "jockeys": 103,
      "chargers": 77,
      "spitters": 88,
      "totalSI": 597,
      "siMin": 13.103918,
      "tanks": 97,
      "tankMin": 2.129112,
      "commons": 3569,
      "ciMin": 78.338165
    },
    "timeAlive": {
      "full": "45:33.53",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 2,
      "reconnects": 1,
      "joins": 2,
      "teamSwitches": 2,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "10:44.60",
          "steam": "U:1:1248479084",
          "name": "Vanilla",
          "action": "leave"
        },
        {
          "time": "11:24.53",
          "steam": "U:1:1248479084",
          "name": "Vanilla",
          "action": "join"
        },
        {
          "time": "11:26.10",
          "steam": "U:1:1248479084",
          "name": "Vanilla",
          "action": "switch"
        },
        {
          "time": "12:41.13",
          "steam": "U:1:1248479084",
          "name": "Vanilla",
          "action": "leave"
        },
        {
          "time": "14:14.27",
          "steam": "U:1:1248479084",
          "name": "Vanilla",
          "action": "join"
        },
        {
          "time": "14:15.03",
          "steam": "U:1:1248479084",
          "name": "Vanilla",
          "action": "switch"
        }
      ]
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261205-222633-c4m3_sugarmill_b/auto-20261205-222633-c4m3_sugarmill_b.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261205-222633-c4m3_sugarmill_b/auto-20261205-222633-c4m3_sugarmill_b.dem",
  "id": 54,
  "botsAlive": [],
  "recorded": "2026-12-05 22:26:33"
},
{
  "map": "c5m2_park",
  "category": "full-team",
  "bots": [],
  "server": "[CSS] Nanjing 1",
  "time": "209:00.46",
  "siMin": 16.367811,
  "date": "2026-12-05",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "小龙虾",
      "steam": "76561199802535334",
      "si": 22,
      "ci": 22,
      "tank": 28,
      "acc": 56.02,
      "hs": 4.79,
      "ffGiven": 26,
      "ffTaken": 31,
      "alive": "209:00.46",
      "deaths": 0,
      "kills": {
        "hunter": 169,
        "smoker": 106,
        "boomer": 102,
        "charger": 145,
        "jockey": 117,
        "spitter": 104,
        "si": 743,
        "common": 3281,
        "tank": 169,
        "total": 4193
      },
      "tankDmg": 670890
    },
    {
      "name": "Eternity",
      "steam": "76561198804785099",
      "si": 14,
      "ci": 35,
      "tank": 22,
      "acc": 66.66,
      "hs": 5.77,
      "ffGiven": 10,
      "ffTaken": 15,
      "alive": "208:16.63",
      "deaths": 1,
      "kills": {
        "hunter": 73,
        "smoker": 70,
        "boomer": 31,
        "charger": 95,
        "jockey": 132,
        "spitter": 68,
        "si": 469,
        "common": 5231,
        "tank": 176,
        "total": 5876
      },
      "tankDmg": 544500
    },
    {
      "name": "忽而今夏",
      "steam": "76561199001434815",
      "si": 29,
      "ci": 11,
      "tank": 22,
      "acc": 46.19,
      "hs": 3.07,
      "ffGiven": 31,
      "ffTaken": 45,
      "alive": "125:56.33",
      "aliveFinal": "209:00.46",
      "deaths": 2,
      "kills": {
        "hunter": 255,
        "smoker": 126,
        "boomer": 162,
        "charger": 133,
        "jockey": 159,
        "spitter": 155,
        "si": 990,
        "common": 1651,
        "tank": 115,
        "total": 2756
      },
      "tankDmg": 542772
    },
    {
      "name": "Seriva",
      "steam": "76561199479179038",
      "si": 36,
      "ci": 33,
      "tank": 28,
      "acc": 48.11,
      "hs": 3.92,
      "ffGiven": 48,
      "ffTaken": 24,
      "alive": "209:00.46",
      "deaths": 1,
      "kills": {
        "hunter": 230,
        "smoker": 174,
        "boomer": 161,
        "charger": 254,
        "jockey": 229,
        "spitter": 171,
        "si": 1219,
        "common": 4899,
        "tank": 146,
        "total": 6264
      },
      "tankDmg": 668498
    }
  ],
  "stats": {
    "si": [
      22,
      14,
      29,
      36
    ],
    "ci": [
      22,
      35,
      11,
      33
    ],
    "tank": [
      28,
      22,
      22,
      28
    ],
    "acc": [
      56.02,
      66.66,
      46.19,
      48.11
    ],
    "hs": [
      4.79,
      5.77,
      3.07,
      3.92
    ],
    "ffGiven": [
      26,
      10,
      31,
      48
    ],
    "ffTaken": [
      31,
      15,
      45,
      24
    ],
    "med": [
      {
        "kits": 1,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 6,
        "pills": 3,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 3
      },
      {
        "kits": 1,
        "pills": 1,
        "defibs": 1,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 2,
        "pills": 3,
        "defibs": 0,
        "defibUsed": 1,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 2,
        "p": 0,
        "b": 0
      },
      {
        "m": 1,
        "p": 1,
        "b": 0
      },
      {
        "m": 2,
        "p": 1,
        "b": 0
      },
      {
        "m": 4,
        "p": 2,
        "b": 1
      }
    ],
    "teamKills": {
      "boomers": 456,
      "smokers": 476,
      "hunters": 727,
      "jockeys": 637,
      "chargers": 627,
      "spitters": 498,
      "totalSI": 3421,
      "siMin": 16.367811,
      "tanks": 606,
      "tankMin": 2.899413,
      "commons": 15062,
      "ciMin": 72.0643
    },
    "timeAlive": {
      "full": "209:00.46",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 9,
      "reconnects": 3,
      "joins": 11,
      "teamSwitches": 4,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "32:12.03",
          "steam": "U:1:1116659390",
          "name": "ヰ世界情緒",
          "action": "join"
        },
        {
          "time": "37:31.20",
          "steam": "U:1:1163919725",
          "name": "金毛",
          "action": "join"
        },
        {
          "time": "43:08.03",
          "steam": "U:1:1133650991",
          "name": "命运中的男人",
          "action": "join"
        },
        {
          "time": "50:50.80",
          "steam": "U:1:1044843567",
          "name": "Sugar Maple",
          "action": "join"
        },
        {
          "time": "51:23.50",
          "steam": "U:1:1044843567",
          "name": "Sugar Maple",
          "action": "leave"
        },
        {
          "time": "68:03.53",
          "steam": "U:1:1116659390",
          "name": "ヰ世界情緒",
          "action": "leave"
        },
        {
          "time": "72:28.40",
          "steam": "U:1:1163919725",
          "name": "金毛",
          "action": "leave"
        },
        {
          "time": "97:45.87",
          "steam": "U:1:1133650991",
          "name": "命运中的男人",
          "action": "leave"
        },
        {
          "time": "100:28.93",
          "steam": "U:1:1133650991",
          "name": "命运中的男人",
          "action": "join"
        },
        {
          "time": "110:45.77",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "join"
        },
        {
          "time": "111:19.47",
          "steam": "U:1:1116659390",
          "name": "ヰ世界情緒",
          "action": "join"
        },
        {
          "time": "116:39.27",
          "steam": "U:1:1116659390",
          "name": "ヰ世界情緒",
          "action": "leave"
        },
        {
          "time": "128:07.20",
          "steam": "U:1:1262029370",
          "name": "3cwater",
          "action": "join"
        },
        {
          "time": "141:33.70",
          "steam": "U:1:1528920060",
          "name": "RAY",
          "action": "join"
        },
        {
          "time": "143:12.60",
          "steam": "U:1:1528920060",
          "name": "RAY",
          "action": "leave"
        },
        {
          "time": "161:55.17",
          "steam": "U:1:1262029370",
          "name": "3cwater",
          "action": "leave"
        },
        {
          "time": "199:29.30",
          "steam": "U:1:1262029370",
          "name": "3cwater",
          "action": "join"
        },
        {
          "time": "201:22.57",
          "steam": "U:1:1262029370",
          "name": "3cwater",
          "action": "leave"
        },
        {
          "time": "205:31.93",
          "steam": "U:1:1412271925",
          "name": "✧MazaT✧",
          "action": "join"
        },
        {
          "time": "205:37.20",
          "steam": "U:1:1412271925",
          "name": "✧MazaT✧",
          "action": "leave"
        },
        {
          "time": "209:00.47",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "switch"
        },
        {
          "time": "209:00.47",
          "steam": "U:1:1133650991",
          "name": "命运中的男人",
          "action": "switch"
        },
        {
          "time": "209:02.57",
          "steam": "U:1:1133650991",
          "name": "命运中的男人",
          "action": "switch"
        },
        {
          "time": "209:02.57",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "switch"
        }
      ]
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261205-232821-c5m2_park/auto-20261205-232821-c5m2_park.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261205-232821-c5m2_park/auto-20261205-232821-c5m2_park.dem",
  "id": 55,
  "recorded": "2026-12-05 23:28:21"
},
{
  "map": "c1m4_atrium",
  "category": "solo",
  "bots": [
    "Ellis",
    "Rochelle",
    "Coach"
  ],
  "server": "[CSS] Nanjing 1",
  "time": "01:42.50",
  "siMin": 1.170731,
  "date": "2026-12-06",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "y星程",
      "steam": "76561199822355417",
      "si": 100,
      "ci": 100,
      "tank": 0,
      "acc": 72.97,
      "hs": 13.51,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "01:42.50",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      0
    ],
    "acc": [
      72.97
    ],
    "hs": [
      13.51
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 0,
      "smokers": 0,
      "hunters": 0,
      "jockeys": 1,
      "chargers": 1,
      "spitters": 0,
      "totalSI": 2,
      "siMin": 1.170731,
      "tanks": 0,
      "tankMin": 0,
      "commons": 23,
      "ciMin": 13.463414
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "01:42.50"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 56,
  "botsAlive": [],
  "recorded": "2026-12-06 15:04:38"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Louis",
    "Zoey"
  ],
  "server": "[CSS] Nanjing 2",
  "time": "01:43.36",
  "siMin": 6.965492,
  "date": "2026-12-06",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 61.79,
      "hs": 7.64,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "01:43.36",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      61.79
    ],
    "hs": [
      7.64
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 1,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 2,
      "smokers": 3,
      "hunters": 1,
      "jockeys": 2,
      "chargers": 2,
      "spitters": 2,
      "totalSI": 12,
      "siMin": 6.965492,
      "tanks": 1,
      "tankMin": 0.580457,
      "commons": 100,
      "ciMin": 58.045772
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "01:43.36"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 57,
  "botsAlive": [],
  "recorded": "2026-12-06 15:10:03"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Louis",
    "Zoey"
  ],
  "server": "[CSS] Nanjing 2",
  "time": "03:05.93",
  "siMin": 7.099318,
  "date": "2026-12-06",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 53.95,
      "hs": 6.77,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "03:05.93",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      53.95
    ],
    "hs": [
      6.77
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 3,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 3,
      "smokers": 3,
      "hunters": 5,
      "jockeys": 4,
      "chargers": 2,
      "spitters": 5,
      "totalSI": 22,
      "siMin": 7.099318,
      "tanks": 1,
      "tankMin": 0.322696,
      "commons": 166,
      "ciMin": 53.567581
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "03:05.93"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 2,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "3:05.93",
          "steam": "U:1:1060918078",
          "name": "ccccc",
          "action": "switch"
        },
        {
          "time": "3:08.00",
          "steam": "U:1:1060918078",
          "name": "ccccc",
          "action": "switch"
        }
      ]
    }
  },
  "id": 58,
  "botsAlive": [],
  "recorded": "2026-12-06 15:32:51"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Louis",
    "Zoey"
  ],
  "server": "[CSS] Nanjing 2",
  "time": "05:51.73",
  "siMin": 9.552689,
  "date": "2026-12-06",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 55.84,
      "hs": 3.34,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "05:51.73",
      "deaths": 0,
      "kills": {
        "hunter": 8,
        "smoker": 13,
        "boomer": 7,
        "charger": 10,
        "jockey": 11,
        "spitter": 7,
        "si": 56,
        "common": 347,
        "tank": 4,
        "total": 407
      },
      "tankDmg": 16000
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      55.84
    ],
    "hs": [
      3.34
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 2,
        "p": 5,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 7,
      "smokers": 13,
      "hunters": 8,
      "jockeys": 11,
      "chargers": 10,
      "spitters": 7,
      "totalSI": 56,
      "siMin": 9.552689,
      "tanks": 4,
      "tankMin": 0.682335,
      "commons": 347,
      "ciMin": 59.192562
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "05:51.73"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 2,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "5:51.73",
          "steam": "U:1:1060918078",
          "name": "ccccc",
          "action": "switch"
        },
        {
          "time": "5:53.77",
          "steam": "U:1:1060918078",
          "name": "ccccc",
          "action": "switch"
        }
      ]
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261206-153650-c10m2_drainage/auto-20261206-153650-c10m2_drainage.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261206-153650-c10m2_drainage/auto-20261206-153650-c10m2_drainage.dem",
  "id": 59,
  "botsAlive": [],
  "recorded": "2026-12-06 15:36:50"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Louis",
    "Zoey"
  ],
  "server": "[CSS] Nanjing 2",
  "time": "02:28.66",
  "siMin": 6.457385,
  "date": "2026-12-06",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 53.3,
      "hs": 4.01,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "02:28.66",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      53.3
    ],
    "hs": [
      4.01
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 3,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 2,
      "smokers": 3,
      "hunters": 2,
      "jockeys": 3,
      "chargers": 4,
      "spitters": 2,
      "totalSI": 16,
      "siMin": 6.457385,
      "tanks": 1,
      "tankMin": 0.403586,
      "commons": 150,
      "ciMin": 60.537982
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "02:28.66"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 60,
  "botsAlive": [],
  "recorded": "2026-12-06 16:15:03"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Louis",
    "Zoey"
  ],
  "server": "[CSS] Nanjing 2",
  "time": "02:28.23",
  "siMin": 6.476273,
  "date": "2026-12-06",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 60.45,
      "hs": 3.41,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "02:28.23",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      60.45
    ],
    "hs": [
      3.41
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 3,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 3,
      "smokers": 3,
      "hunters": 3,
      "jockeys": 3,
      "chargers": 3,
      "spitters": 1,
      "totalSI": 16,
      "siMin": 6.476273,
      "tanks": 1,
      "tankMin": 0.404767,
      "commons": 149,
      "ciMin": 60.310291
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "02:28.23"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 61,
  "botsAlive": [],
  "recorded": "2026-12-06 16:18:31"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Louis",
    "Zoey"
  ],
  "server": "[CSS] Nanjing 2",
  "time": "01:58.50",
  "siMin": 5.56962,
  "date": "2026-12-06",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 49.72,
      "hs": 3.41,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "01:58.50",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      49.72
    ],
    "hs": [
      3.41
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 1,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 1,
      "smokers": 3,
      "hunters": 2,
      "jockeys": 2,
      "chargers": 1,
      "spitters": 2,
      "totalSI": 11,
      "siMin": 5.56962,
      "tanks": 1,
      "tankMin": 0.506329,
      "commons": 98,
      "ciMin": 49.62025
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "01:58.50"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 2,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "1:58.50",
          "steam": "U:1:337925014",
          "name": "Phoenix",
          "action": "switch"
        },
        {
          "time": "2:00.50",
          "steam": "U:1:337925014",
          "name": "Phoenix",
          "action": "switch"
        }
      ]
    }
  },
  "id": 62,
  "botsAlive": [],
  "recorded": "2026-12-06 16:45:18"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Louis",
    "Zoey"
  ],
  "server": "[CSS] Nanjing 2",
  "time": "06:03.96",
  "siMin": 9.066761,
  "date": "2026-12-06",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 51.21,
      "hs": 4.76,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "06:03.96",
      "deaths": 0,
      "kills": {
        "hunter": 10,
        "smoker": 9,
        "boomer": 9,
        "charger": 8,
        "jockey": 10,
        "spitter": 9,
        "si": 55,
        "common": 340,
        "tank": 4,
        "total": 399
      },
      "tankDmg": 16000
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      51.21
    ],
    "hs": [
      4.76
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 1
      }
    ],
    "throwables": [
      {
        "m": 1,
        "p": 5,
        "b": 1
      }
    ],
    "teamKills": {
      "boomers": 9,
      "smokers": 9,
      "hunters": 10,
      "jockeys": 10,
      "chargers": 8,
      "spitters": 9,
      "totalSI": 55,
      "siMin": 9.066761,
      "tanks": 4,
      "tankMin": 0.6594,
      "commons": 340,
      "ciMin": 56.049068
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "06:03.96"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 2,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "6:03.97",
          "steam": "U:1:337925014",
          "name": "Phoenix",
          "action": "switch"
        },
        {
          "time": "6:06.03",
          "steam": "U:1:337925014",
          "name": "Phoenix",
          "action": "switch"
        }
      ]
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261206-164811-c10m2_drainage/auto-20261206-164811-c10m2_drainage.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261206-164811-c10m2_drainage/auto-20261206-164811-c10m2_drainage.dem",
  "id": 63,
  "botsAlive": [],
  "recorded": "2026-12-06 16:48:11"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Louis",
    "Zoey"
  ],
  "server": "[CSS] Nanjing 2",
  "time": "03:35.23",
  "siMin": 6.969178,
  "date": "2026-12-06",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 55.38,
      "hs": 7.91,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "03:35.23",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      55.38
    ],
    "hs": [
      7.91
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 4,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 4,
      "smokers": 5,
      "hunters": 4,
      "jockeys": 5,
      "chargers": 4,
      "spitters": 3,
      "totalSI": 25,
      "siMin": 6.969178,
      "tanks": 2,
      "tankMin": 0.557534,
      "commons": 196,
      "ciMin": 54.638359
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "03:35.23"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 2,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "3:35.23",
          "steam": "U:1:337925014",
          "name": "Phoenix",
          "action": "switch"
        },
        {
          "time": "3:37.27",
          "steam": "U:1:337925014",
          "name": "Phoenix",
          "action": "switch"
        }
      ]
    }
  },
  "id": 64,
  "botsAlive": [],
  "recorded": "2026-12-06 16:55:15"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Zoey",
    "Bill"
  ],
  "server": "[CSS] Nanjing 2",
  "time": "04:23.53",
  "siMin": 7.513284,
  "date": "2026-12-06",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 56.68,
      "hs": 4.97,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "04:23.53",
      "deaths": 0,
      "kills": {
        "hunter": 5,
        "smoker": 4,
        "boomer": 6,
        "charger": 6,
        "jockey": 6,
        "spitter": 6,
        "si": 33,
        "common": 251,
        "tank": 3,
        "total": 287
      },
      "tankDmg": 12000
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      56.68
    ],
    "hs": [
      4.97
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 5,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 6,
      "smokers": 4,
      "hunters": 5,
      "jockeys": 6,
      "chargers": 6,
      "spitters": 6,
      "totalSI": 33,
      "siMin": 7.513284,
      "tanks": 3,
      "tankMin": 0.683025,
      "commons": 251,
      "ciMin": 57.146499
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "04:23.53"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261206-165949-c10m2_drainage/auto-20261206-165949-c10m2_drainage.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261206-165949-c10m2_drainage/auto-20261206-165949-c10m2_drainage.dem",
  "id": 65,
  "botsAlive": [],
  "recorded": "2026-12-06 16:59:49"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Louis",
    "Zoey"
  ],
  "server": "[CSS] Nanjing 2",
  "time": "01:42.60",
  "siMin": 5.263153,
  "date": "2026-12-06",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 54.55,
      "hs": 4.38,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "01:42.60",
      "deaths": 1
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      54.55
    ],
    "hs": [
      4.38
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 1,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 2,
      "smokers": 1,
      "hunters": 2,
      "jockeys": 2,
      "chargers": 1,
      "spitters": 1,
      "totalSI": 9,
      "siMin": 5.263153,
      "tanks": 1,
      "tankMin": 0.584794,
      "commons": 98,
      "ciMin": 57.309886
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "01:42.60"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 2,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "1:42.60",
          "steam": "U:1:337925014",
          "name": "Phoenix",
          "action": "switch"
        },
        {
          "time": "1:44.63",
          "steam": "U:1:337925014",
          "name": "Phoenix",
          "action": "switch"
        }
      ]
    }
  },
  "id": 66,
  "botsAlive": [],
  "recorded": "2026-12-06 16:39:52"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Louis",
    "Zoey"
  ],
  "server": "[CSS] Nanjing 2",
  "time": "02:10.70",
  "siMin": 6.426922,
  "date": "2026-12-06",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 54.62,
      "hs": 3.92,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "02:10.70",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      54.62
    ],
    "hs": [
      3.92
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 1,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 3,
      "smokers": 2,
      "hunters": 3,
      "jockeys": 2,
      "chargers": 2,
      "spitters": 2,
      "totalSI": 14,
      "siMin": 6.426922,
      "tanks": 1,
      "tankMin": 0.459065,
      "commons": 98,
      "ciMin": 44.988456
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "02:10.70"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 2,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "0:00.00",
          "steam": "U:1:337925014",
          "name": "Phoenix",
          "action": "switch"
        },
        {
          "time": "0:01.03",
          "steam": "U:1:337925014",
          "name": "Phoenix",
          "action": "switch"
        }
      ]
    }
  },
  "id": 67,
  "botsAlive": [],
  "recorded": "2026-12-06 16:42:27"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Louis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "05:35.93",
  "siMin": 7.6801,
  "date": "2026-12-06",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 56.97,
      "hs": 5.28,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "05:35.93",
      "deaths": 0,
      "kills": {
        "hunter": 6,
        "smoker": 6,
        "boomer": 7,
        "charger": 8,
        "jockey": 10,
        "spitter": 6,
        "si": 43,
        "common": 290,
        "tank": 4,
        "total": 337
      },
      "tankDmg": 15998
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      56.97
    ],
    "hs": [
      5.28
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 1,
        "pills": 4,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 1,
        "p": 5,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 7,
      "smokers": 6,
      "hunters": 6,
      "jockeys": 10,
      "chargers": 8,
      "spitters": 6,
      "totalSI": 43,
      "siMin": 7.6801,
      "tanks": 4,
      "tankMin": 0.714427,
      "commons": 290,
      "ciMin": 51.796028
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "05:35.93"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261206-162500-c10m2_drainage/auto-20261206-162500-c10m2_drainage.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261206-162500-c10m2_drainage/auto-20261206-162500-c10m2_drainage.dem",
  "id": 68,
  "recorded": "2026-12-06 16:25:00"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Louis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "07:24.46",
  "siMin": 9.584528,
  "date": "2026-12-06",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 52.14,
      "hs": 4.13,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "07:24.46",
      "deaths": 0,
      "kills": {
        "hunter": 13,
        "smoker": 16,
        "boomer": 10,
        "charger": 11,
        "jockey": 12,
        "spitter": 9,
        "si": 71,
        "common": 396,
        "tank": 5,
        "total": 472
      },
      "tankDmg": 22736
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      52.14
    ],
    "hs": [
      4.13
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 2,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 1
      }
    ],
    "throwables": [
      {
        "m": 2,
        "p": 5,
        "b": 2
      }
    ],
    "teamKills": {
      "boomers": 10,
      "smokers": 16,
      "hunters": 13,
      "jockeys": 12,
      "chargers": 11,
      "spitters": 9,
      "totalSI": 71,
      "siMin": 9.584528,
      "tanks": 5,
      "tankMin": 0.674966,
      "commons": 396,
      "ciMin": 53.45737
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "07:24.46"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 1,
      "teamSwitches": 4,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "2:16.77",
          "steam": "U:1:337925014",
          "name": "Phoenix",
          "action": "join"
        },
        {
          "time": "2:16.77",
          "steam": "U:1:337925014",
          "name": "Phoenix",
          "action": "switch"
        },
        {
          "time": "2:17.33",
          "steam": "U:1:337925014",
          "name": "Phoenix",
          "action": "switch"
        },
        {
          "time": "7:24.47",
          "steam": "U:1:337925014",
          "name": "Phoenix",
          "action": "switch"
        },
        {
          "time": "7:26.53",
          "steam": "U:1:337925014",
          "name": "Phoenix",
          "action": "switch"
        }
      ]
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261206-163132-c10m2_drainage/auto-20261206-163132-c10m2_drainage.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261206-163132-c10m2_drainage/auto-20261206-163132-c10m2_drainage.dem",
  "id": 69,
  "recorded": "2026-12-06 16:31:32"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Louis",
    "Francis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "05:52.70",
  "siMin": 7.825346,
  "date": "2026-12-06",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 59.26,
      "hs": 5.88,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "05:52.70",
      "deaths": 0,
      "kills": {
        "hunter": 8,
        "smoker": 10,
        "boomer": 7,
        "charger": 9,
        "jockey": 6,
        "spitter": 6,
        "si": 46,
        "common": 339,
        "tank": 4,
        "total": 389
      },
      "tankDmg": 16000
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      59.26
    ],
    "hs": [
      5.88
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 1,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 1,
        "p": 5,
        "b": 1
      }
    ],
    "teamKills": {
      "boomers": 7,
      "smokers": 10,
      "hunters": 8,
      "jockeys": 6,
      "chargers": 9,
      "spitters": 6,
      "totalSI": 46,
      "siMin": 7.825346,
      "tanks": 4,
      "tankMin": 0.680464,
      "commons": 339,
      "ciMin": 57.669406
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "05:52.70"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261206-192432-c10m2_drainage/auto-20261206-192432-c10m2_drainage.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261206-192432-c10m2_drainage/auto-20261206-192432-c10m2_drainage.dem",
  "id": 70,
  "recorded": "2026-12-06 19:24:32"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Louis",
    "Francis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "06:09.90",
  "siMin": 8.596917,
  "date": "2026-12-06",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 52.02,
      "hs": 4.21,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "06:09.90",
      "deaths": 0,
      "kills": {
        "hunter": 7,
        "smoker": 14,
        "boomer": 8,
        "charger": 9,
        "jockey": 9,
        "spitter": 6,
        "si": 53,
        "common": 340,
        "tank": 4,
        "total": 397
      },
      "tankDmg": 16000
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      52.02
    ],
    "hs": [
      4.21
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 1
      }
    ],
    "throwables": [
      {
        "m": 1,
        "p": 5,
        "b": 1
      }
    ],
    "teamKills": {
      "boomers": 8,
      "smokers": 14,
      "hunters": 7,
      "jockeys": 9,
      "chargers": 9,
      "spitters": 6,
      "totalSI": 53,
      "siMin": 8.596917,
      "tanks": 4,
      "tankMin": 0.648823,
      "commons": 340,
      "ciMin": 55.150035
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "06:09.90"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261206-193122-c10m2_drainage/auto-20261206-193122-c10m2_drainage.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261206-193122-c10m2_drainage/auto-20261206-193122-c10m2_drainage.dem",
  "id": 71,
  "recorded": "2026-12-06 19:31:22"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Louis",
    "Francis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "03:44.60",
  "siMin": 6.411395,
  "date": "2026-12-06",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 53.64,
      "hs": 4.81,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "03:44.60",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      53.64
    ],
    "hs": [
      4.81
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 3,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 2,
      "smokers": 6,
      "hunters": 5,
      "jockeys": 5,
      "chargers": 3,
      "spitters": 3,
      "totalSI": 24,
      "siMin": 6.411395,
      "tanks": 2,
      "tankMin": 0.534282,
      "commons": 193,
      "ciMin": 51.558303
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "03:44.60"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 72,
  "recorded": "2026-12-06 20:05:05"
},
{
  "map": "c5m1_waterfront",
  "category": "solo",
  "bots": [
    "Rochelle",
    "Ellis",
    "Coach"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "03:17.73",
  "siMin": 3.944706,
  "date": "2026-12-06",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 63.55,
      "hs": 9.35,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "03:17.73",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      63.55
    ],
    "hs": [
      9.35
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 3,
        "p": 1,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 1,
      "smokers": 3,
      "hunters": 1,
      "jockeys": 3,
      "chargers": 3,
      "spitters": 2,
      "totalSI": 13,
      "siMin": 3.944706,
      "tanks": 2,
      "tankMin": 0.606877,
      "commons": 122,
      "ciMin": 37.019554
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "03:17.73"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 73,
  "recorded": "2026-12-06 20:12:32"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Louis",
    "Francis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "00:19.16",
  "siMin": 3.130421,
  "date": "2026-12-06",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 0,
      "acc": 65,
      "hs": 5,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "00:19.16",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      0
    ],
    "acc": [
      65
    ],
    "hs": [
      5
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 0,
      "smokers": 0,
      "hunters": 0,
      "jockeys": 0,
      "chargers": 1,
      "spitters": 0,
      "totalSI": 1,
      "siMin": 3.130421,
      "tanks": 0,
      "tankMin": 0,
      "commons": 20,
      "ciMin": 62.608432
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "00:19.16"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 1,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "0:00.00",
          "steam": "U:1:1163919725",
          "name": "金毛",
          "action": "leave"
        }
      ]
    }
  },
  "id": 74,
  "recorded": "2026-12-06 20:04:06"
},
{
  "map": "c10m3_ranchhouse",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "server": "[CSS] Nanjing 1",
  "time": "37:59.56",
  "siMin": 13.634168,
  "date": "2026-12-06",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "远洋 钻石湾",
      "steam": "76561198873643294",
      "si": 17,
      "ci": 33,
      "tank": 32,
      "acc": 38.56,
      "hs": 2.64,
      "ffGiven": 16,
      "ffTaken": 14,
      "alive": "37:46.03",
      "deaths": 1,
      "kills": {
        "hunter": 9,
        "smoker": 18,
        "boomer": 13,
        "charger": 15,
        "jockey": 16,
        "spitter": 15,
        "si": 86,
        "common": 967,
        "tank": 32,
        "total": 1085
      },
      "tankDmg": 108089
    },
    {
      "name": "天蛙",
      "steam": "76561199082399836",
      "si": 58,
      "ci": 13,
      "tank": 18,
      "acc": 49.59,
      "hs": 4.31,
      "ffGiven": 3,
      "ffTaken": 12,
      "alive": "37:59.56",
      "deaths": 0,
      "kills": {
        "hunter": 58,
        "smoker": 79,
        "boomer": 33,
        "charger": 39,
        "jockey": 50,
        "spitter": 42,
        "si": 301,
        "common": 365,
        "tank": 9,
        "total": 675
      },
      "tankDmg": 62331
    },
    {
      "name": "Cxzstar",
      "steam": "76561198999242989",
      "si": 18,
      "ci": 37,
      "tank": 32,
      "acc": 40.27,
      "hs": 2.55,
      "ffGiven": 6,
      "ffTaken": 2,
      "alive": "37:59.56",
      "deaths": 0,
      "kills": {
        "hunter": 21,
        "smoker": 9,
        "boomer": 8,
        "charger": 23,
        "jockey": 18,
        "spitter": 14,
        "si": 93,
        "common": 1084,
        "tank": 21,
        "total": 1198
      },
      "tankDmg": 107016
    },
    {
      "name": "圆蛤镇突击手皮特",
      "steam": "76561199007992814",
      "si": 7,
      "ci": 16,
      "tank": 18,
      "acc": 29.54,
      "hs": 2.69,
      "ffGiven": 19,
      "ffTaken": 16,
      "alive": "36:15.87",
      "deaths": 1,
      "kills": {
        "hunter": 6,
        "smoker": 7,
        "boomer": 11,
        "charger": 5,
        "jockey": 4,
        "spitter": 4,
        "si": 37,
        "common": 465,
        "tank": 21,
        "total": 523
      },
      "tankDmg": 60321
    }
  ],
  "stats": {
    "si": [
      17,
      58,
      18,
      7
    ],
    "ci": [
      33,
      13,
      37,
      16
    ],
    "tank": [
      32,
      18,
      32,
      18
    ],
    "acc": [
      38.56,
      49.59,
      40.27,
      29.54
    ],
    "hs": [
      2.64,
      4.31,
      2.55,
      2.69
    ],
    "ffGiven": [
      16,
      3,
      6,
      19
    ],
    "ffTaken": [
      14,
      12,
      2,
      16
    ],
    "med": [
      {
        "kits": 2,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 2,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 2,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 1,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 1
      },
      {
        "m": 1,
        "p": 1,
        "b": 1
      },
      {
        "m": 1,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 65,
      "smokers": 113,
      "hunters": 94,
      "jockeys": 88,
      "chargers": 83,
      "spitters": 75,
      "totalSI": 518,
      "siMin": 13.634168,
      "tanks": 84,
      "tankMin": 2.210946,
      "commons": 2893,
      "ciMin": 76.146041
    },
    "timeAlive": {
      "full": "37:59.56",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 1,
      "reconnects": 0,
      "joins": 2,
      "teamSwitches": 4,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "1:01.77",
          "steam": "U:1:1122134108",
          "name": "天蛙",
          "action": "switch"
        },
        {
          "time": "1:45.97",
          "steam": "U:1:1122134108",
          "name": "天蛙",
          "action": "switch"
        },
        {
          "time": "19:43.60",
          "steam": "U:1:747968228",
          "name": "Celester",
          "action": "join"
        },
        {
          "time": "20:03.90",
          "steam": "U:1:747968228",
          "name": "Celester",
          "action": "leave"
        },
        {
          "time": "36:54.83",
          "steam": "U:1:1060918078",
          "name": "ccccc",
          "action": "join"
        },
        {
          "time": "37:59.57",
          "steam": "U:1:1060918078",
          "name": "ccccc",
          "action": "switch"
        },
        {
          "time": "38:01.63",
          "steam": "U:1:1060918078",
          "name": "ccccc",
          "action": "switch"
        }
      ]
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261206-200711-c10m3_ranchhouse/auto-20261206-200711-c10m3_ranchhouse.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261206-200711-c10m3_ranchhouse/auto-20261206-200711-c10m3_ranchhouse.dem",
  "id": 75,
  "recorded": "2026-12-06 20:07:11"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Louis",
    "Francis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "08:22.13",
  "siMin": 8.961764,
  "date": "2026-12-06",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 54.85,
      "hs": 4.43,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "08:22.13",
      "deaths": 0,
      "kills": {
        "hunter": 14,
        "smoker": 16,
        "boomer": 12,
        "charger": 10,
        "jockey": 14,
        "spitter": 9,
        "si": 75,
        "common": 449,
        "tank": 8,
        "total": 532
      },
      "tankDmg": 31098
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      54.85
    ],
    "hs": [
      4.43
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 1,
        "pills": 4,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 2,
        "p": 5,
        "b": 2
      }
    ],
    "teamKills": {
      "boomers": 12,
      "smokers": 16,
      "hunters": 14,
      "jockeys": 14,
      "chargers": 10,
      "spitters": 9,
      "totalSI": 75,
      "siMin": 8.961764,
      "tanks": 8,
      "tankMin": 0.955921,
      "commons": 449,
      "ciMin": 53.651096
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "08:22.13"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 1,
      "teamSwitches": 4,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "5:07.07",
          "steam": "U:1:1163919725",
          "name": "金毛",
          "action": "join"
        },
        {
          "time": "5:07.07",
          "steam": "U:1:1163919725",
          "name": "金毛",
          "action": "switch"
        },
        {
          "time": "5:07.63",
          "steam": "U:1:1163919725",
          "name": "金毛",
          "action": "switch"
        },
        {
          "time": "8:22.13",
          "steam": "U:1:1163919725",
          "name": "金毛",
          "action": "switch"
        },
        {
          "time": "8:24.13",
          "steam": "U:1:1163919725",
          "name": "金毛",
          "action": "switch"
        }
      ]
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261206-194724-c10m2_drainage/auto-20261206-194724-c10m2_drainage.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261206-194724-c10m2_drainage/auto-20261206-194724-c10m2_drainage.dem",
  "id": 76,
  "recorded": "2026-12-06 19:47:24"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Louis",
    "Francis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "06:00.79",
  "siMin": 8.980046,
  "date": "2026-12-06",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 51.88,
      "hs": 5.3,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "06:00.79",
      "deaths": 0,
      "kills": {
        "hunter": 10,
        "smoker": 10,
        "boomer": 9,
        "charger": 8,
        "jockey": 10,
        "spitter": 7,
        "si": 54,
        "common": 322,
        "tank": 4,
        "total": 380
      },
      "tankDmg": 16001
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      51.88
    ],
    "hs": [
      5.3
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 1,
        "pills": 3,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 1,
        "p": 5,
        "b": 1
      }
    ],
    "teamKills": {
      "boomers": 9,
      "smokers": 10,
      "hunters": 10,
      "jockeys": 10,
      "chargers": 8,
      "spitters": 7,
      "totalSI": 54,
      "siMin": 8.980046,
      "tanks": 4,
      "tankMin": 0.665188,
      "commons": 322,
      "ciMin": 53.547683
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "06:00.79"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 2,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "6:00.80",
          "steam": "U:1:1163919725",
          "name": "金毛",
          "action": "switch"
        },
        {
          "time": "6:02.87",
          "steam": "U:1:1163919725",
          "name": "金毛",
          "action": "switch"
        }
      ]
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261206-195706-c10m2_drainage/auto-20261206-195706-c10m2_drainage.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261206-195706-c10m2_drainage/auto-20261206-195706-c10m2_drainage.dem",
  "id": 77,
  "recorded": "2026-12-06 19:57:06"
},
{
  "map": "c1m4_atrium",
  "category": "full-team",
  "bots": [
    "Ellis",
    "Coach",
    "Rochelle"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "00:07.96",
  "siMin": 0,
  "date": "2026-12-06",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "金毛",
      "steam": "76561199124185453",
      "si": 0,
      "ci": 0,
      "tank": 0,
      "acc": 0,
      "hs": 0,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "00:07.96",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      0
    ],
    "ci": [
      0
    ],
    "tank": [
      0
    ],
    "acc": [
      0
    ],
    "hs": [
      0
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 0,
      "smokers": 0,
      "hunters": 0,
      "jockeys": 0,
      "chargers": 0,
      "spitters": 0,
      "totalSI": 0,
      "siMin": 0,
      "tanks": 0,
      "tankMin": 0,
      "commons": 0,
      "ciMin": 0
    },
    "timeAlive": {
      "full": "00:07.96",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 78,
  "recorded": "2026-12-06 21:40:16"
},
{
  "map": "c1m4_atrium",
  "category": "solo",
  "bots": [
    "Ellis",
    "Coach",
    "Rochelle"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "05:44.30",
  "siMin": 4.530931,
  "date": "2026-12-06",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "金毛",
      "steam": "76561199124185453",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 56.68,
      "hs": 6.5,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "05:44.30",
      "deaths": 0,
      "kills": {
        "hunter": 7,
        "smoker": 1,
        "boomer": 3,
        "charger": 5,
        "jockey": 7,
        "spitter": 3,
        "si": 26,
        "common": 119,
        "tank": 0,
        "total": 145
      },
      "tankDmg": 810
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      56.68
    ],
    "hs": [
      6.5
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 3,
      "smokers": 1,
      "hunters": 7,
      "jockeys": 7,
      "chargers": 5,
      "spitters": 3,
      "totalSI": 26,
      "siMin": 4.530931,
      "tanks": 0,
      "tankMin": 0,
      "commons": 119,
      "ciMin": 20.737726
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "05:44.30"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 2,
      "reconnects": 0,
      "joins": 1,
      "teamSwitches": 2,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "0:42.07",
          "steam": "U:1:333041428",
          "name": "調理農務系很有趣",
          "action": "join"
        },
        {
          "time": "0:42.07",
          "steam": "U:1:333041428",
          "name": "調理農務系很有趣",
          "action": "switch"
        },
        {
          "time": "0:45.73",
          "steam": "U:1:333041428",
          "name": "調理農務系很有趣",
          "action": "switch"
        },
        {
          "time": "1:59.70",
          "steam": "U:1:333041428",
          "name": "調理農務系很有趣",
          "action": "leave"
        },
        {
          "time": "5:47.50",
          "steam": "U:1:1163919725",
          "name": "金毛",
          "action": "leave"
        }
      ]
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261206-214039-c1m4_atrium/auto-20261206-214039-c1m4_atrium.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261206-214039-c1m4_atrium/auto-20261206-214039-c1m4_atrium.dem",
  "id": 79,
  "recorded": "2026-12-06 21:40:39"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Louis",
    "Francis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "07:47.13",
  "siMin": 9.50478,
  "date": "2026-12-06",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 55.7,
      "hs": 4.32,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "07:47.13",
      "deaths": 0,
      "kills": {
        "hunter": 16,
        "smoker": 15,
        "boomer": 9,
        "charger": 12,
        "jockey": 11,
        "spitter": 11,
        "si": 74,
        "common": 437,
        "tank": 5,
        "total": 516
      },
      "tankDmg": 25693
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      55.7
    ],
    "hs": [
      4.32
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 1,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 2,
        "p": 5,
        "b": 2
      }
    ],
    "teamKills": {
      "boomers": 9,
      "smokers": 15,
      "hunters": 16,
      "jockeys": 11,
      "chargers": 12,
      "spitters": 11,
      "totalSI": 74,
      "siMin": 9.50478,
      "tanks": 5,
      "tankMin": 0.642214,
      "commons": 437,
      "ciMin": 56.129581
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "07:47.13"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 1,
      "reconnects": 0,
      "joins": 1,
      "teamSwitches": 2,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "3:31.47",
          "steam": "U:1:727333852",
          "name": "肆贰捌",
          "action": "join"
        },
        {
          "time": "3:31.47",
          "steam": "U:1:727333852",
          "name": "肆贰捌",
          "action": "switch"
        },
        {
          "time": "3:31.97",
          "steam": "U:1:727333852",
          "name": "肆贰捌",
          "action": "switch"
        },
        {
          "time": "3:38.43",
          "steam": "U:1:727333852",
          "name": "肆贰捌",
          "action": "leave"
        }
      ]
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261206-193831-c10m2_drainage/auto-20261206-193831-c10m2_drainage.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261206-193831-c10m2_drainage/auto-20261206-193831-c10m2_drainage.dem",
  "id": 80,
  "recorded": "2026-12-06 19:38:31"
},
{
  "map": "c11m3_garage",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "server": "[CSS] Nanjing 1",
  "time": "19:37.36",
  "siMin": 13.147984,
  "date": "2026-12-06",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "远洋 钻石湾",
      "steam": "76561198873643294",
      "si": 17,
      "ci": 21,
      "tank": 33,
      "acc": 43.17,
      "hs": 2.94,
      "ffGiven": 7,
      "ffTaken": 1,
      "alive": "19:37.36",
      "deaths": 1
    },
    {
      "name": "天蛙",
      "steam": "76561199082399836",
      "si": 26,
      "ci": 10,
      "tank": 18,
      "acc": 37.1,
      "hs": 2.93,
      "ffGiven": 3,
      "ffTaken": 10,
      "alive": "18:01.87",
      "deaths": 1
    },
    {
      "name": "Cxzstar",
      "steam": "76561198999242989",
      "si": 21,
      "ci": 52,
      "tank": 37,
      "acc": 39.03,
      "hs": 4.99,
      "ffGiven": 1,
      "ffTaken": 4,
      "alive": "19:37.36",
      "deaths": 0
    },
    {
      "name": "圆蛤镇突击手皮特",
      "steam": "76561199007992814",
      "si": 36,
      "ci": 18,
      "tank": 12,
      "acc": 24.57,
      "hs": 1.34,
      "ffGiven": 11,
      "ffTaken": 7,
      "alive": "19:37.36",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      17,
      26,
      21,
      36
    ],
    "ci": [
      21,
      10,
      52,
      18
    ],
    "tank": [
      33,
      18,
      37,
      12
    ],
    "acc": [
      43.17,
      37.1,
      39.03,
      24.57
    ],
    "hs": [
      2.94,
      2.93,
      4.99,
      1.34
    ],
    "ffGiven": [
      7,
      3,
      1,
      11
    ],
    "ffTaken": [
      1,
      10,
      4,
      7
    ],
    "med": [
      {
        "kits": 1,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 2
      },
      {
        "kits": 2,
        "pills": 3,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 2,
        "p": 3,
        "b": 0
      },
      {
        "m": 1,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 1,
        "b": 0
      },
      {
        "m": 1,
        "p": 0,
        "b": 1
      }
    ],
    "teamKills": {
      "boomers": 35,
      "smokers": 57,
      "hunters": 46,
      "jockeys": 35,
      "chargers": 50,
      "spitters": 35,
      "totalSI": 258,
      "siMin": 13.147984,
      "tanks": 26,
      "tankMin": 1.32499,
      "commons": 1197,
      "ciMin": 61.00053
    },
    "timeAlive": {
      "full": "19:37.36",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 2,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "19:37.37",
          "steam": "U:1:1180380694",
          "name": "Daisy",
          "action": "switch"
        },
        {
          "time": "19:39.47",
          "steam": "U:1:1180380694",
          "name": "Daisy",
          "action": "switch"
        }
      ]
    }
  },
  "id": 81,
  "recorded": "2026-12-06 19:42:43"
},
{
  "map": "c12m3_bridge",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "server": "[CSS] Nanjing 1",
  "time": "57:05.96",
  "siMin": 12.259313,
  "date": "2026-12-06",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "与小猫为伴",
      "steam": "76561199213385289",
      "si": 26,
      "ci": 23,
      "tank": 35,
      "acc": 46.1,
      "hs": 2.79,
      "ffGiven": 6,
      "ffTaken": 5,
      "alive": "57:05.96",
      "deaths": 0,
      "kills": {
        "hunter": 26,
        "smoker": 57,
        "boomer": 30,
        "charger": 18,
        "jockey": 22,
        "spitter": 28,
        "si": 181,
        "common": 1066,
        "tank": 42,
        "total": 1289
      },
      "tankDmg": 188903
    },
    {
      "name": "Vanilla",
      "steam": "76561199208744812",
      "si": 24,
      "ci": 30,
      "tank": 21,
      "acc": 44.65,
      "hs": 3.16,
      "ffGiven": 4,
      "ffTaken": 7,
      "alive": "57:05.96",
      "deaths": 0,
      "kills": {
        "hunter": 34,
        "smoker": 34,
        "boomer": 21,
        "charger": 11,
        "jockey": 43,
        "spitter": 25,
        "si": 168,
        "common": 1404,
        "tank": 36,
        "total": 1608
      },
      "tankDmg": 116447
    },
    {
      "name": "闪光橘子皮",
      "steam": "76561199241176826",
      "si": 17,
      "ci": 12,
      "tank": 23,
      "acc": 35.12,
      "hs": 2.22,
      "ffGiven": 10,
      "ffTaken": 4,
      "alive": "56:55.97",
      "deaths": 1,
      "kills": {
        "hunter": 16,
        "smoker": 22,
        "boomer": 12,
        "charger": 27,
        "jockey": 28,
        "spitter": 12,
        "si": 117,
        "common": 551,
        "tank": 29,
        "total": 697
      },
      "tankDmg": 124287
    },
    {
      "name": "海源Ockun",
      "steam": "76561198304848542",
      "si": 33,
      "ci": 35,
      "tank": 21,
      "acc": 60.4,
      "hs": 4.09,
      "ffGiven": 2,
      "ffTaken": 6,
      "alive": "57:05.96",
      "deaths": 0,
      "kills": {
        "hunter": 39,
        "smoker": 23,
        "boomer": 27,
        "charger": 63,
        "jockey": 50,
        "spitter": 32,
        "si": 234,
        "common": 1658,
        "tank": 29,
        "total": 1921
      },
      "tankDmg": 116111
    }
  ],
  "stats": {
    "si": [
      26,
      24,
      17,
      33
    ],
    "ci": [
      23,
      30,
      12,
      35
    ],
    "tank": [
      35,
      21,
      23,
      21
    ],
    "acc": [
      46.1,
      44.65,
      35.12,
      60.4
    ],
    "hs": [
      2.79,
      3.16,
      2.22,
      4.09
    ],
    "ffGiven": [
      6,
      4,
      10,
      2
    ],
    "ffTaken": [
      5,
      7,
      4,
      6
    ],
    "med": [
      {
        "kits": 4,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 2
      },
      {
        "kits": 2,
        "pills": 2,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 2,
        "p": 0,
        "b": 0
      },
      {
        "m": 1,
        "p": 0,
        "b": 0
      },
      {
        "m": 1,
        "p": 0,
        "b": 1
      },
      {
        "m": 1,
        "p": 1,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 90,
      "smokers": 136,
      "hunters": 115,
      "jockeys": 143,
      "chargers": 119,
      "spitters": 97,
      "totalSI": 700,
      "siMin": 12.259313,
      "tanks": 136,
      "tankMin": 2.381809,
      "commons": 4679,
      "ciMin": 81.944755
    },
    "timeAlive": {
      "full": "57:05.96",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 4,
      "reconnects": 1,
      "joins": 6,
      "teamSwitches": 4,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "2:13.70",
          "steam": "U:1:383159959",
          "name": "墨魉",
          "action": "join"
        },
        {
          "time": "3:24.27",
          "steam": "U:1:383159959",
          "name": "墨魉",
          "action": "leave"
        },
        {
          "time": "6:52.13",
          "steam": "U:1:1842269606",
          "name": "小龙虾",
          "action": "join"
        },
        {
          "time": "10:32.70",
          "steam": "U:1:1842269606",
          "name": "小龙虾",
          "action": "leave"
        },
        {
          "time": "16:57.83",
          "steam": "U:1:451105207",
          "name": "No_Name_NoNa",
          "action": "join"
        },
        {
          "time": "19:03.83",
          "steam": "U:1:337925014",
          "name": "Phoenix",
          "action": "join"
        },
        {
          "time": "22:48.13",
          "steam": "U:1:451105207",
          "name": "No_Name_NoNa",
          "action": "leave"
        },
        {
          "time": "42:26.43",
          "steam": "U:1:1842269606",
          "name": "小龙虾",
          "action": "join"
        },
        {
          "time": "49:22.67",
          "steam": "U:1:1842269606",
          "name": "小龙虾",
          "action": "leave"
        },
        {
          "time": "54:21.40",
          "steam": "U:1:1797391676",
          "name": "符炫",
          "action": "join"
        },
        {
          "time": "57:05.97",
          "steam": "U:1:1797391676",
          "name": "符炫",
          "action": "switch"
        },
        {
          "time": "57:05.97",
          "steam": "U:1:337925014",
          "name": "Phoenix",
          "action": "switch"
        },
        {
          "time": "57:08.00",
          "steam": "U:1:337925014",
          "name": "Phoenix",
          "action": "switch"
        },
        {
          "time": "57:08.00",
          "steam": "U:1:1797391676",
          "name": "符炫",
          "action": "switch"
        }
      ]
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261206-222020-c12m3_bridge/auto-20261206-222020-c12m3_bridge.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261206-222020-c12m3_bridge/auto-20261206-222020-c12m3_bridge.dem",
  "id": 82,
  "recorded": "2026-12-06 22:20:20"
},
{
  "map": "c8m2_subway",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "server": "[CSS] Nanjing 1",
  "time": "53:40.66",
  "siMin": 17.642309,
  "date": "2026-12-06",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Vanilla",
      "steam": "76561199208744812",
      "si": 8,
      "ci": 21,
      "tank": 22,
      "acc": 42.08,
      "hs": 2.33,
      "ffGiven": 23,
      "ffTaken": 62,
      "alive": "53:40.66",
      "deaths": 0,
      "kills": {
        "hunter": 8,
        "smoker": 18,
        "boomer": 13,
        "charger": 15,
        "jockey": 16,
        "spitter": 8,
        "si": 78,
        "common": 994,
        "tank": 34,
        "total": 1106
      },
      "tankDmg": 116842
    },
    {
      "name": "ヰ世界情緒",
      "steam": "76561199076925118",
      "si": 5,
      "ci": 36,
      "tank": 25,
      "acc": 49.94,
      "hs": 2.82,
      "ffGiven": 4,
      "ffTaken": 3,
      "alive": "49:38.17",
      "deaths": 1,
      "kills": {
        "hunter": 20,
        "smoker": 5,
        "boomer": 4,
        "charger": 14,
        "jockey": 4,
        "spitter": 3,
        "si": 50,
        "common": 1689,
        "tank": 26,
        "total": 1765
      },
      "tankDmg": 134925
    },
    {
      "name": "海源Ockun",
      "steam": "76561198304848542",
      "si": 26,
      "ci": 26,
      "tank": 38,
      "acc": 65.83,
      "hs": 5.32,
      "ffGiven": 63,
      "ffTaken": 21,
      "alive": "53:40.66",
      "deaths": 0,
      "kills": {
        "hunter": 57,
        "smoker": 38,
        "boomer": 28,
        "charger": 54,
        "jockey": 32,
        "spitter": 33,
        "si": 242,
        "common": 1207,
        "tank": 56,
        "total": 1505
      },
      "tankDmg": 206520
    },
    {
      "name": "Phoenix",
      "steam": "76561198298190742",
      "si": 61,
      "ci": 17,
      "tank": 15,
      "acc": 43.81,
      "hs": 3.09,
      "ffGiven": 13,
      "ffTaken": 17,
      "alive": "53:40.66",
      "deaths": 0,
      "kills": {
        "hunter": 122,
        "smoker": 115,
        "boomer": 74,
        "charger": 91,
        "jockey": 95,
        "spitter": 80,
        "si": 577,
        "common": 789,
        "tank": 17,
        "total": 1383
      },
      "tankDmg": 79785
    }
  ],
  "stats": {
    "si": [
      8,
      5,
      26,
      61
    ],
    "ci": [
      21,
      36,
      26,
      17
    ],
    "tank": [
      22,
      25,
      38,
      15
    ],
    "acc": [
      42.08,
      49.94,
      65.83,
      43.81
    ],
    "hs": [
      2.33,
      2.82,
      5.32,
      3.09
    ],
    "ffGiven": [
      23,
      4,
      63,
      13
    ],
    "ffTaken": [
      62,
      3,
      21,
      17
    ],
    "med": [
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 2,
        "pills": 3,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 1
      },
      {
        "kits": 2,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 1,
        "p": 0,
        "b": 0
      },
      {
        "m": 1,
        "p": 0,
        "b": 0
      },
      {
        "m": 1,
        "p": 1,
        "b": 0
      },
      {
        "m": 3,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 119,
      "smokers": 176,
      "hunters": 207,
      "jockeys": 147,
      "chargers": 174,
      "spitters": 124,
      "totalSI": 947,
      "siMin": 17.642309,
      "tanks": 133,
      "tankMin": 2.477747,
      "commons": 4679,
      "ciMin": 87.168281
    },
    "timeAlive": {
      "full": "53:40.66",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 5,
      "reconnects": 0,
      "joins": 4,
      "teamSwitches": 6,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "1:31.30",
          "steam": "U:1:1797391676",
          "name": "符炫",
          "action": "leave"
        },
        {
          "time": "6:16.23",
          "steam": "U:1:1280911098",
          "name": "闪光橘子皮",
          "action": "leave"
        },
        {
          "time": "15:55.23",
          "steam": "U:1:1163919725",
          "name": "金毛",
          "action": "join"
        },
        {
          "time": "16:35.80",
          "steam": "U:1:1163919725",
          "name": "金毛",
          "action": "leave"
        },
        {
          "time": "26:33.80",
          "steam": "U:1:303404394",
          "name": "Myr",
          "action": "join"
        },
        {
          "time": "27:45.37",
          "steam": "U:1:303404394",
          "name": "Myr",
          "action": "leave"
        },
        {
          "time": "27:46.17",
          "steam": "U:1:810043509",
          "name": "幸福人生",
          "action": "join"
        },
        {
          "time": "32:56.03",
          "steam": "U:1:810043509",
          "name": "幸福人生",
          "action": "leave"
        },
        {
          "time": "37:51.13",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "join"
        },
        {
          "time": "53:40.67",
          "steam": "U:1:1253119561",
          "name": "与小猫为伴",
          "action": "switch"
        },
        {
          "time": "53:40.67",
          "steam": "U:1:844519371",
          "name": "Eternity",
          "action": "switch"
        },
        {
          "time": "53:40.67",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "switch"
        },
        {
          "time": "53:42.77",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "switch"
        },
        {
          "time": "53:42.77",
          "steam": "U:1:844519371",
          "name": "Eternity",
          "action": "switch"
        },
        {
          "time": "53:42.77",
          "steam": "U:1:1253119561",
          "name": "与小猫为伴",
          "action": "switch"
        }
      ]
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261206-232419-c8m2_subway/auto-20261206-232419-c8m2_subway.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261206-232419-c8m2_subway/auto-20261206-232419-c8m2_subway.dem",
  "id": 83,
  "recorded": "2026-12-06 23:24:19"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Louis",
    "Francis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "03:35.46",
  "siMin": 7.240102,
  "date": "2026-12-06",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 61.93,
      "hs": 7.85,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "03:35.46",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      61.93
    ],
    "hs": [
      7.85
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 3,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 4,
      "smokers": 5,
      "hunters": 5,
      "jockeys": 3,
      "chargers": 6,
      "spitters": 3,
      "totalSI": 26,
      "siMin": 7.240102,
      "tanks": 2,
      "tankMin": 0.55693,
      "commons": 186,
      "ciMin": 51.794582
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "03:35.46"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 84,
  "recorded": "2026-12-06 19:13:44"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Louis",
    "Francis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "04:38.43",
  "siMin": 8.835148,
  "date": "2026-12-06",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 57.08,
      "hs": 5.37,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "04:38.43",
      "deaths": 0,
      "kills": {
        "hunter": 9,
        "smoker": 6,
        "boomer": 5,
        "charger": 7,
        "jockey": 7,
        "spitter": 7,
        "si": 41,
        "common": 276,
        "tank": 3,
        "total": 320
      },
      "tankDmg": 12380
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      57.08
    ],
    "hs": [
      5.37
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 1,
        "p": 4,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 5,
      "smokers": 6,
      "hunters": 9,
      "jockeys": 7,
      "chargers": 7,
      "spitters": 7,
      "totalSI": 41,
      "siMin": 8.835148,
      "tanks": 3,
      "tankMin": 0.646474,
      "commons": 276,
      "ciMin": 59.475631
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "04:38.43"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 1,
      "teamSwitches": 4,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "3:57.17",
          "steam": "U:1:727333852",
          "name": "肆贰捌",
          "action": "join"
        },
        {
          "time": "3:57.17",
          "steam": "U:1:727333852",
          "name": "肆贰捌",
          "action": "switch"
        },
        {
          "time": "3:57.73",
          "steam": "U:1:727333852",
          "name": "肆贰捌",
          "action": "switch"
        },
        {
          "time": "4:38.43",
          "steam": "U:1:727333852",
          "name": "肆贰捌",
          "action": "switch"
        },
        {
          "time": "4:40.53",
          "steam": "U:1:727333852",
          "name": "肆贰捌",
          "action": "switch"
        }
      ]
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261206-191809-c10m2_drainage/auto-20261206-191809-c10m2_drainage.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261206-191809-c10m2_drainage/auto-20261206-191809-c10m2_drainage.dem",
  "id": 85,
  "recorded": "2026-12-06 19:18:09"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Louis",
    "Francis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "01:54.06",
  "siMin": 6.312098,
  "date": "2026-12-06",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 49.73,
      "hs": 4.84,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "01:54.06",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      49.73
    ],
    "hs": [
      4.84
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 1,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 3,
      "smokers": 2,
      "hunters": 1,
      "jockeys": 3,
      "chargers": 1,
      "spitters": 2,
      "totalSI": 12,
      "siMin": 6.312098,
      "tanks": 1,
      "tankMin": 0.526008,
      "commons": 99,
      "ciMin": 52.074817
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "01:54.06"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 86,
  "recorded": "2026-12-06 19:10:01"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Louis",
    "Francis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "00:25.76",
  "siMin": 2.328595,
  "date": "2026-12-06",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 0,
      "acc": 37.18,
      "hs": 5.13,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "00:25.76",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      0
    ],
    "acc": [
      37.18
    ],
    "hs": [
      5.13
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 0,
      "smokers": 0,
      "hunters": 0,
      "jockeys": 0,
      "chargers": 1,
      "spitters": 0,
      "totalSI": 1,
      "siMin": 2.328595,
      "tanks": 0,
      "tankMin": 0,
      "commons": 32,
      "ciMin": 74.515068
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "00:25.76"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 87,
  "recorded": "2026-12-06 19:12:36"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Louis",
    "Francis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "10:54.06",
  "siMin": 11.283253,
  "date": "2026-12-06",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 56.61,
      "hs": 4.17,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "10:54.06",
      "deaths": 0,
      "kills": {
        "hunter": 17,
        "smoker": 38,
        "boomer": 18,
        "charger": 14,
        "jockey": 19,
        "spitter": 17,
        "si": 123,
        "common": 641,
        "tank": 10,
        "total": 774
      },
      "tankDmg": 38486
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      56.61
    ],
    "hs": [
      4.17
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 1,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 1
      }
    ],
    "throwables": [
      {
        "m": 5,
        "p": 6,
        "b": 2
      }
    ],
    "teamKills": {
      "boomers": 18,
      "smokers": 38,
      "hunters": 17,
      "jockeys": 19,
      "chargers": 14,
      "spitters": 17,
      "totalSI": 123,
      "siMin": 11.283253,
      "tanks": 10,
      "tankMin": 0.917337,
      "commons": 641,
      "ciMin": 58.801349
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "10:54.06"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 1,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "4:46.87",
          "steam": "U:1:913377566",
          "name": "远洋 钻石湾",
          "action": "leave"
        }
      ]
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261206-185747-c10m2_drainage/auto-20261206-185747-c10m2_drainage.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261206-185747-c10m2_drainage/auto-20261206-185747-c10m2_drainage.dem",
  "id": 88,
  "recorded": "2026-12-06 18:57:47"
},
{
  "map": "c1m4_atrium",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "server": "[CSS] Nanjing 1",
  "time": "32:03.79",
  "siMin": 8.545587,
  "date": "2026-12-06",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "远洋 钻石湾",
      "steam": "76561198873643294",
      "si": 22,
      "ci": 29,
      "tank": 23,
      "acc": 56.59,
      "hs": 8.43,
      "ffGiven": 13,
      "ffTaken": 9,
      "alive": "31:17.13",
      "deaths": 1,
      "kills": {
        "hunter": 9,
        "smoker": 7,
        "boomer": 8,
        "charger": 14,
        "jockey": 12,
        "spitter": 10,
        "si": 60,
        "common": 278,
        "tank": 1,
        "total": 339
      },
      "tankDmg": 8874
    },
    {
      "name": "天蛙",
      "steam": "76561199082399836",
      "si": 44,
      "ci": 30,
      "tank": 56,
      "acc": 47.86,
      "hs": 3.03,
      "ffGiven": 18,
      "ffTaken": 11,
      "alive": "22:46.83",
      "deaths": 2,
      "aliveFinal": "29:45.47",
      "kills": {
        "hunter": 17,
        "smoker": 19,
        "boomer": 16,
        "charger": 22,
        "jockey": 27,
        "spitter": 19,
        "si": 120,
        "common": 287,
        "tank": 6,
        "total": 413
      },
      "tankDmg": 21903
    },
    {
      "name": "Cxzstar",
      "steam": "76561198999242989",
      "si": 34,
      "ci": 39,
      "tank": 17,
      "acc": 43.33,
      "hs": 4.78,
      "ffGiven": 3,
      "ffTaken": 14,
      "alive": "18:34.47",
      "deaths": 1,
      "kills": {
        "hunter": 10,
        "smoker": 29,
        "boomer": 14,
        "charger": 11,
        "jockey": 18,
        "spitter": 11,
        "si": 93,
        "common": 374,
        "tank": 1,
        "total": 468
      },
      "tankDmg": 6626
    }
  ],
  "stats": {
    "si": [
      22,
      44,
      34
    ],
    "ci": [
      29,
      30,
      39
    ],
    "tank": [
      23,
      56,
      17
    ],
    "acc": [
      56.59,
      47.86,
      43.33
    ],
    "hs": [
      8.43,
      3.03,
      4.78
    ],
    "ffGiven": [
      13,
      18,
      3
    ],
    "ffTaken": [
      9,
      11,
      14
    ],
    "med": [
      {
        "kits": 2,
        "pills": 2,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 1
      },
      {
        "kits": 3,
        "pills": 3,
        "defibs": 1,
        "defibUsed": 1,
        "adr": 1
      },
      {
        "kits": 3,
        "pills": 4,
        "defibs": 1,
        "defibUsed": 1,
        "adr": 2
      }
    ],
    "throwables": [
      {
        "m": 1,
        "p": 4,
        "b": 0
      },
      {
        "m": 6,
        "p": 2,
        "b": 1
      },
      {
        "m": 0,
        "p": 1,
        "b": 1
      }
    ],
    "teamKills": {
      "boomers": 38,
      "smokers": 55,
      "hunters": 36,
      "jockeys": 57,
      "chargers": 47,
      "spitters": 41,
      "totalSI": 274,
      "siMin": 8.545587,
      "tanks": 8,
      "tankMin": 0.249506,
      "commons": 969,
      "ciMin": 30.221437
    },
    "timeAlive": {
      "full": "32:03.79",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 1,
      "reconnects": 1,
      "joins": 3,
      "teamSwitches": 4,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "15:55.40",
          "steam": "U:1:1047727086",
          "name": "圆蛤镇突击手皮特",
          "action": "join"
        },
        {
          "time": "15:55.40",
          "steam": "U:1:1047727086",
          "name": "圆蛤镇突击手皮特",
          "action": "switch"
        },
        {
          "time": "16:03.47",
          "steam": "U:1:1047727086",
          "name": "圆蛤镇突击手皮特",
          "action": "leave"
        },
        {
          "time": "16:21.60",
          "steam": "U:1:1047727086",
          "name": "圆蛤镇突击手皮特",
          "action": "join"
        },
        {
          "time": "16:21.60",
          "steam": "U:1:1047727086",
          "name": "圆蛤镇突击手皮特",
          "action": "switch"
        },
        {
          "time": "25:32.27",
          "steam": "U:1:1180380694",
          "name": "Daisy",
          "action": "join"
        },
        {
          "time": "32:03.80",
          "steam": "U:1:1180380694",
          "name": "Daisy",
          "action": "switch"
        },
        {
          "time": "32:05.87",
          "steam": "U:1:1180380694",
          "name": "Daisy",
          "action": "switch"
        }
      ]
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261206-190659-c1m4_atrium/auto-20261206-190659-c1m4_atrium.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261206-190659-c1m4_atrium/auto-20261206-190659-c1m4_atrium.dem",
  "id": 89,
  "recorded": "2026-12-06 19:06:59"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Louis",
    "Francis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "06:36.90",
  "siMin": 8.465606,
  "date": "2026-12-06",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 51.87,
      "hs": 3.66,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "06:36.90",
      "deaths": 0,
      "kills": {
        "hunter": 11,
        "smoker": 12,
        "boomer": 9,
        "charger": 8,
        "jockey": 9,
        "spitter": 7,
        "si": 56,
        "common": 335,
        "tank": 4,
        "total": 395
      },
      "tankDmg": 16000
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      51.87
    ],
    "hs": [
      3.66
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 1
      }
    ],
    "throwables": [
      {
        "m": 1,
        "p": 5,
        "b": 2
      }
    ],
    "teamKills": {
      "boomers": 9,
      "smokers": 12,
      "hunters": 11,
      "jockeys": 9,
      "chargers": 8,
      "spitters": 7,
      "totalSI": 56,
      "siMin": 8.465606,
      "tanks": 4,
      "tankMin": 0.604686,
      "commons": 335,
      "ciMin": 50.642471
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "06:36.90"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 1,
      "reconnects": 0,
      "joins": 1,
      "teamSwitches": 4,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "1:33.40",
          "steam": "U:1:913377566",
          "name": "远洋 钻石湾",
          "action": "leave"
        },
        {
          "time": "1:58.57",
          "steam": "U:1:913377566",
          "name": "远洋 钻石湾",
          "action": "join"
        },
        {
          "time": "1:58.57",
          "steam": "U:1:913377566",
          "name": "远洋 钻石湾",
          "action": "switch"
        },
        {
          "time": "1:59.10",
          "steam": "U:1:913377566",
          "name": "远洋 钻石湾",
          "action": "switch"
        },
        {
          "time": "6:36.90",
          "steam": "U:1:913377566",
          "name": "远洋 钻石湾",
          "action": "switch"
        },
        {
          "time": "6:39.00",
          "steam": "U:1:913377566",
          "name": "远洋 钻石湾",
          "action": "switch"
        }
      ]
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261206-184634-c10m2_drainage/auto-20261206-184634-c10m2_drainage.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261206-184634-c10m2_drainage/auto-20261206-184634-c10m2_drainage.dem",
  "id": 90,
  "recorded": "2026-12-06 18:46:34"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Louis",
    "Francis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "02:43.00",
  "siMin": 6.625766,
  "date": "2026-12-06",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 55.42,
      "hs": 4.73,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "02:43.00",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      55.42
    ],
    "hs": [
      4.73
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 2,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 3,
      "smokers": 3,
      "hunters": 2,
      "jockeys": 4,
      "chargers": 3,
      "spitters": 3,
      "totalSI": 18,
      "siMin": 6.625766,
      "tanks": 1,
      "tankMin": 0.368098,
      "commons": 145,
      "ciMin": 53.374233
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "02:43.00"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 2,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "2:43.00",
          "steam": "U:1:913377566",
          "name": "远洋 钻石湾",
          "action": "switch"
        },
        {
          "time": "2:45.07",
          "steam": "U:1:913377566",
          "name": "远洋 钻石湾",
          "action": "switch"
        }
      ]
    }
  },
  "id": 91,
  "recorded": "2026-12-06 18:54:06"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Louis",
    "Francis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "02:33.66",
  "siMin": 5.856832,
  "date": "2026-12-06",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 54.59,
      "hs": 5.21,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "02:33.66",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      54.59
    ],
    "hs": [
      5.21
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 2,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 3,
      "smokers": 3,
      "hunters": 1,
      "jockeys": 4,
      "chargers": 2,
      "spitters": 2,
      "totalSI": 15,
      "siMin": 5.856832,
      "tanks": 1,
      "tankMin": 0.390455,
      "commons": 142,
      "ciMin": 55.444679
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "02:33.66"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 1,
      "teamSwitches": 4,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "2:07.30",
          "steam": "U:1:913377566",
          "name": "远洋 钻石湾",
          "action": "join"
        },
        {
          "time": "2:07.30",
          "steam": "U:1:913377566",
          "name": "远洋 钻石湾",
          "action": "switch"
        },
        {
          "time": "2:07.87",
          "steam": "U:1:913377566",
          "name": "远洋 钻石湾",
          "action": "switch"
        },
        {
          "time": "2:33.67",
          "steam": "U:1:913377566",
          "name": "远洋 钻石湾",
          "action": "switch"
        },
        {
          "time": "2:35.77",
          "steam": "U:1:913377566",
          "name": "远洋 钻石湾",
          "action": "switch"
        }
      ]
    }
  },
  "id": 92,
  "recorded": "2026-12-06 18:42:07"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Louis",
    "Francis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "00:18.16",
  "siMin": 0,
  "date": "2026-12-06",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 0,
      "ci": 100,
      "tank": 0,
      "acc": 35.9,
      "hs": 7.69,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "00:18.16",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      0
    ],
    "ci": [
      100
    ],
    "tank": [
      0
    ],
    "acc": [
      35.9
    ],
    "hs": [
      7.69
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 0,
      "smokers": 0,
      "hunters": 0,
      "jockeys": 0,
      "chargers": 0,
      "spitters": 0,
      "totalSI": 0,
      "siMin": 0,
      "tanks": 0,
      "tankMin": 0,
      "commons": 12,
      "ciMin": 39.63298
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "00:18.16"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 2,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "0:00.00",
          "steam": "U:1:913377566",
          "name": "远洋 钻石湾",
          "action": "switch"
        },
        {
          "time": "0:01.03",
          "steam": "U:1:913377566",
          "name": "远洋 钻石湾",
          "action": "switch"
        }
      ]
    }
  },
  "id": 93,
  "recorded": "2026-12-06 18:45:36"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Louis",
    "Francis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "03:03.56",
  "siMin": 7.190847,
  "date": "2026-12-06",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 55.77,
      "hs": 4.65,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "03:03.56",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      55.77
    ],
    "hs": [
      4.65
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 2,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 3,
      "smokers": 3,
      "hunters": 6,
      "jockeys": 1,
      "chargers": 6,
      "spitters": 3,
      "totalSI": 22,
      "siMin": 7.190847,
      "tanks": 2,
      "tankMin": 0.653713,
      "commons": 150,
      "ciMin": 49.028507
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "03:03.56"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 94,
  "recorded": "2026-12-06 18:36:53"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Louis",
    "Francis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "00:39.73",
  "siMin": 6.040267,
  "date": "2026-12-06",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 0,
      "acc": 49.18,
      "hs": 5.74,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "00:39.73",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      0
    ],
    "acc": [
      49.18
    ],
    "hs": [
      5.74
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 0,
      "smokers": 1,
      "hunters": 1,
      "jockeys": 1,
      "chargers": 1,
      "spitters": 0,
      "totalSI": 4,
      "siMin": 6.040267,
      "tanks": 0,
      "tankMin": 0,
      "commons": 48,
      "ciMin": 72.483215
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "00:39.73"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 95,
  "recorded": "2026-12-06 18:40:45"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Louis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "01:20.26",
  "siMin": 5.232562,
  "date": "2026-12-06",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 62.6,
      "hs": 7.63,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "01:20.26",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      62.6
    ],
    "hs": [
      7.63
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 1,
      "smokers": 0,
      "hunters": 1,
      "jockeys": 2,
      "chargers": 2,
      "spitters": 1,
      "totalSI": 7,
      "siMin": 5.232562,
      "tanks": 1,
      "tankMin": 0.747508,
      "commons": 64,
      "ciMin": 47.840572
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "01:20.26"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 96,
  "recorded": "2026-12-06 16:22:54"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Louis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "04:51.10",
  "siMin": 9.069045,
  "date": "2026-12-06",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 55.61,
      "hs": 4.57,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "04:51.10",
      "deaths": 0,
      "kills": {
        "hunter": 6,
        "smoker": 9,
        "boomer": 6,
        "charger": 6,
        "jockey": 9,
        "spitter": 8,
        "si": 44,
        "common": 294,
        "tank": 3,
        "total": 341
      },
      "tankDmg": 13435
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      55.61
    ],
    "hs": [
      4.57
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 1,
        "p": 4,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 6,
      "smokers": 9,
      "hunters": 6,
      "jockeys": 9,
      "chargers": 6,
      "spitters": 8,
      "totalSI": 44,
      "siMin": 9.069045,
      "tanks": 3,
      "tankMin": 0.618344,
      "commons": 294,
      "ciMin": 60.597713
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "04:51.10"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261206-160852-c10m2_drainage/auto-20261206-160852-c10m2_drainage.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261206-160852-c10m2_drainage/auto-20261206-160852-c10m2_drainage.dem",
  "id": 135,
  "recorded": "2026-12-06 16:08:52"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Louis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "00:12.33",
  "siMin": 4.8648,
  "date": "2026-12-06",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 0,
      "tank": 0,
      "acc": 19.05,
      "hs": 4.76,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "00:12.33",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      0
    ],
    "tank": [
      0
    ],
    "acc": [
      19.05
    ],
    "hs": [
      4.76
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 0,
      "smokers": 0,
      "hunters": 1,
      "jockeys": 0,
      "chargers": 0,
      "spitters": 0,
      "totalSI": 1,
      "siMin": 4.8648,
      "tanks": 0,
      "tankMin": 0,
      "commons": 0,
      "ciMin": 0
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "00:12.33"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 136,
  "recorded": "2026-12-06 16:21:59"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Louis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "03:33.33",
  "siMin": 8.156244,
  "date": "2026-12-06",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 58.2,
      "hs": 4.28,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "03:33.33",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      58.2
    ],
    "hs": [
      4.28
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 3,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 4,
      "smokers": 8,
      "hunters": 3,
      "jockeys": 3,
      "chargers": 6,
      "spitters": 5,
      "totalSI": 29,
      "siMin": 8.156244,
      "tanks": 2,
      "tankMin": 0.562499,
      "commons": 188,
      "ciMin": 52.874961
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "03:33.33"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 137,
  "recorded": "2026-12-06 15:56:16"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Louis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "06:08.53",
  "siMin": 7.977571,
  "date": "2026-12-06",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 54.61,
      "hs": 6.12,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "06:08.53",
      "deaths": 0,
      "kills": {
        "hunter": 10,
        "smoker": 11,
        "boomer": 7,
        "charger": 5,
        "jockey": 10,
        "spitter": 6,
        "si": 49,
        "common": 336,
        "tank": 4,
        "total": 389
      },
      "tankDmg": 16110
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      54.61
    ],
    "hs": [
      6.12
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 1,
        "p": 5,
        "b": 2
      }
    ],
    "teamKills": {
      "boomers": 7,
      "smokers": 11,
      "hunters": 10,
      "jockeys": 10,
      "chargers": 5,
      "spitters": 6,
      "totalSI": 49,
      "siMin": 7.977571,
      "tanks": 4,
      "tankMin": 0.65123,
      "commons": 336,
      "ciMin": 54.703346
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "06:08.53"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261206-160132-c10m2_drainage/auto-20261206-160132-c10m2_drainage.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261206-160132-c10m2_drainage/auto-20261206-160132-c10m2_drainage.dem",
  "id": 138,
  "recorded": "2026-12-06 16:01:32"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Louis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "07:48.66",
  "siMin": 9.60171,
  "date": "2026-12-06",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 54.01,
      "hs": 4.81,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "07:48.66",
      "deaths": 0,
      "kills": {
        "hunter": 14,
        "smoker": 11,
        "boomer": 8,
        "charger": 13,
        "jockey": 18,
        "spitter": 11,
        "si": 75,
        "common": 451,
        "tank": 7,
        "total": 533
      },
      "tankDmg": 27950
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      54.01
    ],
    "hs": [
      4.81
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 1,
        "pills": 3,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 3,
        "p": 6,
        "b": 2
      }
    ],
    "teamKills": {
      "boomers": 8,
      "smokers": 11,
      "hunters": 14,
      "jockeys": 18,
      "chargers": 13,
      "spitters": 11,
      "totalSI": 75,
      "siMin": 9.60171,
      "tanks": 7,
      "tankMin": 0.896159,
      "commons": 451,
      "ciMin": 57.738285
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "07:48.66"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 2,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "7:48.67",
          "steam": "U:1:1060918078",
          "name": "ccccc",
          "action": "switch"
        },
        {
          "time": "7:50.77",
          "steam": "U:1:1060918078",
          "name": "ccccc",
          "action": "switch"
        }
      ]
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261206-154335-c10m2_drainage/auto-20261206-154335-c10m2_drainage.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261206-154335-c10m2_drainage/auto-20261206-154335-c10m2_drainage.dem",
  "id": 139,
  "recorded": "2026-12-06 15:43:35"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Louis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "02:28.10",
  "siMin": 6.482102,
  "date": "2026-12-06",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 54.59,
      "hs": 5.46,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "02:28.10",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      54.59
    ],
    "hs": [
      5.46
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 2,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 2,
      "smokers": 3,
      "hunters": 3,
      "jockeys": 3,
      "chargers": 2,
      "spitters": 3,
      "totalSI": 16,
      "siMin": 6.482102,
      "tanks": 1,
      "tankMin": 0.405131,
      "commons": 148,
      "ciMin": 59.959449
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "02:28.10"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 140,
  "recorded": "2026-12-06 15:52:56"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Louis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "01:22.73",
  "siMin": 5.076547,
  "date": "2026-12-06",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 53.94,
      "hs": 3.54,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "01:22.73",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      53.94
    ],
    "hs": [
      3.54
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 1,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 1,
      "smokers": 1,
      "hunters": 3,
      "jockeys": 0,
      "chargers": 1,
      "spitters": 1,
      "totalSI": 7,
      "siMin": 5.076547,
      "tanks": 0,
      "tankMin": 0,
      "commons": 82,
      "ciMin": 59.468128
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "01:22.73"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 141,
  "recorded": "2026-12-06 15:23:31"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Louis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "06:18.30",
  "siMin": 8.247419,
  "date": "2026-12-06",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 54.31,
      "hs": 5.39,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "06:18.30",
      "deaths": 1,
      "kills": {
        "hunter": 8,
        "smoker": 7,
        "boomer": 9,
        "charger": 9,
        "jockey": 11,
        "spitter": 8,
        "si": 52,
        "common": 342,
        "tank": 4,
        "total": 398
      },
      "tankDmg": 16000
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      54.31
    ],
    "hs": [
      5.39
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 1
      }
    ],
    "throwables": [
      {
        "m": 1,
        "p": 6,
        "b": 2
      }
    ],
    "teamKills": {
      "boomers": 9,
      "smokers": 7,
      "hunters": 8,
      "jockeys": 11,
      "chargers": 9,
      "spitters": 8,
      "totalSI": 52,
      "siMin": 8.247419,
      "tanks": 4,
      "tankMin": 0.634416,
      "commons": 342,
      "ciMin": 54.242641
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "06:18.30"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 1,
      "teamSwitches": 4,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "2:14.30",
          "steam": "U:1:1060918078",
          "name": "ccccc",
          "action": "join"
        },
        {
          "time": "2:14.30",
          "steam": "U:1:1060918078",
          "name": "ccccc",
          "action": "switch"
        },
        {
          "time": "2:14.80",
          "steam": "U:1:1060918078",
          "name": "ccccc",
          "action": "switch"
        },
        {
          "time": "6:18.30",
          "steam": "U:1:1060918078",
          "name": "ccccc",
          "action": "switch"
        },
        {
          "time": "6:20.30",
          "steam": "U:1:1060918078",
          "name": "ccccc",
          "action": "switch"
        }
      ]
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261206-152539-c10m2_drainage/auto-20261206-152539-c10m2_drainage.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261206-152539-c10m2_drainage/auto-20261206-152539-c10m2_drainage.dem",
  "id": 142,
  "recorded": "2026-12-06 15:25:39"
},
{
  "map": "c1m4_atrium",
  "category": "solo",
  "bots": [
    "Ellis",
    "Rochelle",
    "Coach"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 1",
  "time": "00:59.89",
  "siMin": 1.001671,
  "date": "2026-12-06",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "y星程",
      "steam": "76561199822355417",
      "si": 100,
      "ci": 100,
      "tank": 0,
      "acc": 78.57,
      "hs": 35.71,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "00:59.89",
      "deaths": 1
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      0
    ],
    "acc": [
      78.57
    ],
    "hs": [
      35.71
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 0,
      "smokers": 1,
      "hunters": 0,
      "jockeys": 0,
      "chargers": 0,
      "spitters": 0,
      "totalSI": 1,
      "siMin": 1.001671,
      "tanks": 0,
      "tankMin": 0,
      "commons": 15,
      "ciMin": 15.025066
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "00:59.89"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 143,
  "recorded": "2026-12-06 15:16:42"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Louis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "02:44.66",
  "siMin": 7.287446,
  "date": "2026-12-06",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 52.78,
      "hs": 4.99,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "02:44.66",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      52.78
    ],
    "hs": [
      4.99
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 2,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 3,
      "smokers": 3,
      "hunters": 4,
      "jockeys": 3,
      "chargers": 3,
      "spitters": 4,
      "totalSI": 20,
      "siMin": 7.287446,
      "tanks": 1,
      "tankMin": 0.364372,
      "commons": 149,
      "ciMin": 54.291469
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "02:44.66"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 144,
  "recorded": "2026-12-06 15:12:31"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Louis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "06:09.53",
  "siMin": 8.280714,
  "date": "2026-12-06",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 52.41,
      "hs": 4.65,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "06:09.53",
      "deaths": 0,
      "kills": {
        "hunter": 13,
        "smoker": 7,
        "boomer": 8,
        "charger": 9,
        "jockey": 9,
        "spitter": 5,
        "si": 51,
        "common": 328,
        "tank": 4,
        "total": 383
      },
      "tankDmg": 16000
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      52.41
    ],
    "hs": [
      4.65
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 1
      }
    ],
    "throwables": [
      {
        "m": 1,
        "p": 5,
        "b": 2
      }
    ],
    "teamKills": {
      "boomers": 8,
      "smokers": 7,
      "hunters": 13,
      "jockeys": 9,
      "chargers": 9,
      "spitters": 5,
      "totalSI": 51,
      "siMin": 8.280714,
      "tanks": 4,
      "tankMin": 0.649467,
      "commons": 328,
      "ciMin": 53.256359
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "06:09.53"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261206-151614-c10m2_drainage/auto-20261206-151614-c10m2_drainage.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261206-151614-c10m2_drainage/auto-20261206-151614-c10m2_drainage.dem",
  "id": 145,
  "recorded": "2026-12-06 15:16:14"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Louis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "03:35.56",
  "siMin": 7.23674,
  "date": "2026-12-06",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 58.43,
      "hs": 4.01,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "03:35.56",
      "deaths": 1
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      58.43
    ],
    "hs": [
      4.01
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 3,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 3,
      "smokers": 5,
      "hunters": 3,
      "jockeys": 8,
      "chargers": 3,
      "spitters": 4,
      "totalSI": 26,
      "siMin": 7.23674,
      "tanks": 2,
      "tankMin": 0.556672,
      "commons": 180,
      "ciMin": 50.100505
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "03:35.56"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 1,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 3,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "0:43.60",
          "steam": "U:1:1747269814",
          "name": "求生小小生",
          "action": "leave"
        },
        {
          "time": "0:52.47",
          "steam": "U:1:1862089689",
          "name": "y星程",
          "action": "switch"
        },
        {
          "time": "3:35.57",
          "steam": "U:1:1862089689",
          "name": "y星程",
          "action": "switch"
        },
        {
          "time": "3:37.60",
          "steam": "U:1:1862089689",
          "name": "y星程",
          "action": "switch"
        }
      ]
    }
  },
  "id": 146,
  "recorded": "2026-12-06 14:58:53"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Louis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "05:31.33",
  "siMin": 8.511065,
  "date": "2026-12-06",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 54.19,
      "hs": 4.32,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "05:31.33",
      "deaths": 0,
      "kills": {
        "hunter": 7,
        "smoker": 6,
        "boomer": 7,
        "charger": 11,
        "jockey": 9,
        "spitter": 7,
        "si": 47,
        "common": 303,
        "tank": 4,
        "total": 354
      },
      "tankDmg": 16000
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      54.19
    ],
    "hs": [
      4.32
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 1,
        "pills": 2,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 1,
        "p": 4,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 7,
      "smokers": 6,
      "hunters": 7,
      "jockeys": 9,
      "chargers": 11,
      "spitters": 7,
      "totalSI": 47,
      "siMin": 8.511065,
      "tanks": 4,
      "tankMin": 0.724346,
      "commons": 303,
      "ciMin": 54.869213
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "05:31.33"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 1,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "0:08.50",
          "steam": "U:1:1862089689",
          "name": "y星程",
          "action": "leave"
        }
      ]
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261206-150325-c10m2_drainage/auto-20261206-150325-c10m2_drainage.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261206-150325-c10m2_drainage/auto-20261206-150325-c10m2_drainage.dem",
  "id": 147,
  "recorded": "2026-12-06 15:03:25"
},
{
  "map": "c1m4_atrium",
  "category": "full-team",
  "bots": [
    "Coach",
    "Ellis",
    "Rochelle"
  ],
  "botsAlive": [
    "Coach",
    "Ellis",
    "Rochelle"
  ],
  "server": "[CSS] Nanjing 1",
  "time": "05:33.86",
  "siMin": 3.773955,
  "date": "2026-12-07",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Wing.",
      "steam": "76561198065688292",
      "si": 57,
      "ci": 46,
      "tank": 56,
      "acc": 73.61,
      "hs": 15.97,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "05:33.86",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      57
    ],
    "ci": [
      46
    ],
    "tank": [
      56
    ],
    "acc": [
      73.61
    ],
    "hs": [
      15.97
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 2,
      "smokers": 2,
      "hunters": 5,
      "jockeys": 4,
      "chargers": 4,
      "spitters": 4,
      "totalSI": 21,
      "siMin": 3.773955,
      "tanks": 3,
      "tankMin": 0.539136,
      "commons": 145,
      "ciMin": 26.058265
    },
    "timeAlive": {
      "full": "05:33.86",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 97,
  "recorded": "2026-12-07 11:16:25"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Louis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "03:43.63",
  "siMin": 7.512294,
  "date": "2026-12-07",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 60.05,
      "hs": 3.26,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "03:43.63",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      60.05
    ],
    "hs": [
      3.26
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 3,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 3,
      "smokers": 5,
      "hunters": 5,
      "jockeys": 6,
      "chargers": 6,
      "spitters": 3,
      "totalSI": 28,
      "siMin": 7.512294,
      "tanks": 2,
      "tankMin": 0.536592,
      "commons": 200,
      "ciMin": 53.659244
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "03:43.63"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 98,
  "recorded": "2026-12-07 12:05:54"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Louis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "05:01.36",
  "siMin": 8.560998,
  "date": "2026-12-07",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 52.21,
      "hs": 3.83,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "05:01.36",
      "deaths": 0,
      "kills": {
        "hunter": 7,
        "smoker": 9,
        "boomer": 7,
        "charger": 7,
        "jockey": 8,
        "spitter": 5,
        "si": 43,
        "common": 296,
        "tank": 3,
        "total": 342
      },
      "tankDmg": 13634
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      52.21
    ],
    "hs": [
      3.83
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 1,
        "p": 4,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 7,
      "smokers": 9,
      "hunters": 7,
      "jockeys": 8,
      "chargers": 7,
      "spitters": 5,
      "totalSI": 43,
      "siMin": 8.560998,
      "tanks": 3,
      "tankMin": 0.597278,
      "commons": 296,
      "ciMin": 58.931526
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "05:01.36"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261207-121040-c10m2_drainage/auto-20261207-121040-c10m2_drainage.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261207-121040-c10m2_drainage/auto-20261207-121040-c10m2_drainage.dem",
  "id": 99,
  "recorded": "2026-12-07 12:10:40"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Louis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "01:55.80",
  "siMin": 5.699479,
  "date": "2026-12-07",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 59.41,
      "hs": 5.28,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "01:55.80",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      59.41
    ],
    "hs": [
      5.28
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 1,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 2,
      "smokers": 1,
      "hunters": 1,
      "jockeys": 3,
      "chargers": 2,
      "spitters": 2,
      "totalSI": 11,
      "siMin": 5.699479,
      "tanks": 1,
      "tankMin": 0.518134,
      "commons": 99,
      "ciMin": 51.295314
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "01:55.80"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 1,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "0:01.47",
          "steam": "U:1:409055257",
          "name": "Ada is tryin to be better",
          "action": "leave"
        }
      ]
    }
  },
  "id": 100,
  "recorded": "2026-12-07 12:39:40"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Louis",
    "Francis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "01:29.43",
  "siMin": 5.367126,
  "date": "2026-12-07",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 57.29,
      "hs": 4.86,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "01:29.43",
      "deaths": 1
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      57.29
    ],
    "hs": [
      4.86
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 1,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 2,
      "smokers": 1,
      "hunters": 2,
      "jockeys": 1,
      "chargers": 1,
      "spitters": 1,
      "totalSI": 8,
      "siMin": 5.367126,
      "tanks": 1,
      "tankMin": 0.67089,
      "commons": 100,
      "ciMin": 67.08908
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "01:29.43"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 101,
  "recorded": "2026-12-07 12:51:21"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Louis",
    "Francis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "03:31.40",
  "siMin": 7.095552,
  "date": "2026-12-07",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 58.91,
      "hs": 4.42,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "03:31.40",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      58.91
    ],
    "hs": [
      4.42
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 3,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 3,
      "smokers": 4,
      "hunters": 4,
      "jockeys": 4,
      "chargers": 7,
      "spitters": 3,
      "totalSI": 25,
      "siMin": 7.095552,
      "tanks": 2,
      "tankMin": 0.567644,
      "commons": 183,
      "ciMin": 51.939445
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "03:31.40"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 102,
  "recorded": "2026-12-07 13:22:10"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Louis",
    "Francis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "01:20.36",
  "siMin": 5.226047,
  "date": "2026-12-07",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 58.45,
      "hs": 4.23,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "01:20.36",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      58.45
    ],
    "hs": [
      4.23
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 0,
      "smokers": 1,
      "hunters": 2,
      "jockeys": 1,
      "chargers": 1,
      "spitters": 2,
      "totalSI": 7,
      "siMin": 5.226047,
      "tanks": 1,
      "tankMin": 0.746578,
      "commons": 74,
      "ciMin": 55.246784
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "01:20.36"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 103,
  "recorded": "2026-12-07 13:26:38"
},
{
  "map": "c1m4_atrium",
  "category": "solo",
  "bots": [
    "Ellis",
    "Coach",
    "Rochelle"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 1",
  "time": "01:15.40",
  "siMin": 1.591511,
  "date": "2026-12-07",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "y星程",
      "steam": "76561199822355417",
      "si": 100,
      "ci": 100,
      "tank": 0,
      "acc": 62.86,
      "hs": 22.86,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "01:15.40",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      0
    ],
    "acc": [
      62.86
    ],
    "hs": [
      22.86
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 0,
      "smokers": 0,
      "hunters": 1,
      "jockeys": 1,
      "chargers": 0,
      "spitters": 0,
      "totalSI": 2,
      "siMin": 1.591511,
      "tanks": 0,
      "tankMin": 0,
      "commons": 23,
      "ciMin": 18.302387
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "01:15.40"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 104,
  "recorded": "2026-12-07 13:55:42"
},
{
  "map": "c1m4_atrium",
  "category": "solo",
  "bots": [
    "Ellis",
    "Coach",
    "Rochelle"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 1",
  "time": "02:16.93",
  "siMin": 3.067185,
  "date": "2026-12-07",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "y星程",
      "steam": "76561199822355417",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 45.65,
      "hs": 0,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "02:16.93",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      45.65
    ],
    "hs": [
      0
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 1,
      "smokers": 1,
      "hunters": 0,
      "jockeys": 2,
      "chargers": 2,
      "spitters": 1,
      "totalSI": 7,
      "siMin": 3.067185,
      "tanks": 0,
      "tankMin": 0,
      "commons": 39,
      "ciMin": 17.088607
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "02:16.93"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 105,
  "recorded": "2026-12-07 13:57:14"
},
{
  "map": "c1m4_atrium",
  "category": "solo",
  "bots": [
    "Ellis",
    "Coach",
    "Rochelle"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 1",
  "time": "06:22.00",
  "siMin": 3.455497,
  "date": "2026-12-07",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "y星程",
      "steam": "76561199822355417",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 64.89,
      "hs": 10.69,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "06:22.00",
      "deaths": 0,
      "kills": {
        "hunter": 3,
        "smoker": 4,
        "boomer": 1,
        "charger": 6,
        "jockey": 5,
        "spitter": 3,
        "si": 22,
        "common": 112,
        "tank": 2,
        "total": 136
      },
      "tankDmg": 13563
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      64.89
    ],
    "hs": [
      10.69
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 3,
        "p": 2,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 1,
      "smokers": 4,
      "hunters": 3,
      "jockeys": 5,
      "chargers": 6,
      "spitters": 3,
      "totalSI": 22,
      "siMin": 3.455497,
      "tanks": 2,
      "tankMin": 0.314136,
      "commons": 112,
      "ciMin": 17.591621
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "06:22.00"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261207-135948-c1m4_atrium/auto-20261207-135948-c1m4_atrium.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261207-135948-c1m4_atrium/auto-20261207-135948-c1m4_atrium.dem",
  "id": 106,
  "recorded": "2026-12-07 13:59:48"
},
{
  "map": "c1m4_atrium",
  "category": "trio",
  "bots": [
    "Coach"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "17:23.83",
  "siMin": 5.690562,
  "date": "2026-12-07",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 72,
      "ci": 50,
      "tank": 87,
      "acc": 46.14,
      "hs": 4.47,
      "ffGiven": 10,
      "ffTaken": 12,
      "alive": "17:23.83",
      "deaths": 0,
      "kills": {
        "hunter": 11,
        "smoker": 18,
        "boomer": 9,
        "charger": 11,
        "jockey": 13,
        "spitter": 9,
        "si": 71,
        "common": 210,
        "tank": 5,
        "total": 286
      },
      "tankDmg": 20640
    },
    {
      "name": "ZeYan:D",
      "steam": "76561199556829954",
      "si": 18,
      "ci": 16,
      "tank": 8,
      "acc": 42.32,
      "hs": 3.75,
      "ffGiven": 23,
      "ffTaken": 26,
      "alive": "17:06.83",
      "deaths": 1,
      "kills": {
        "hunter": 2,
        "smoker": 3,
        "boomer": 4,
        "charger": 2,
        "jockey": 2,
        "spitter": 5,
        "si": 18,
        "common": 69,
        "tank": 0,
        "total": 87
      },
      "tankDmg": 1992
    },
    {
      "name": "y星程",
      "steam": "76561199822355417",
      "si": 10,
      "ci": 34,
      "tank": 5,
      "acc": 52.36,
      "hs": 4.71,
      "ffGiven": 22,
      "ffTaken": 17,
      "alive": "17:23.83",
      "deaths": 1,
      "kills": {
        "hunter": 1,
        "smoker": 1,
        "boomer": 2,
        "charger": 2,
        "jockey": 0,
        "spitter": 4,
        "si": 10,
        "common": 141,
        "tank": 0,
        "total": 151
      },
      "tankDmg": 1094
    }
  ],
  "stats": {
    "si": [
      72,
      18,
      10
    ],
    "ci": [
      50,
      16,
      34
    ],
    "tank": [
      87,
      8,
      5
    ],
    "acc": [
      46.14,
      42.32,
      52.36
    ],
    "hs": [
      4.47,
      3.75,
      4.71
    ],
    "ffGiven": [
      10,
      23,
      22
    ],
    "ffTaken": [
      12,
      26,
      17
    ],
    "med": [
      {
        "kits": 2,
        "pills": 2,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 2
      },
      {
        "kits": 1,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 1
      },
      {
        "kits": 3,
        "pills": 4,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 3,
        "p": 1,
        "b": 1
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 4,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 15,
      "smokers": 22,
      "hunters": 14,
      "jockeys": 15,
      "chargers": 15,
      "spitters": 18,
      "totalSI": 99,
      "siMin": 5.690562,
      "tanks": 5,
      "tankMin": 0.287402,
      "commons": 420,
      "ciMin": 24.141782
    },
    "timeAlive": {
      "full": "-",
      "trio": "17:23.83",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 1,
      "teamSwitches": 6,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "7:00.00",
          "steam": "U:1:451105207",
          "name": "No_Name_NoNa",
          "action": "join"
        },
        {
          "time": "7:00.00",
          "steam": "U:1:451105207",
          "name": "No_Name_NoNa",
          "action": "switch"
        },
        {
          "time": "7:15.23",
          "steam": "U:1:451105207",
          "name": "No_Name_NoNa",
          "action": "switch"
        },
        {
          "time": "17:23.83",
          "steam": "U:1:333041428",
          "name": "調理農務系很有趣",
          "action": "switch"
        },
        {
          "time": "17:23.83",
          "steam": "U:1:451105207",
          "name": "No_Name_NoNa",
          "action": "switch"
        },
        {
          "time": "17:25.90",
          "steam": "U:1:451105207",
          "name": "No_Name_NoNa",
          "action": "switch"
        },
        {
          "time": "17:25.90",
          "steam": "U:1:333041428",
          "name": "調理農務系很有趣",
          "action": "switch"
        }
      ]
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261207-141528-c1m4_atrium/auto-20261207-141528-c1m4_atrium.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261207-141528-c1m4_atrium/auto-20261207-141528-c1m4_atrium.dem",
  "id": 107,
  "recorded": "2026-12-07 14:15:28"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Louis",
    "Francis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "12:39.76",
  "siMin": 10.582193,
  "date": "2026-12-07",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 54.08,
      "hs": 3.51,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "12:39.76",
      "deaths": 0,
      "kills": {
        "hunter": 23,
        "smoker": 27,
        "boomer": 17,
        "charger": 20,
        "jockey": 29,
        "spitter": 18,
        "si": 134,
        "common": 683,
        "tank": 12,
        "total": 829
      },
      "tankDmg": 48516
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      54.08
    ],
    "hs": [
      3.51
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 1,
        "pills": 6,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 1
      }
    ],
    "throwables": [
      {
        "m": 7,
        "p": 6,
        "b": 2
      }
    ],
    "teamKills": {
      "boomers": 17,
      "smokers": 27,
      "hunters": 23,
      "jockeys": 29,
      "chargers": 20,
      "spitters": 18,
      "totalSI": 134,
      "siMin": 10.582193,
      "tanks": 12,
      "tankMin": 0.947659,
      "commons": 683,
      "ciMin": 53.937599
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "12:39.76"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 2,
      "teamSwitches": 8,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "10:25.30",
          "steam": "U:1:333041428",
          "name": "調理農務系很有趣",
          "action": "join"
        },
        {
          "time": "10:25.30",
          "steam": "U:1:333041428",
          "name": "調理農務系很有趣",
          "action": "switch"
        },
        {
          "time": "10:25.87",
          "steam": "U:1:333041428",
          "name": "調理農務系很有趣",
          "action": "switch"
        },
        {
          "time": "10:52.60",
          "steam": "U:1:1862089689",
          "name": "y星程",
          "action": "join"
        },
        {
          "time": "10:52.60",
          "steam": "U:1:1862089689",
          "name": "y星程",
          "action": "switch"
        },
        {
          "time": "10:53.17",
          "steam": "U:1:1862089689",
          "name": "y星程",
          "action": "switch"
        },
        {
          "time": "12:39.77",
          "steam": "U:1:333041428",
          "name": "調理農務系很有趣",
          "action": "switch"
        },
        {
          "time": "12:39.77",
          "steam": "U:1:1862089689",
          "name": "y星程",
          "action": "switch"
        },
        {
          "time": "12:41.77",
          "steam": "U:1:1862089689",
          "name": "y星程",
          "action": "switch"
        },
        {
          "time": "12:41.77",
          "steam": "U:1:333041428",
          "name": "調理農務系很有趣",
          "action": "switch"
        }
      ]
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261207-135619-c10m2_drainage/auto-20261207-135619-c10m2_drainage.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261207-135619-c10m2_drainage/auto-20261207-135619-c10m2_drainage.dem",
  "id": 108,
  "recorded": "2026-12-07 13:56:19"
},
{
  "map": "c1m4_atrium",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "18:39.13",
  "siMin": 10.240064,
  "date": "2026-12-07",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 39,
      "ci": 49,
      "tank": 35,
      "acc": 52.33,
      "hs": 4.74,
      "ffGiven": 5,
      "ffTaken": 7,
      "alive": "18:39.13",
      "deaths": 1
    },
    {
      "name": "ZeYan:D",
      "steam": "76561199556829954",
      "si": 9,
      "ci": 18,
      "tank": 8,
      "acc": 43.74,
      "hs": 4.83,
      "ffGiven": 19,
      "ffTaken": 6,
      "alive": "17:49.00",
      "deaths": 1
    },
    {
      "name": "y星程",
      "steam": "76561199822355417",
      "si": 18,
      "ci": 17,
      "tank": 15,
      "acc": 35.14,
      "hs": 1.65,
      "ffGiven": 6,
      "ffTaken": 14,
      "alive": "18:39.13",
      "deaths": 0
    },
    {
      "name": "No_Name_NoNa",
      "steam": "76561198411370935",
      "si": 35,
      "ci": 15,
      "tank": 41,
      "acc": 50.49,
      "hs": 5.4,
      "ffGiven": 9,
      "ffTaken": 12,
      "alive": "18:34.30",
      "deaths": 1
    }
  ],
  "stats": {
    "si": [
      39,
      9,
      18,
      35
    ],
    "ci": [
      49,
      18,
      17,
      15
    ],
    "tank": [
      35,
      8,
      15,
      41
    ],
    "acc": [
      52.33,
      43.74,
      35.14,
      50.49
    ],
    "hs": [
      4.74,
      4.83,
      1.65,
      5.4
    ],
    "ffGiven": [
      5,
      19,
      6,
      9
    ],
    "ffTaken": [
      7,
      6,
      14,
      12
    ],
    "med": [
      {
        "kits": 1,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 2,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 2,
        "pills": 2,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 1,
        "b": 1
      },
      {
        "m": 0,
        "p": 1,
        "b": 0
      },
      {
        "m": 1,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 1,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 26,
      "smokers": 51,
      "hunters": 28,
      "jockeys": 30,
      "chargers": 30,
      "spitters": 26,
      "totalSI": 191,
      "siMin": 10.240064,
      "tanks": 15,
      "tankMin": 0.804193,
      "commons": 671,
      "ciMin": 35.974258
    },
    "timeAlive": {
      "full": "18:39.13",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 1,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "11:04.20",
          "steam": "U:1:333041428",
          "name": "調理農務系很有趣",
          "action": "leave"
        }
      ]
    }
  },
  "id": 109,
  "recorded": "2026-12-07 14:38:09"
},
{
  "map": "c4m3_sugarmill_b",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "17:45.63",
  "siMin": 10.697862,
  "date": "2026-12-07",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 24,
      "ci": 63,
      "tank": 35,
      "acc": 61.33,
      "hs": 9.1,
      "ffGiven": 136,
      "ffTaken": 1,
      "alive": "17:45.63",
      "deaths": 0
    },
    {
      "name": "ZeYan:D",
      "steam": "76561199556829954",
      "si": 14,
      "ci": 8,
      "tank": 8,
      "acc": 40.37,
      "hs": 5.43,
      "ffGiven": 2,
      "ffTaken": 6,
      "alive": "14:26.43",
      "deaths": 1
    },
    {
      "name": "y星程",
      "steam": "76561199822355417",
      "si": 12,
      "ci": 11,
      "tank": 14,
      "acc": 24.71,
      "hs": 2.01,
      "ffGiven": 9,
      "ffTaken": 110,
      "alive": "11:46.57",
      "deaths": 2,
      "aliveFinal": "15:21.07"
    },
    {
      "name": "No_Name_NoNa",
      "steam": "76561198411370935",
      "si": 51,
      "ci": 18,
      "tank": 44,
      "acc": 48.84,
      "hs": 4.96,
      "ffGiven": 7,
      "ffTaken": 37,
      "alive": "16:55.40",
      "deaths": 1
    }
  ],
  "stats": {
    "si": [
      24,
      14,
      12,
      51
    ],
    "ci": [
      63,
      8,
      11,
      18
    ],
    "tank": [
      35,
      8,
      14,
      44
    ],
    "acc": [
      61.33,
      40.37,
      24.71,
      48.84
    ],
    "hs": [
      9.1,
      5.43,
      2.01,
      4.96
    ],
    "ffGiven": [
      136,
      2,
      9,
      7
    ],
    "ffTaken": [
      1,
      6,
      110,
      37
    ],
    "med": [
      {
        "kits": 0,
        "pills": 3,
        "defibs": 0,
        "defibUsed": 1,
        "adr": 2
      },
      {
        "kits": 2,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 2,
        "defibs": 1,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 4,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 8,
        "p": 3,
        "b": 3
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 1,
        "p": 1,
        "b": 0
      },
      {
        "m": 2,
        "p": 2,
        "b": 1
      }
    ],
    "teamKills": {
      "boomers": 23,
      "smokers": 33,
      "hunters": 42,
      "jockeys": 44,
      "chargers": 27,
      "spitters": 21,
      "totalSI": 190,
      "siMin": 10.697862,
      "tanks": 20,
      "tankMin": 1.12609,
      "commons": 1061,
      "ciMin": 59.739116
    },
    "timeAlive": {
      "full": "17:45.63",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 1,
      "teamSwitches": 2,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "17:12.00",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "join"
        },
        {
          "time": "17:45.63",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "switch"
        },
        {
          "time": "17:47.70",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "switch"
        }
      ]
    }
  },
  "id": 110,
  "recorded": "2026-12-07 15:00:50"
},
{
  "map": "c9m2_lots",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "17:50.00",
  "siMin": 13.514017,
  "date": "2026-12-07",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 36,
      "ci": 57,
      "tank": 29,
      "acc": 45.1,
      "hs": 2.87,
      "ffGiven": 45,
      "ffTaken": 9,
      "alive": "17:50.00",
      "deaths": 0
    },
    {
      "name": "ZeYan:D",
      "steam": "76561199556829954",
      "si": 7,
      "ci": 8,
      "tank": 18,
      "acc": 45.72,
      "hs": 6.42,
      "ffGiven": 18,
      "ffTaken": 45,
      "alive": "17:20.73",
      "deaths": 1
    },
    {
      "name": "y星程",
      "steam": "76561199822355417",
      "si": 22,
      "ci": 14,
      "tank": 18,
      "acc": 29.34,
      "hs": 2.44,
      "ffGiven": 13,
      "ffTaken": 5,
      "alive": "16:50.63",
      "deaths": 1
    },
    {
      "name": "No_Name_NoNa",
      "steam": "76561198411370935",
      "si": 35,
      "ci": 20,
      "tank": 35,
      "acc": 44.4,
      "hs": 2.66,
      "ffGiven": 0,
      "ffTaken": 17,
      "alive": "17:19.97",
      "deaths": 1
    }
  ],
  "stats": {
    "si": [
      36,
      7,
      22,
      35
    ],
    "ci": [
      57,
      8,
      14,
      20
    ],
    "tank": [
      29,
      18,
      18,
      35
    ],
    "acc": [
      45.1,
      45.72,
      29.34,
      44.4
    ],
    "hs": [
      2.87,
      6.42,
      2.44,
      2.66
    ],
    "ffGiven": [
      45,
      18,
      13,
      0
    ],
    "ffTaken": [
      9,
      45,
      5,
      17
    ],
    "med": [
      {
        "kits": 2,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 1
      },
      {
        "kits": 1,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 6,
        "p": 2,
        "b": 1
      },
      {
        "m": 0,
        "p": 1,
        "b": 0
      },
      {
        "m": 1,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 32,
      "smokers": 43,
      "hunters": 50,
      "jockeys": 45,
      "chargers": 42,
      "spitters": 29,
      "totalSI": 241,
      "siMin": 13.514017,
      "tanks": 22,
      "tankMin": 1.233644,
      "commons": 1208,
      "ciMin": 67.738311
    },
    "timeAlive": {
      "full": "17:50.00",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 4,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "17:50.00",
          "steam": "U:1:344582814",
          "name": "海源Ockun",
          "action": "switch"
        },
        {
          "time": "17:50.00",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "switch"
        },
        {
          "time": "17:52.07",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "switch"
        },
        {
          "time": "17:52.07",
          "steam": "U:1:344582814",
          "name": "海源Ockun",
          "action": "switch"
        }
      ]
    }
  },
  "id": 111,
  "recorded": "2026-12-07 15:21:20"
},
{
  "map": "c8m5_rooftop",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "16:08.76",
  "siMin": 10.404981,
  "date": "2026-12-07",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 39,
      "ci": 39,
      "tank": 34,
      "acc": 34.48,
      "hs": 2.41,
      "ffGiven": 7,
      "ffTaken": 0,
      "alive": "15:57.17",
      "deaths": 1
    },
    {
      "name": "ZeYan:D",
      "steam": "76561199556829954",
      "si": 10,
      "ci": 15,
      "tank": 9,
      "acc": 46.55,
      "hs": 4.89,
      "ffGiven": 15,
      "ffTaken": 4,
      "alive": "15:20.60",
      "deaths": 1
    },
    {
      "name": "y星程",
      "steam": "76561199822355417",
      "si": 18,
      "ci": 19,
      "tank": 14,
      "acc": 23.95,
      "hs": 1.64,
      "ffGiven": 5,
      "ffTaken": 20,
      "alive": "16:08.76",
      "deaths": 0
    },
    {
      "name": "No_Name_NoNa",
      "steam": "76561198411370935",
      "si": 33,
      "ci": 27,
      "tank": 44,
      "acc": 50.38,
      "hs": 3.22,
      "ffGiven": 0,
      "ffTaken": 3,
      "alive": "15:38.77",
      "deaths": 1
    }
  ],
  "stats": {
    "si": [
      39,
      10,
      18,
      33
    ],
    "ci": [
      39,
      15,
      19,
      27
    ],
    "tank": [
      34,
      9,
      14,
      44
    ],
    "acc": [
      34.48,
      46.55,
      23.95,
      50.38
    ],
    "hs": [
      2.41,
      4.89,
      1.64,
      3.22
    ],
    "ffGiven": [
      7,
      15,
      5,
      0
    ],
    "ffTaken": [
      0,
      4,
      20,
      3
    ],
    "med": [
      {
        "kits": 2,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 1
      },
      {
        "kits": 2,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 2,
        "pills": 2,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 8,
        "p": 4,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 1,
        "b": 0
      },
      {
        "m": 1,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 25,
      "smokers": 31,
      "hunters": 32,
      "jockeys": 31,
      "chargers": 26,
      "spitters": 23,
      "totalSI": 168,
      "siMin": 10.404981,
      "tanks": 17,
      "tankMin": 1.052885,
      "commons": 901,
      "ciMin": 55.802906
    },
    "timeAlive": {
      "full": "16:08.76",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 4,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "16:08.77",
          "steam": "U:1:344582814",
          "name": "海源Ockun",
          "action": "switch"
        },
        {
          "time": "16:08.77",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "switch"
        },
        {
          "time": "16:10.83",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "switch"
        },
        {
          "time": "16:10.83",
          "steam": "U:1:344582814",
          "name": "海源Ockun",
          "action": "switch"
        }
      ]
    }
  },
  "id": 112,
  "recorded": "2026-12-07 15:40:53"
},
{
  "map": "c7m2_barge",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "30:05.30",
  "siMin": 8.242397,
  "date": "2026-12-07",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 44,
      "ci": 41,
      "tank": 55,
      "acc": 49.72,
      "hs": 3.42,
      "ffGiven": 7,
      "ffTaken": 12,
      "alive": "30:05.30",
      "deaths": 0,
      "kills": {
        "hunter": 20,
        "smoker": 19,
        "boomer": 16,
        "charger": 11,
        "jockey": 25,
        "spitter": 17,
        "si": 108,
        "common": 727,
        "tank": 19,
        "total": 854
      },
      "tankDmg": 101125
    },
    {
      "name": "ZeYan:D",
      "steam": "76561199556829954",
      "si": 10,
      "ci": 16,
      "tank": 16,
      "acc": 20.91,
      "hs": 0.98,
      "ffGiven": 16,
      "ffTaken": 8,
      "alive": "28:00.80",
      "deaths": 1,
      "kills": {
        "hunter": 2,
        "smoker": 12,
        "boomer": 2,
        "charger": 5,
        "jockey": 2,
        "spitter": 2,
        "si": 25,
        "common": 291,
        "tank": 10,
        "total": 326
      },
      "tankDmg": 28378
    },
    {
      "name": "y星程",
      "steam": "76561199822355417",
      "si": 16,
      "ci": 12,
      "tank": 12,
      "acc": 23.05,
      "hs": 1.16,
      "ffGiven": 7,
      "ffTaken": 11,
      "alive": "28:06.17",
      "deaths": 1,
      "kills": {
        "hunter": 5,
        "smoker": 14,
        "boomer": 3,
        "charger": 14,
        "jockey": 2,
        "spitter": 2,
        "si": 40,
        "common": 209,
        "tank": 11,
        "total": 260
      },
      "tankDmg": 21051
    },
    {
      "name": "No_Name_NoNa",
      "steam": "76561198411370935",
      "si": 30,
      "ci": 31,
      "tank": 18,
      "acc": 33.26,
      "hs": 2.07,
      "ffGiven": 5,
      "ffTaken": 4,
      "alive": "28:29.67",
      "deaths": 1,
      "kills": {
        "hunter": 12,
        "smoker": 18,
        "boomer": 8,
        "charger": 8,
        "jockey": 24,
        "spitter": 5,
        "si": 75,
        "common": 542,
        "tank": 4,
        "total": 621
      },
      "tankDmg": 32265
    }
  ],
  "stats": {
    "si": [
      44,
      10,
      16,
      30
    ],
    "ci": [
      41,
      16,
      12,
      31
    ],
    "tank": [
      55,
      16,
      12,
      18
    ],
    "acc": [
      49.72,
      20.91,
      23.05,
      33.26
    ],
    "hs": [
      3.42,
      0.98,
      1.16,
      2.07
    ],
    "ffGiven": [
      7,
      16,
      7,
      5
    ],
    "ffTaken": [
      12,
      8,
      11,
      4
    ],
    "med": [
      {
        "kits": 2,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 1
      },
      {
        "kits": 4,
        "pills": 2,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 2,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 7,
        "p": 4,
        "b": 0
      },
      {
        "m": 0,
        "p": 1,
        "b": 0
      },
      {
        "m": 1,
        "p": 1,
        "b": 1
      },
      {
        "m": 1,
        "p": 2,
        "b": 1
      }
    ],
    "teamKills": {
      "boomers": 29,
      "smokers": 63,
      "hunters": 39,
      "jockeys": 53,
      "chargers": 38,
      "spitters": 26,
      "totalSI": 248,
      "siMin": 8.242397,
      "tanks": 44,
      "tankMin": 1.46236,
      "commons": 1769,
      "ciMin": 58.793548
    },
    "timeAlive": {
      "full": "30:05.30",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 1,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 2,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "2:14.23",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "leave"
        },
        {
          "time": "30:05.30",
          "steam": "U:1:344582814",
          "name": "海源Ockun",
          "action": "switch"
        },
        {
          "time": "30:07.37",
          "steam": "U:1:344582814",
          "name": "海源Ockun",
          "action": "switch"
        }
      ]
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261207-160024-c7m2_barge/auto-20261207-160024-c7m2_barge.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261207-160024-c7m2_barge/auto-20261207-160024-c7m2_barge.dem",
  "id": 113,
  "recorded": "2026-12-07 16:00:24"
},
{
  "map": "c1m4_atrium",
  "category": "solo",
  "bots": [
    "Rochelle",
    "Ellis",
    "Coach"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 1",
  "time": "01:18.53",
  "siMin": 2.291995,
  "date": "2026-12-07",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "y星程",
      "steam": "76561199822355417",
      "si": 100,
      "ci": 100,
      "tank": 0,
      "acc": 50,
      "hs": 5.56,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "01:18.53",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      0
    ],
    "acc": [
      50
    ],
    "hs": [
      5.56
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 1,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 1,
      "smokers": 0,
      "hunters": 0,
      "jockeys": 1,
      "chargers": 0,
      "spitters": 1,
      "totalSI": 3,
      "siMin": 2.291995,
      "tanks": 0,
      "tankMin": 0,
      "commons": 26,
      "ciMin": 19.863962
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "01:18.53"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 114,
  "recorded": "2026-12-07 13:50:23"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Louis",
    "Francis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "07:06.63",
  "siMin": 9.563244,
  "date": "2026-12-07",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 56.49,
      "hs": 4.48,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "07:06.63",
      "deaths": 0,
      "kills": {
        "hunter": 16,
        "smoker": 11,
        "boomer": 7,
        "charger": 11,
        "jockey": 13,
        "spitter": 10,
        "si": 68,
        "common": 391,
        "tank": 5,
        "total": 464
      },
      "tankDmg": 19780
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      56.49
    ],
    "hs": [
      4.48
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 1,
        "p": 5,
        "b": 2
      }
    ],
    "teamKills": {
      "boomers": 7,
      "smokers": 11,
      "hunters": 16,
      "jockeys": 13,
      "chargers": 11,
      "spitters": 10,
      "totalSI": 68,
      "siMin": 9.563244,
      "tanks": 5,
      "tankMin": 0.703179,
      "commons": 391,
      "ciMin": 54.988658
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "07:06.63"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261207-134035-c10m2_drainage/auto-20261207-134035-c10m2_drainage.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261207-134035-c10m2_drainage/auto-20261207-134035-c10m2_drainage.dem",
  "id": 115,
  "recorded": "2026-12-07 13:40:35"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Louis",
    "Francis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "06:36.50",
  "siMin": 8.776797,
  "date": "2026-12-07",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 54.02,
      "hs": 3.41,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "06:36.50",
      "deaths": 0,
      "kills": {
        "hunter": 10,
        "smoker": 14,
        "boomer": 8,
        "charger": 9,
        "jockey": 12,
        "spitter": 5,
        "si": 58,
        "common": 329,
        "tank": 5,
        "total": 392
      },
      "tankDmg": 22993
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      54.02
    ],
    "hs": [
      3.41
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 1
      }
    ],
    "throwables": [
      {
        "m": 1,
        "p": 5,
        "b": 2
      }
    ],
    "teamKills": {
      "boomers": 8,
      "smokers": 14,
      "hunters": 10,
      "jockeys": 12,
      "chargers": 9,
      "spitters": 5,
      "totalSI": 58,
      "siMin": 8.776797,
      "tanks": 5,
      "tankMin": 0.75662,
      "commons": 329,
      "ciMin": 49.785625
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "06:36.50"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261207-134839-c10m2_drainage/auto-20261207-134839-c10m2_drainage.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261207-134839-c10m2_drainage/auto-20261207-134839-c10m2_drainage.dem",
  "id": 116,
  "recorded": "2026-12-07 13:48:39"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Louis",
    "Francis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "05:55.03",
  "siMin": 8.618908,
  "date": "2026-12-07",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 54.41,
      "hs": 5.01,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "05:55.03",
      "deaths": 0,
      "kills": {
        "hunter": 12,
        "smoker": 11,
        "boomer": 7,
        "charger": 7,
        "jockey": 8,
        "spitter": 6,
        "si": 51,
        "common": 348,
        "tank": 4,
        "total": 403
      },
      "tankDmg": 18948
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      54.41
    ],
    "hs": [
      5.01
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 2,
        "p": 4,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 7,
      "smokers": 11,
      "hunters": 12,
      "jockeys": 8,
      "chargers": 7,
      "spitters": 6,
      "totalSI": 51,
      "siMin": 8.618908,
      "tanks": 4,
      "tankMin": 0.675992,
      "commons": 348,
      "ciMin": 58.811382
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "05:55.03"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261207-133219-c10m2_drainage/auto-20261207-133219-c10m2_drainage.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261207-133219-c10m2_drainage/auto-20261207-133219-c10m2_drainage.dem",
  "id": 117,
  "recorded": "2026-12-07 13:32:19"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Louis",
    "Francis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "00:31.63",
  "siMin": 5.690184,
  "date": "2026-12-07",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 0,
      "acc": 37.96,
      "hs": 3.7,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "00:31.63",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      0
    ],
    "acc": [
      37.96
    ],
    "hs": [
      3.7
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 1,
      "smokers": 0,
      "hunters": 0,
      "jockeys": 0,
      "chargers": 1,
      "spitters": 1,
      "totalSI": 3,
      "siMin": 5.690184,
      "tanks": 0,
      "tankMin": 0,
      "commons": 41,
      "ciMin": 77.765853
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "00:31.63"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 118,
  "recorded": "2026-12-07 13:39:14"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Louis",
    "Francis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "08:35.63",
  "siMin": 10.58892,
  "date": "2026-12-07",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 50.71,
      "hs": 4.17,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "08:35.63",
      "deaths": 0,
      "kills": {
        "hunter": 16,
        "smoker": 15,
        "boomer": 12,
        "charger": 17,
        "jockey": 20,
        "spitter": 11,
        "si": 91,
        "common": 495,
        "tank": 7,
        "total": 593
      },
      "tankDmg": 30804
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      50.71
    ],
    "hs": [
      4.17
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 3,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 1
      }
    ],
    "throwables": [
      {
        "m": 3,
        "p": 5,
        "b": 1
      }
    ],
    "teamKills": {
      "boomers": 12,
      "smokers": 15,
      "hunters": 16,
      "jockeys": 20,
      "chargers": 17,
      "spitters": 11,
      "totalSI": 91,
      "siMin": 10.58892,
      "tanks": 7,
      "tankMin": 0.814532,
      "commons": 495,
      "ciMin": 57.599071
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "08:35.63"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261207-131229-c10m2_drainage/auto-20261207-131229-c10m2_drainage.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261207-131229-c10m2_drainage/auto-20261207-131229-c10m2_drainage.dem",
  "id": 119,
  "recorded": "2026-12-07 13:12:29"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Louis",
    "Francis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "02:43.86",
  "siMin": 7.323025,
  "date": "2026-12-07",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 57.76,
      "hs": 6.73,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "02:43.86",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      57.76
    ],
    "hs": [
      6.73
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 2,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 1,
      "smokers": 4,
      "hunters": 3,
      "jockeys": 6,
      "chargers": 4,
      "spitters": 2,
      "totalSI": 20,
      "siMin": 7.323025,
      "tanks": 1,
      "tankMin": 0.366151,
      "commons": 136,
      "ciMin": 49.796569
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "02:43.86"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 120,
  "recorded": "2026-12-07 13:28:37"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Louis",
    "Francis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "01:49.90",
  "siMin": 4.913556,
  "date": "2026-12-07",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 55.66,
      "hs": 4.21,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "01:49.90",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      55.66
    ],
    "hs": [
      4.21
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 1,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 2,
      "smokers": 1,
      "hunters": 1,
      "jockeys": 2,
      "chargers": 2,
      "spitters": 1,
      "totalSI": 9,
      "siMin": 4.913556,
      "tanks": 1,
      "tankMin": 0.54595,
      "commons": 100,
      "ciMin": 54.595073
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "01:49.90"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 121,
  "recorded": "2026-12-07 13:03:08"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Louis",
    "Francis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "04:56.70",
  "siMin": 8.291201,
  "date": "2026-12-07",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 50.65,
      "hs": 5.96,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "04:56.70",
      "deaths": 0,
      "kills": {
        "hunter": 6,
        "smoker": 7,
        "boomer": 6,
        "charger": 8,
        "jockey": 8,
        "spitter": 6,
        "si": 41,
        "common": 285,
        "tank": 3,
        "total": 329
      },
      "tankDmg": 14727
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      50.65
    ],
    "hs": [
      5.96
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 1,
        "p": 3,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 6,
      "smokers": 7,
      "hunters": 6,
      "jockeys": 8,
      "chargers": 8,
      "spitters": 6,
      "totalSI": 41,
      "siMin": 8.291201,
      "tanks": 3,
      "tankMin": 0.606673,
      "commons": 285,
      "ciMin": 57.63396
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "04:56.70"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261207-130545-c10m2_drainage/auto-20261207-130545-c10m2_drainage.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261207-130545-c10m2_drainage/auto-20261207-130545-c10m2_drainage.dem",
  "id": 122,
  "recorded": "2026-12-07 13:05:45"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Louis",
    "Francis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "05:57.13",
  "siMin": 8.064214,
  "date": "2026-12-07",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 54.92,
      "hs": 5.27,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "05:57.13",
      "deaths": 0,
      "kills": {
        "hunter": 8,
        "smoker": 8,
        "boomer": 9,
        "charger": 10,
        "jockey": 7,
        "spitter": 6,
        "si": 48,
        "common": 337,
        "tank": 4,
        "total": 389
      },
      "tankDmg": 16000
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      54.92
    ],
    "hs": [
      5.27
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 1,
        "p": 5,
        "b": 1
      }
    ],
    "teamKills": {
      "boomers": 9,
      "smokers": 8,
      "hunters": 8,
      "jockeys": 7,
      "chargers": 10,
      "spitters": 6,
      "totalSI": 48,
      "siMin": 8.064214,
      "tanks": 4,
      "tankMin": 0.672017,
      "commons": 337,
      "ciMin": 56.617504
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "05:57.13"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261207-125355-c10m2_drainage/auto-20261207-125355-c10m2_drainage.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261207-125355-c10m2_drainage/auto-20261207-125355-c10m2_drainage.dem",
  "id": 123,
  "recorded": "2026-12-07 12:53:55"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Louis",
    "Francis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "01:40.13",
  "siMin": 6.591209,
  "date": "2026-12-07",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 54.43,
      "hs": 5.2,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "01:40.13",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      54.43
    ],
    "hs": [
      5.2
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 1,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 1,
      "smokers": 2,
      "hunters": 2,
      "jockeys": 2,
      "chargers": 2,
      "spitters": 2,
      "totalSI": 11,
      "siMin": 6.591209,
      "tanks": 1,
      "tankMin": 0.5992,
      "commons": 100,
      "ciMin": 59.920089
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "01:40.13"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 124,
  "recorded": "2026-12-07 13:00:47"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Louis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "02:45.30",
  "siMin": 6.533573,
  "date": "2026-12-07",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 56.26,
      "hs": 4.24,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "02:45.30",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      56.26
    ],
    "hs": [
      4.24
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 2,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 2,
      "smokers": 2,
      "hunters": 3,
      "jockeys": 3,
      "chargers": 5,
      "spitters": 3,
      "totalSI": 18,
      "siMin": 6.533573,
      "tanks": 2,
      "tankMin": 0.725952,
      "commons": 144,
      "ciMin": 52.268585
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "02:45.30"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 125,
  "recorded": "2026-12-07 12:33:50"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Louis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "01:21.00",
  "siMin": 5.185184,
  "date": "2026-12-07",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 49.12,
      "hs": 3.86,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "01:21.00",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      49.12
    ],
    "hs": [
      3.86
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 1,
      "smokers": 2,
      "hunters": 1,
      "jockeys": 1,
      "chargers": 1,
      "spitters": 1,
      "totalSI": 7,
      "siMin": 5.185184,
      "tanks": 0,
      "tankMin": 0,
      "commons": 74,
      "ciMin": 54.814815
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "01:21.00"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 126,
  "recorded": "2026-12-07 12:37:37"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Louis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "00:07.96",
  "siMin": 7.531488,
  "date": "2026-12-07",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 0,
      "tank": 0,
      "acc": 41.67,
      "hs": 8.33,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "00:07.96",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      0
    ],
    "tank": [
      0
    ],
    "acc": [
      41.67
    ],
    "hs": [
      8.33
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 0,
      "smokers": 0,
      "hunters": 0,
      "jockeys": 1,
      "chargers": 0,
      "spitters": 0,
      "totalSI": 1,
      "siMin": 7.531488,
      "tanks": 0,
      "tankMin": 0,
      "commons": 0,
      "ciMin": 0
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "00:07.96"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 127,
  "recorded": "2026-12-07 12:25:35"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Louis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "06:09.53",
  "siMin": 8.443078,
  "date": "2026-12-07",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 57.77,
      "hs": 5.58,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "06:09.53",
      "deaths": 0,
      "kills": {
        "hunter": 7,
        "smoker": 8,
        "boomer": 8,
        "charger": 10,
        "jockey": 11,
        "spitter": 8,
        "si": 52,
        "common": 333,
        "tank": 4,
        "total": 389
      },
      "tankDmg": 16000
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      57.77
    ],
    "hs": [
      5.58
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 2,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 1,
        "p": 5,
        "b": 2
      }
    ],
    "teamKills": {
      "boomers": 8,
      "smokers": 8,
      "hunters": 7,
      "jockeys": 11,
      "chargers": 10,
      "spitters": 8,
      "totalSI": 52,
      "siMin": 8.443078,
      "tanks": 4,
      "tankMin": 0.649467,
      "commons": 333,
      "ciMin": 54.068176
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "06:09.53"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261207-122637-c10m2_drainage/auto-20261207-122637-c10m2_drainage.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261207-122637-c10m2_drainage/auto-20261207-122637-c10m2_drainage.dem",
  "id": 128,
  "recorded": "2026-12-07 12:26:37"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Louis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "02:11.70",
  "siMin": 6.833709,
  "date": "2026-12-07",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 56.99,
      "hs": 6.33,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "02:11.70",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      56.99
    ],
    "hs": [
      6.33
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 1,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 2,
      "smokers": 4,
      "hunters": 3,
      "jockeys": 2,
      "chargers": 2,
      "spitters": 2,
      "totalSI": 15,
      "siMin": 6.833709,
      "tanks": 1,
      "tankMin": 0.45558,
      "commons": 108,
      "ciMin": 49.202709
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "02:11.70"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 129,
  "recorded": "2026-12-07 12:02:08"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Louis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "06:13.90",
  "siMin": 8.665417,
  "date": "2026-12-07",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 53.54,
      "hs": 5.4,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "06:13.90",
      "deaths": 0,
      "kills": {
        "hunter": 8,
        "smoker": 8,
        "boomer": 9,
        "charger": 8,
        "jockey": 12,
        "spitter": 9,
        "si": 54,
        "common": 343,
        "tank": 4,
        "total": 401
      },
      "tankDmg": 16000
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      53.54
    ],
    "hs": [
      5.4
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 1,
        "p": 5,
        "b": 2
      }
    ],
    "teamKills": {
      "boomers": 9,
      "smokers": 8,
      "hunters": 8,
      "jockeys": 12,
      "chargers": 8,
      "spitters": 9,
      "totalSI": 54,
      "siMin": 8.665417,
      "tanks": 4,
      "tankMin": 0.641882,
      "commons": 343,
      "ciMin": 55.04145
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "06:13.90"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261207-121723-c10m2_drainage/auto-20261207-121723-c10m2_drainage.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261207-121723-c10m2_drainage/auto-20261207-121723-c10m2_drainage.dem",
  "id": 130,
  "recorded": "2026-12-07 12:17:23"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Louis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "02:27.29",
  "siMin": 6.517312,
  "date": "2026-12-07",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 56.43,
      "hs": 5.45,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "02:27.29",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      56.43
    ],
    "hs": [
      5.45
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 2,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 2,
      "smokers": 2,
      "hunters": 4,
      "jockeys": 2,
      "chargers": 3,
      "spitters": 3,
      "totalSI": 16,
      "siMin": 6.517312,
      "tanks": 1,
      "tankMin": 0.407332,
      "commons": 128,
      "ciMin": 52.1385
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "02:27.29"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 131,
  "recorded": "2026-12-07 11:58:57"
},
{
  "map": "c5m4_quarter",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "server": "[CSS] Nanjing 1",
  "time": "103:06.30",
  "siMin": 12.366034,
  "date": "2026-12-07",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "酸黄瓜",
      "steam": "76561198654955702",
      "si": 21,
      "ci": 29,
      "tank": 25,
      "acc": 42.08,
      "hs": 2.7,
      "ffGiven": 18,
      "ffTaken": 13,
      "alive": "103:06.30",
      "deaths": 0,
      "kills": {
        "hunter": 53,
        "smoker": 41,
        "boomer": 23,
        "charger": 57,
        "jockey": 57,
        "spitter": 39,
        "si": 270,
        "common": 2617,
        "tank": 93,
        "total": 2980
      },
      "tankDmg": 299290
    },
    {
      "name": "zhizhu",
      "steam": "76561199284158924",
      "si": 22,
      "ci": 30,
      "tank": 35,
      "acc": 53.13,
      "hs": 2.99,
      "ffGiven": 4,
      "ffTaken": 12,
      "alive": "102:41.93",
      "deaths": 1,
      "kills": {
        "hunter": 33,
        "smoker": 38,
        "boomer": 31,
        "charger": 54,
        "jockey": 74,
        "spitter": 50,
        "si": 280,
        "common": 2666,
        "tank": 122,
        "total": 3068
      },
      "tankDmg": 430106
    },
    {
      "name": "Eternity",
      "steam": "76561198804785099",
      "si": 41,
      "ci": 25,
      "tank": 25,
      "acc": 51.74,
      "hs": 4.18,
      "ffGiven": 9,
      "ffTaken": 34,
      "alive": "89:14.73",
      "deaths": 2,
      "aliveFinal": "100:02.73",
      "kills": {
        "hunter": 77,
        "smoker": 161,
        "boomer": 37,
        "charger": 69,
        "jockey": 106,
        "spitter": 73,
        "si": 523,
        "common": 2238,
        "tank": 54,
        "total": 2815
      },
      "tankDmg": 302967
    },
    {
      "name": "夜晚的星空",
      "steam": "76561198735231780",
      "si": 16,
      "ci": 16,
      "tank": 15,
      "acc": 24.12,
      "hs": 1.5,
      "ffGiven": 37,
      "ffTaken": 9,
      "alive": "102:59.87",
      "deaths": 1,
      "kills": {
        "hunter": 38,
        "smoker": 34,
        "boomer": 49,
        "charger": 28,
        "jockey": 31,
        "spitter": 22,
        "si": 202,
        "common": 1400,
        "tank": 35,
        "total": 1637
      },
      "tankDmg": 179366
    }
  ],
  "stats": {
    "si": [
      21,
      22,
      41,
      16
    ],
    "ci": [
      29,
      30,
      25,
      16
    ],
    "tank": [
      25,
      35,
      25,
      15
    ],
    "acc": [
      42.08,
      53.13,
      51.74,
      24.12
    ],
    "hs": [
      2.7,
      2.99,
      4.18,
      1.5
    ],
    "ffGiven": [
      18,
      4,
      9,
      37
    ],
    "ffTaken": [
      13,
      12,
      34,
      9
    ],
    "med": [
      {
        "kits": 1,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 2
      },
      {
        "kits": 1,
        "pills": 2,
        "defibs": 0,
        "defibUsed": 1,
        "adr": 1
      },
      {
        "kits": 5,
        "pills": 1,
        "defibs": 1,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 2,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 4,
        "p": 1,
        "b": 0
      },
      {
        "m": 2,
        "p": 2,
        "b": 1
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 1,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 140,
      "smokers": 274,
      "hunters": 201,
      "jockeys": 268,
      "chargers": 208,
      "spitters": 184,
      "totalSI": 1275,
      "siMin": 12.366034,
      "tanks": 304,
      "tankMin": 2.94845,
      "commons": 8921,
      "ciMin": 86.523445
    },
    "timeAlive": {
      "full": "103:06.30",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 4,
      "reconnects": 0,
      "joins": 2,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "13:59.67",
          "steam": "U:1:1797391676",
          "name": "符炫",
          "action": "leave"
        },
        {
          "time": "16:04.93",
          "steam": "U:1:1797391676",
          "name": "符炫",
          "action": "join"
        },
        {
          "time": "22:39.67",
          "steam": "U:1:451105207",
          "name": "No_Name_NoNa",
          "action": "leave"
        },
        {
          "time": "42:13.47",
          "steam": "U:1:1797391676",
          "name": "符炫",
          "action": "leave"
        },
        {
          "time": "83:54.93",
          "steam": "U:1:303404394",
          "name": "Myr",
          "action": "join"
        },
        {
          "time": "86:23.57",
          "steam": "U:1:303404394",
          "name": "Myr",
          "action": "leave"
        }
      ]
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261207-223839-c5m4_quarter/auto-20261207-223839-c5m4_quarter.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261207-223839-c5m4_quarter/auto-20261207-223839-c5m4_quarter.dem",
  "id": 132,
  "recorded": "2026-12-07 22:38:39"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Louis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "02:46.86",
  "siMin": 6.472232,
  "date": "2026-12-07",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 60.65,
      "hs": 5.48,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "02:46.86",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      60.65
    ],
    "hs": [
      5.48
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 2,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 2,
      "smokers": 3,
      "hunters": 4,
      "jockeys": 2,
      "chargers": 5,
      "spitters": 2,
      "totalSI": 18,
      "siMin": 6.472232,
      "tanks": 2,
      "tankMin": 0.719136,
      "commons": 149,
      "ciMin": 53.575702
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "02:46.86"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 133,
  "recorded": "2026-12-07 11:47:37"
},
{
  "map": "c10m2_drainage",
  "category": "solo",
  "bots": [
    "Francis",
    "Louis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "05:31.46",
  "siMin": 8.688655,
  "date": "2026-12-07",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 54.77,
      "hs": 4.14,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "05:31.46",
      "deaths": 0,
      "kills": {
        "hunter": 8,
        "smoker": 12,
        "boomer": 7,
        "charger": 8,
        "jockey": 7,
        "spitter": 6,
        "si": 48,
        "common": 298,
        "tank": 4,
        "total": 350
      },
      "tankDmg": 16000
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      54.77
    ],
    "hs": [
      4.14
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 1,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 1,
        "p": 4,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 7,
      "smokers": 12,
      "hunters": 8,
      "jockeys": 7,
      "chargers": 8,
      "spitters": 6,
      "totalSI": 48,
      "siMin": 8.688655,
      "tanks": 4,
      "tankMin": 0.724054,
      "commons": 298,
      "ciMin": 53.94207
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "05:31.46"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261207-115231-c10m2_drainage/auto-20261207-115231-c10m2_drainage.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261207-115231-c10m2_drainage/auto-20261207-115231-c10m2_drainage.dem",
  "id": 134,
  "recorded": "2026-12-07 11:52:31"
},
{
  "map": "c5m4_quarter",
  "category": "full-team",
  "bots": [
    "Coach",
    "Rochelle",
    "Ellis"
  ],
  "botsAlive": [
    "Coach",
    "Rochelle",
    "Ellis"
  ],
  "server": "[CSS] Nanjing 1",
  "time": "00:12.29",
  "siMin": 0,
  "date": "2026-12-08",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "No_Name_NoNa",
      "steam": "76561198411370935",
      "si": 0,
      "ci": 0,
      "tank": 0,
      "acc": 0,
      "hs": 0,
      "ffGiven": 3,
      "ffTaken": 0,
      "alive": "00:12.29",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      0
    ],
    "ci": [
      0
    ],
    "tank": [
      0
    ],
    "acc": [
      0
    ],
    "hs": [
      0
    ],
    "ffGiven": [
      3
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 0,
      "smokers": 0,
      "hunters": 0,
      "jockeys": 0,
      "chargers": 0,
      "spitters": 0,
      "totalSI": 0,
      "siMin": 0,
      "tanks": 0,
      "tankMin": 0,
      "commons": 14,
      "ciMin": 68.292755
    },
    "timeAlive": {
      "full": "00:12.29",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 148,
  "recorded": "2026-12-08 13:14:46"
},
{
  "map": "c1m4_atrium",
  "category": "solo",
  "bots": [
    "Coach",
    "Rochelle",
    "Ellis"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 1",
  "time": "03:38.46",
  "siMin": 2.197131,
  "date": "2026-12-08",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "y星程",
      "steam": "76561199822355417",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 70,
      "hs": 11.25,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "03:38.46",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      70
    ],
    "hs": [
      11.25
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 1,
        "p": 1,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 1,
      "smokers": 1,
      "hunters": 0,
      "jockeys": 2,
      "chargers": 2,
      "spitters": 2,
      "totalSI": 8,
      "siMin": 2.197131,
      "tanks": 1,
      "tankMin": 0.274641,
      "commons": 57,
      "ciMin": 15.654561
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "03:38.46"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 149,
  "recorded": "2026-12-08 13:39:44"
},
{
  "map": "c1m4_atrium",
  "category": "solo",
  "bots": [
    "Ellis",
    "Rochelle",
    "Coach"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 1",
  "time": "01:33.76",
  "siMin": 2.559543,
  "date": "2026-12-08",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "y星程",
      "steam": "76561199822355417",
      "si": 100,
      "ci": 100,
      "tank": 0,
      "acc": 61.11,
      "hs": 12.5,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "01:33.76",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      0
    ],
    "acc": [
      61.11
    ],
    "hs": [
      12.5
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 0,
      "smokers": 0,
      "hunters": 1,
      "jockeys": 1,
      "chargers": 1,
      "spitters": 1,
      "totalSI": 4,
      "siMin": 2.559543,
      "tanks": 0,
      "tankMin": 0,
      "commons": 27,
      "ciMin": 17.276918
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "01:33.76"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 150,
  "recorded": "2026-12-08 14:16:04"
},
{
  "map": "c1m4_atrium",
  "category": "solo",
  "bots": [
    "Ellis",
    "Rochelle",
    "Coach"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 1",
  "time": "03:58.56",
  "siMin": 4.778538,
  "date": "2026-12-08",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "y星程",
      "steam": "76561199822355417",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 50,
      "hs": 2.5,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "03:58.56",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      50
    ],
    "hs": [
      2.5
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 1,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 2,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 1,
      "smokers": 3,
      "hunters": 2,
      "jockeys": 3,
      "chargers": 5,
      "spitters": 5,
      "totalSI": 19,
      "siMin": 4.778538,
      "tanks": 1,
      "tankMin": 0.251502,
      "commons": 83,
      "ciMin": 20.87467
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "03:58.56"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 151,
  "recorded": "2026-12-08 14:18:17"
},
{
  "map": "c1m4_atrium",
  "category": "solo",
  "bots": [
    "Coach",
    "Rochelle",
    "Ellis"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 1",
  "time": "00:51.20",
  "siMin": 1.171873,
  "date": "2026-12-08",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "y星程",
      "steam": "76561199822355417",
      "si": 100,
      "ci": 100,
      "tank": 0,
      "acc": 77.27,
      "hs": 22.73,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "00:51.20",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      0
    ],
    "acc": [
      77.27
    ],
    "hs": [
      22.73
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 0,
      "smokers": 0,
      "hunters": 1,
      "jockeys": 0,
      "chargers": 0,
      "spitters": 0,
      "totalSI": 1,
      "siMin": 1.171873,
      "tanks": 0,
      "tankMin": 0,
      "commons": 22,
      "ciMin": 25.781213
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "00:51.20"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 152,
  "recorded": "2026-12-08 13:38:40"
},
{
  "map": "c5m4_quarter",
  "category": "duo",
  "bots": [
    "Ellis",
    "Coach"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 1",
  "time": "01:34.66",
  "siMin": 5.070421,
  "date": "2026-12-08",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "No_Name_NoNa",
      "steam": "76561198411370935",
      "si": 75,
      "ci": 44,
      "tank": 87,
      "acc": 46.21,
      "hs": 3.79,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "01:34.66",
      "deaths": 0
    },
    {
      "name": "ff victim",
      "steam": "76561198617985078",
      "si": 25,
      "ci": 56,
      "tank": 13,
      "acc": 36.82,
      "hs": 3.64,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "01:34.66",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      75,
      25
    ],
    "ci": [
      44,
      56
    ],
    "tank": [
      87,
      13
    ],
    "acc": [
      46.21,
      36.82
    ],
    "hs": [
      3.79,
      3.64
    ],
    "ffGiven": [
      0,
      0
    ],
    "ffTaken": [
      0,
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 1
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 0,
      "smokers": 2,
      "hunters": 1,
      "jockeys": 1,
      "chargers": 2,
      "spitters": 2,
      "totalSI": 8,
      "siMin": 5.070421,
      "tanks": 1,
      "tankMin": 0.633802,
      "commons": 79,
      "ciMin": 50.070411
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "01:34.66",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 153,
  "recorded": "2026-12-08 15:18:52"
},
{
  "map": "c5m4_quarter",
  "category": "duo",
  "bots": [
    "Ellis",
    "Coach"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 1",
  "time": "05:33.80",
  "siMin": 7.729178,
  "date": "2026-12-08",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "No_Name_NoNa",
      "steam": "76561198411370935",
      "si": 35,
      "ci": 55,
      "tank": 43,
      "acc": 43.47,
      "hs": 3.78,
      "ffGiven": 1,
      "ffTaken": 0,
      "alive": "05:33.80",
      "deaths": 0
    },
    {
      "name": "ff victim",
      "steam": "76561198617985078",
      "si": 65,
      "ci": 45,
      "tank": 57,
      "acc": 42.08,
      "hs": 3.28,
      "ffGiven": 0,
      "ffTaken": 1,
      "alive": "5:28.23",
      "deaths": 1
    }
  ],
  "stats": {
    "si": [
      35,
      65
    ],
    "ci": [
      55,
      45
    ],
    "tank": [
      43,
      57
    ],
    "acc": [
      43.47,
      42.08
    ],
    "hs": [
      3.78,
      3.28
    ],
    "ffGiven": [
      1,
      0
    ],
    "ffTaken": [
      0,
      1
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 3,
      "smokers": 7,
      "hunters": 13,
      "jockeys": 7,
      "chargers": 7,
      "spitters": 6,
      "totalSI": 43,
      "siMin": 7.729178,
      "tanks": 4,
      "tankMin": 0.718993,
      "commons": 295,
      "ciMin": 53.025756
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "05:33.80",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 154,
  "recorded": "2026-12-08 15:21:12"
},
{
  "map": "c8m2_subway",
  "category": "duo",
  "bots": [
    "Francis",
    "Louis"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 1",
  "time": "07:01.50",
  "siMin": 9.395017,
  "date": "2026-12-08",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "No_Name_NoNa",
      "steam": "76561198411370935",
      "si": 53,
      "ci": 45,
      "tank": 48,
      "acc": 38.76,
      "hs": 3.73,
      "ffGiven": 1,
      "ffTaken": 0,
      "alive": "07:01.50",
      "deaths": 0
    },
    {
      "name": "ff victim",
      "steam": "76561198617985078",
      "si": 47,
      "ci": 54,
      "tank": 52,
      "acc": 52.44,
      "hs": 3.15,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "6:24.37",
      "deaths": 1
    }
  ],
  "stats": {
    "si": [
      53,
      47
    ],
    "ci": [
      45,
      54
    ],
    "tank": [
      48,
      52
    ],
    "acc": [
      38.76,
      52.44
    ],
    "hs": [
      3.73,
      3.15
    ],
    "ffGiven": [
      1,
      0
    ],
    "ffTaken": [
      0,
      0
    ],
    "med": [
      {
        "kits": 1,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 1,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 9,
      "smokers": 13,
      "hunters": 8,
      "jockeys": 15,
      "chargers": 12,
      "spitters": 9,
      "totalSI": 66,
      "siMin": 9.395017,
      "tanks": 5,
      "tankMin": 0.711743,
      "commons": 347,
      "ciMin": 49.395015
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "07:01.50",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 155,
  "recorded": "2026-12-08 15:46:22"
},
{
  "map": "c5m4_quarter",
  "category": "full-team",
  "bots": [
    "Ellis",
    "Coach"
  ],
  "botsAlive": [
    "Ellis",
    "Coach"
  ],
  "server": "[CSS] Nanjing 1",
  "time": "08:53.20",
  "siMin": 8.88972,
  "date": "2026-12-08",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "No_Name_NoNa",
      "steam": "76561198411370935",
      "si": 42,
      "ci": 30,
      "tank": 43,
      "acc": 36.13,
      "hs": 2.91,
      "ffGiven": 4,
      "ffTaken": 1,
      "alive": "08:53.20",
      "deaths": 0
    },
    {
      "name": "ff victim",
      "steam": "76561198617985078",
      "si": 48,
      "ci": 50,
      "tank": 47,
      "acc": 39.83,
      "hs": 3.5,
      "ffGiven": 5,
      "ffTaken": 2,
      "alive": "08:53.20",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      42,
      48
    ],
    "ci": [
      30,
      50
    ],
    "tank": [
      43,
      47
    ],
    "acc": [
      36.13,
      39.83
    ],
    "hs": [
      2.91,
      3.5
    ],
    "ffGiven": [
      4,
      5
    ],
    "ffTaken": [
      1,
      2
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 11,
      "smokers": 15,
      "hunters": 17,
      "jockeys": 14,
      "chargers": 11,
      "spitters": 11,
      "totalSI": 79,
      "siMin": 8.88972,
      "tanks": 8,
      "tankMin": 0.900224,
      "commons": 478,
      "ciMin": 53.788436
    },
    "timeAlive": {
      "full": "08:53.20",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 156,
  "recorded": "2026-12-08 15:08:48"
},
{
  "map": "c5m4_quarter",
  "category": "duo",
  "bots": [
    "Ellis",
    "Coach"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 1",
  "time": "14:21.63",
  "siMin": 11.211266,
  "date": "2026-12-08",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "No_Name_NoNa",
      "steam": "76561198411370935",
      "si": 53,
      "ci": 34,
      "tank": 49,
      "acc": 35.25,
      "hs": 2.22,
      "ffGiven": 0,
      "ffTaken": 4,
      "alive": "14:21.63",
      "deaths": 0,
      "kills": {
        "hunter": 18,
        "smoker": 30,
        "boomer": 7,
        "charger": 10,
        "jockey": 11,
        "spitter": 10,
        "si": 86,
        "common": 278,
        "tank": 4,
        "total": 368
      },
      "tankDmg": 30445
    },
    {
      "name": "ff victim",
      "steam": "76561198617985078",
      "si": 47,
      "ci": 66,
      "tank": 51,
      "acc": 40.18,
      "hs": 4.86,
      "ffGiven": 4,
      "ffTaken": 0,
      "alive": "14:21.63",
      "deaths": 0,
      "kills": {
        "hunter": 6,
        "smoker": 13,
        "boomer": 10,
        "charger": 16,
        "jockey": 20,
        "spitter": 10,
        "si": 75,
        "common": 550,
        "tank": 11,
        "total": 636
      },
      "tankDmg": 31150
    }
  ],
  "stats": {
    "si": [
      53,
      47
    ],
    "ci": [
      34,
      66
    ],
    "tank": [
      49,
      51
    ],
    "acc": [
      35.25,
      40.18
    ],
    "hs": [
      2.22,
      4.86
    ],
    "ffGiven": [
      0,
      4
    ],
    "ffTaken": [
      4,
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 1
      },
      {
        "m": 1,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 17,
      "smokers": 43,
      "hunters": 24,
      "jockeys": 31,
      "chargers": 26,
      "spitters": 20,
      "totalSI": 161,
      "siMin": 11.211266,
      "tanks": 15,
      "tankMin": 1.044527,
      "commons": 828,
      "ciMin": 57.657939
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "14:21.63",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261208-152750-c5m4_quarter/auto-20261208-152750-c5m4_quarter.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261208-152750-c5m4_quarter/auto-20261208-152750-c5m4_quarter.dem",
  "id": 157,
  "recorded": "2026-12-08 15:27:50"
},
{
  "map": "c1m4_atrium",
  "category": "solo",
  "bots": [
    "Coach",
    "Rochelle",
    "Ellis"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 1",
  "time": "00:55.96",
  "siMin": 0,
  "date": "2026-12-08",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "y星程",
      "steam": "76561199822355417",
      "si": 0,
      "ci": 100,
      "tank": 0,
      "acc": 48.28,
      "hs": 6.9,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "00:55.96",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      0
    ],
    "ci": [
      100
    ],
    "tank": [
      0
    ],
    "acc": [
      48.28
    ],
    "hs": [
      6.9
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 0,
      "smokers": 0,
      "hunters": 0,
      "jockeys": 0,
      "chargers": 0,
      "spitters": 0,
      "totalSI": 0,
      "siMin": 0,
      "tanks": 0,
      "tankMin": 0,
      "commons": 14,
      "ciMin": 15.008931
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "00:55.96"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 158,
  "recorded": "2026-12-08 13:37:33"
},
{
  "map": "c5m4_quarter",
  "category": "full-team",
  "bots": [
    "Ellis",
    "Coach"
  ],
  "botsAlive": [
    "Ellis",
    "Coach"
  ],
  "server": "[CSS] Nanjing 1",
  "time": "00:09.56",
  "siMin": 0,
  "date": "2026-12-08",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "No_Name_NoNa",
      "steam": "76561198411370935",
      "si": 0,
      "ci": 0,
      "tank": 0,
      "acc": 0,
      "hs": 0,
      "ffGiven": 2,
      "ffTaken": 0,
      "alive": "00:09.56",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      0
    ],
    "ci": [
      0
    ],
    "tank": [
      0
    ],
    "acc": [
      0
    ],
    "hs": [
      0
    ],
    "ffGiven": [
      2
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 0,
      "smokers": 0,
      "hunters": 0,
      "jockeys": 0,
      "chargers": 0,
      "spitters": 0,
      "totalSI": 0,
      "siMin": 0,
      "tanks": 0,
      "tankMin": 0,
      "commons": 15,
      "ciMin": 94.076644
    },
    "timeAlive": {
      "full": "00:09.56",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 1,
      "teamSwitches": 1,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "0:00.00",
          "steam": "U:1:657719350",
          "name": "ff victim",
          "action": "join"
        },
        {
          "time": "0:00.00",
          "steam": "U:1:657719350",
          "name": "ff victim",
          "action": "switch"
        }
      ]
    }
  },
  "id": 159,
  "recorded": "2026-12-08 15:04:55"
},
{
  "map": "c1m4_atrium",
  "category": "solo",
  "bots": [
    "Coach",
    "Rochelle",
    "Ellis"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 1",
  "time": "02:39.20",
  "siMin": 2.261305,
  "date": "2026-12-08",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "y星程",
      "steam": "76561199822355417",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 43.88,
      "hs": 3.06,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "02:39.20",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      43.88
    ],
    "hs": [
      3.06
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 1,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 0,
      "smokers": 1,
      "hunters": 1,
      "jockeys": 0,
      "chargers": 3,
      "spitters": 1,
      "totalSI": 6,
      "siMin": 2.261305,
      "tanks": 0,
      "tankMin": 0,
      "commons": 55,
      "ciMin": 20.728633
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "02:39.20"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 160,
  "recorded": "2026-12-08 13:31:44"
},
{
  "map": "c1m4_atrium",
  "category": "solo",
  "bots": [
    "Coach",
    "Rochelle",
    "Ellis"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 1",
  "time": "02:40.53",
  "siMin": 2.990031,
  "date": "2026-12-08",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "y星程",
      "steam": "76561199822355417",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 42.31,
      "hs": 6.73,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "02:40.53",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      42.31
    ],
    "hs": [
      6.73
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 0,
      "smokers": 2,
      "hunters": 1,
      "jockeys": 2,
      "chargers": 2,
      "spitters": 1,
      "totalSI": 8,
      "siMin": 2.990031,
      "tanks": 0,
      "tankMin": 0,
      "commons": 48,
      "ciMin": 17.940187
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "02:40.53"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 161,
  "recorded": "2026-12-08 13:34:39"
},
{
  "map": "c1m4_atrium",
  "category": "solo",
  "bots": [
    "Coach",
    "Rochelle",
    "Ellis"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 1",
  "time": "01:37.53",
  "siMin": 0.615174,
  "date": "2026-12-08",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "y星程",
      "steam": "76561199822355417",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 53.45,
      "hs": 3.45,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "01:37.53",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      53.45
    ],
    "hs": [
      3.45
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 0,
      "smokers": 0,
      "hunters": 0,
      "jockeys": 0,
      "chargers": 1,
      "spitters": 0,
      "totalSI": 1,
      "siMin": 0.615174,
      "tanks": 0,
      "tankMin": 0,
      "commons": 30,
      "ciMin": 18.45523
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "01:37.53"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 162,
  "recorded": "2026-12-08 13:28:39"
},
{
  "map": "c1m4_atrium",
  "category": "solo",
  "bots": [
    "Coach",
    "Rochelle",
    "Ellis"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 1",
  "time": "00:36.13",
  "siMin": 0,
  "date": "2026-12-08",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "y星程",
      "steam": "76561199822355417",
      "si": 0,
      "ci": 100,
      "tank": 0,
      "acc": 6.67,
      "hs": 0,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "00:36.13",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      0
    ],
    "ci": [
      100
    ],
    "tank": [
      0
    ],
    "acc": [
      6.67
    ],
    "hs": [
      0
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 0,
      "smokers": 0,
      "hunters": 0,
      "jockeys": 0,
      "chargers": 0,
      "spitters": 0,
      "totalSI": 0,
      "siMin": 0,
      "tanks": 0,
      "tankMin": 0,
      "commons": 1,
      "ciMin": 1.660515
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "00:36.13"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 163,
  "recorded": "2026-12-08 13:30:55"
},
{
  "map": "c5m4_quarter",
  "category": "full-team",
  "bots": [
    "Coach",
    "Rochelle",
    "Ellis"
  ],
  "botsAlive": [
    "Coach",
    "Rochelle",
    "Ellis"
  ],
  "server": "[CSS] Nanjing 1",
  "time": "00:17.70",
  "siMin": 0,
  "date": "2026-12-08",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "No_Name_NoNa",
      "steam": "76561198411370935",
      "si": 0,
      "ci": 0,
      "tank": 0,
      "acc": 0,
      "hs": 0,
      "ffGiven": 3,
      "ffTaken": 0,
      "alive": "00:17.70",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      0
    ],
    "ci": [
      0
    ],
    "tank": [
      0
    ],
    "acc": [
      0
    ],
    "hs": [
      0
    ],
    "ffGiven": [
      3
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 0,
      "smokers": 0,
      "hunters": 0,
      "jockeys": 0,
      "chargers": 0,
      "spitters": 0,
      "totalSI": 0,
      "siMin": 0,
      "tanks": 0,
      "tankMin": 0,
      "commons": 28,
      "ciMin": 94.915191
    },
    "timeAlive": {
      "full": "00:17.70",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 164,
  "recorded": "2026-12-08 13:14:17"
},
{
  "map": "c9m2_lots",
  "category": "solo",
  "bots": [
    "Zoey",
    "Louis",
    "Francis"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "00:49.43",
  "siMin": 3.641266,
  "date": "2026-12-08",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 43.36,
      "hs": 4.42,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "00:49.43",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      43.36
    ],
    "hs": [
      4.42
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 2,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 1,
      "smokers": 1,
      "hunters": 1,
      "jockeys": 0,
      "chargers": 0,
      "spitters": 0,
      "totalSI": 3,
      "siMin": 3.641266,
      "tanks": 0,
      "tankMin": 0,
      "commons": 50,
      "ciMin": 60.687778
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "00:49.43"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 165,
  "recorded": "2026-12-08 18:50:31"
},
{
  "map": "c9m2_lots",
  "category": "solo",
  "bots": [
    "Zoey",
    "Louis",
    "Francis"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "02:37.46",
  "siMin": 4.953429,
  "date": "2026-12-08",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 55.41,
      "hs": 5.1,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "02:37.46",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      55.41
    ],
    "hs": [
      5.1
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 2,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 3,
      "smokers": 2,
      "hunters": 4,
      "jockeys": 1,
      "chargers": 1,
      "spitters": 2,
      "totalSI": 13,
      "siMin": 4.953429,
      "tanks": 1,
      "tankMin": 0.381033,
      "commons": 147,
      "ciMin": 56.011852
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "02:37.46"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 1,
      "teamSwitches": 6,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "1:49.90",
          "steam": "U:1:1517809199",
          "name": "长跑跑不动",
          "action": "join"
        },
        {
          "time": "1:49.90",
          "steam": "U:1:1517809199",
          "name": "长跑跑不动",
          "action": "switch"
        },
        {
          "time": "1:50.47",
          "steam": "U:1:1517809199",
          "name": "长跑跑不动",
          "action": "switch"
        },
        {
          "time": "2:37.47",
          "steam": "U:1:451105207",
          "name": "No_Name_NoNa",
          "action": "switch"
        },
        {
          "time": "2:37.47",
          "steam": "U:1:1517809199",
          "name": "长跑跑不动",
          "action": "switch"
        },
        {
          "time": "2:39.47",
          "steam": "U:1:1517809199",
          "name": "长跑跑不动",
          "action": "switch"
        },
        {
          "time": "2:39.47",
          "steam": "U:1:451105207",
          "name": "No_Name_NoNa",
          "action": "switch"
        }
      ]
    }
  },
  "id": 166,
  "recorded": "2026-12-08 19:14:22"
},
{
  "map": "c9m2_lots",
  "category": "solo",
  "bots": [
    "Zoey",
    "Louis",
    "Francis"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "07:24.63",
  "siMin": 8.636327,
  "date": "2026-12-08",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 46.37,
      "hs": 6.55,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "07:24.63",
      "deaths": 0,
      "kills": {
        "hunter": 11,
        "smoker": 7,
        "boomer": 11,
        "charger": 13,
        "jockey": 15,
        "spitter": 7,
        "si": 64,
        "common": 406,
        "tank": 5,
        "total": 475
      },
      "tankDmg": 24588
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      46.37
    ],
    "hs": [
      6.55
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 2,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 3,
        "p": 2,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 11,
      "smokers": 7,
      "hunters": 11,
      "jockeys": 15,
      "chargers": 13,
      "spitters": 7,
      "totalSI": 64,
      "siMin": 8.636327,
      "tanks": 5,
      "tankMin": 0.674713,
      "commons": 406,
      "ciMin": 54.786701
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "07:24.63"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 2,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "7:24.63",
          "steam": "U:1:451105207",
          "name": "No_Name_NoNa",
          "action": "switch"
        },
        {
          "time": "7:26.70",
          "steam": "U:1:451105207",
          "name": "No_Name_NoNa",
          "action": "switch"
        }
      ]
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261208-191829-c9m2_lots/auto-20261208-191829-c9m2_lots.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261208-191829-c9m2_lots/auto-20261208-191829-c9m2_lots.dem",
  "id": 167,
  "recorded": "2026-12-08 19:18:29"
},
{
  "map": "c14m1_junkyard",
  "category": "solo",
  "bots": [
    "Zoey",
    "Louis",
    "Francis"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "04:13.20",
  "siMin": 4.502369,
  "date": "2026-12-08",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 57.78,
      "hs": 15.27,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "04:13.20",
      "deaths": 0,
      "kills": {
        "hunter": 4,
        "smoker": 2,
        "boomer": 3,
        "charger": 5,
        "jockey": 1,
        "spitter": 4,
        "si": 19,
        "common": 218,
        "tank": 3,
        "total": 240
      },
      "tankDmg": 11900
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      57.78
    ],
    "hs": [
      15.27
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 2,
        "pills": 2,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 5,
        "p": 1,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 3,
      "smokers": 2,
      "hunters": 4,
      "jockeys": 1,
      "chargers": 5,
      "spitters": 4,
      "totalSI": 19,
      "siMin": 4.502369,
      "tanks": 3,
      "tankMin": 0.7109,
      "commons": 218,
      "ciMin": 51.658763
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "04:13.20"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 4,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "4:13.20",
          "steam": "U:1:451105207",
          "name": "No_Name_NoNa",
          "action": "switch"
        },
        {
          "time": "4:13.20",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "switch"
        },
        {
          "time": "4:15.20",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "switch"
        },
        {
          "time": "4:15.20",
          "steam": "U:1:451105207",
          "name": "No_Name_NoNa",
          "action": "switch"
        }
      ]
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261208-195441-c14m1_junkyard/auto-20261208-195441-c14m1_junkyard.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261208-195441-c14m1_junkyard/auto-20261208-195441-c14m1_junkyard.dem",
  "id": 168,
  "recorded": "2026-12-08 19:54:41"
},
{
  "map": "c14m1_junkyard",
  "category": "solo",
  "bots": [
    "Zoey",
    "Louis",
    "Francis"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "01:36.43",
  "siMin": 2.488766,
  "date": "2026-12-08",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 61.36,
      "hs": 9.85,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "01:36.43",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      61.36
    ],
    "hs": [
      9.85
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 1,
        "p": 1,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 1,
      "smokers": 0,
      "hunters": 1,
      "jockeys": 1,
      "chargers": 1,
      "spitters": 0,
      "totalSI": 4,
      "siMin": 2.488766,
      "tanks": 0,
      "tankMin": 0,
      "commons": 88,
      "ciMin": 54.752861
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "01:36.43"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 4,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "1:36.43",
          "steam": "U:1:451105207",
          "name": "No_Name_NoNa",
          "action": "switch"
        },
        {
          "time": "1:36.43",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "switch"
        },
        {
          "time": "1:38.50",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "switch"
        },
        {
          "time": "1:38.50",
          "steam": "U:1:451105207",
          "name": "No_Name_NoNa",
          "action": "switch"
        }
      ]
    }
  },
  "id": 169,
  "recorded": "2026-12-08 19:59:32"
},
{
  "map": "c14m1_junkyard",
  "category": "solo",
  "bots": [
    "Louis",
    "Francis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "04:46.86",
  "siMin": 5.438066,
  "date": "2026-12-08",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 58.23,
      "hs": 10.98,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "04:46.86",
      "deaths": 0,
      "kills": {
        "hunter": 4,
        "smoker": 6,
        "boomer": 3,
        "charger": 5,
        "jockey": 5,
        "spitter": 3,
        "si": 26,
        "common": 277,
        "tank": 3,
        "total": 306
      },
      "tankDmg": 12000
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      58.23
    ],
    "hs": [
      10.98
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 2,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 6,
        "p": 2,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 3,
      "smokers": 6,
      "hunters": 4,
      "jockeys": 5,
      "chargers": 5,
      "spitters": 3,
      "totalSI": 26,
      "siMin": 5.438066,
      "tanks": 3,
      "tankMin": 0.627469,
      "commons": 277,
      "ciMin": 57.936321
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "04:46.86"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 1,
      "teamSwitches": 8,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "3:42.13",
          "steam": "U:1:1845222596",
          "name": "爆刘继芬",
          "action": "join"
        },
        {
          "time": "3:42.13",
          "steam": "U:1:1845222596",
          "name": "爆刘继芬",
          "action": "switch"
        },
        {
          "time": "3:54.87",
          "steam": "U:1:1845222596",
          "name": "爆刘继芬",
          "action": "switch"
        },
        {
          "time": "4:46.87",
          "steam": "U:1:451105207",
          "name": "No_Name_NoNa",
          "action": "switch"
        },
        {
          "time": "4:46.87",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "switch"
        },
        {
          "time": "4:46.87",
          "steam": "U:1:1845222596",
          "name": "爆刘继芬",
          "action": "switch"
        },
        {
          "time": "4:48.90",
          "steam": "U:1:1845222596",
          "name": "爆刘继芬",
          "action": "switch"
        },
        {
          "time": "4:48.90",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "switch"
        },
        {
          "time": "4:48.90",
          "steam": "U:1:451105207",
          "name": "No_Name_NoNa",
          "action": "switch"
        }
      ]
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261208-200144-c14m1_junkyard/auto-20261208-200144-c14m1_junkyard.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261208-200144-c14m1_junkyard/auto-20261208-200144-c14m1_junkyard.dem",
  "id": 170,
  "recorded": "2026-12-08 20:01:44"
},
{
  "map": "c14m1_junkyard",
  "category": "solo",
  "bots": [
    "Louis",
    "Francis",
    "Zoey"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "11:28.86",
  "siMin": 5.574373,
  "date": "2026-12-08",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 65.79,
      "hs": 11.71,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "11:28.86",
      "deaths": 0,
      "kills": {
        "hunter": 13,
        "smoker": 11,
        "boomer": 10,
        "charger": 9,
        "jockey": 12,
        "spitter": 9,
        "si": 64,
        "common": 522,
        "tank": 9,
        "total": 595
      },
      "tankDmg": 33991
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      65.79
    ],
    "hs": [
      11.71
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 5,
        "pills": 2,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 1
      }
    ],
    "throwables": [
      {
        "m": 8,
        "p": 5,
        "b": 1
      }
    ],
    "teamKills": {
      "boomers": 10,
      "smokers": 11,
      "hunters": 13,
      "jockeys": 12,
      "chargers": 9,
      "spitters": 9,
      "totalSI": 64,
      "siMin": 5.574373,
      "tanks": 9,
      "tankMin": 0.783896,
      "commons": 522,
      "ciMin": 45.46598
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "11:28.86"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 6,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "11:28.87",
          "steam": "U:1:451105207",
          "name": "No_Name_NoNa",
          "action": "switch"
        },
        {
          "time": "11:28.87",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "switch"
        },
        {
          "time": "11:28.87",
          "steam": "U:1:1845222596",
          "name": "爆刘继芬",
          "action": "switch"
        },
        {
          "time": "11:30.87",
          "steam": "U:1:1845222596",
          "name": "爆刘继芬",
          "action": "switch"
        },
        {
          "time": "11:30.87",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "switch"
        },
        {
          "time": "11:30.87",
          "steam": "U:1:451105207",
          "name": "No_Name_NoNa",
          "action": "switch"
        }
      ]
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261208-200707-c14m1_junkyard/auto-20261208-200707-c14m1_junkyard.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261208-200707-c14m1_junkyard/auto-20261208-200707-c14m1_junkyard.dem",
  "id": 171,
  "recorded": "2026-12-08 20:07:07"
},
{
  "map": "c8m4_interior",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "32:58.16",
  "siMin": 18.623304,
  "date": "2026-12-08",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "CSShost",
      "steam": "76561198369320985",
      "si": 19,
      "ci": 27,
      "tank": 30,
      "acc": 60.35,
      "hs": 12.01,
      "ffGiven": 7,
      "ffTaken": 18,
      "alive": "32:58.16",
      "deaths": 0,
      "kills": {
        "hunter": 17,
        "smoker": 21,
        "boomer": 17,
        "charger": 13,
        "jockey": 41,
        "spitter": 10,
        "si": 119,
        "common": 1021,
        "tank": 22,
        "total": 1162
      },
      "tankDmg": 93827
    },
    {
      "name": "No_Name_NoNa",
      "steam": "76561198411370935",
      "si": 25,
      "ci": 30,
      "tank": 24,
      "acc": 36,
      "hs": 2.39,
      "ffGiven": 7,
      "ffTaken": 8,
      "alive": "32:28.17",
      "deaths": 1,
      "kills": {
        "hunter": 25,
        "smoker": 41,
        "boomer": 16,
        "charger": 31,
        "jockey": 20,
        "spitter": 18,
        "si": 151,
        "common": 1126,
        "tank": 27,
        "total": 1304
      },
      "tankDmg": 75386
    },
    {
      "name": "无云",
      "steam": "76561199472908675",
      "si": 38,
      "ci": 23,
      "tank": 26,
      "acc": 47.38,
      "hs": 4.98,
      "ffGiven": 13,
      "ffTaken": 7,
      "alive": "31:53.33",
      "deaths": 1,
      "kills": {
        "hunter": 30,
        "smoker": 45,
        "boomer": 29,
        "charger": 32,
        "jockey": 61,
        "spitter": 34,
        "si": 231,
        "common": 863,
        "tank": 20,
        "total": 1114
      },
      "tankDmg": 80142
    },
    {
      "name": "爆刘继芬",
      "steam": "76561199805488324",
      "si": 18,
      "ci": 21,
      "tank": 20,
      "acc": 34.38,
      "hs": 3.79,
      "ffGiven": 14,
      "ffTaken": 8,
      "alive": "32:58.16",
      "deaths": 0,
      "kills": {
        "hunter": 21,
        "smoker": 21,
        "boomer": 9,
        "charger": 24,
        "jockey": 25,
        "spitter": 13,
        "si": 113,
        "common": 802,
        "tank": 8,
        "total": 923
      },
      "tankDmg": 61348
    }
  ],
  "stats": {
    "si": [
      19,
      25,
      38,
      18
    ],
    "ci": [
      27,
      30,
      23,
      21
    ],
    "tank": [
      30,
      24,
      26,
      20
    ],
    "acc": [
      60.35,
      36,
      47.38,
      34.38
    ],
    "hs": [
      12.01,
      2.39,
      4.98,
      3.79
    ],
    "ffGiven": [
      7,
      7,
      13,
      14
    ],
    "ffTaken": [
      18,
      8,
      7,
      8
    ],
    "med": [
      {
        "kits": 1,
        "pills": 6,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 2,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 8,
        "p": 0,
        "b": 22
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 1,
        "p": 1,
        "b": 1
      }
    ],
    "teamKills": {
      "boomers": 71,
      "smokers": 128,
      "hunters": 93,
      "jockeys": 147,
      "chargers": 100,
      "spitters": 75,
      "totalSI": 614,
      "siMin": 18.623304,
      "tanks": 77,
      "tankMin": 2.335495,
      "commons": 3812,
      "ciMin": 115.622207
    },
    "timeAlive": {
      "full": "32:58.16",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 1,
      "reconnects": 0,
      "joins": 3,
      "teamSwitches": 4,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "18:16.47",
          "steam": "U:1:1163919725",
          "name": "金毛",
          "action": "join"
        },
        {
          "time": "22:17.80",
          "steam": "U:1:1842269606",
          "name": "小龙虾",
          "action": "join"
        },
        {
          "time": "23:45.10",
          "steam": "U:1:1842269606",
          "name": "小龙虾",
          "action": "leave"
        },
        {
          "time": "28:04.37",
          "steam": "U:1:1747269814",
          "name": "求生小小生",
          "action": "join"
        },
        {
          "time": "32:58.17",
          "steam": "U:1:1747269814",
          "name": "求生小小生",
          "action": "switch"
        },
        {
          "time": "32:58.17",
          "steam": "U:1:1163919725",
          "name": "金毛",
          "action": "switch"
        },
        {
          "time": "33:00.20",
          "steam": "U:1:1163919725",
          "name": "金毛",
          "action": "switch"
        },
        {
          "time": "33:00.20",
          "steam": "U:1:1747269814",
          "name": "求生小小生",
          "action": "switch"
        }
      ]
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261208-202632-c8m4_interior/auto-20261208-202632-c8m4_interior.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261208-202632-c8m4_interior/auto-20261208-202632-c8m4_interior.dem",
  "id": 172,
  "recorded": "2026-12-08 20:26:32"
},
{
  "map": "c12m3_bridge",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "server": "[CSS] Nanjing 1",
  "time": "12:33.96",
  "siMin": 9.469912,
  "date": "2026-12-08",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "天蛙",
      "steam": "76561199082399836",
      "si": 39,
      "ci": 24,
      "tank": 34,
      "acc": 50,
      "hs": 2.67,
      "ffGiven": 3,
      "ffTaken": 12,
      "alive": "12:33.96",
      "deaths": 1
    },
    {
      "name": "Celester",
      "steam": "76561198708233956",
      "si": 6,
      "ci": 21,
      "tank": 20,
      "acc": 29.17,
      "hs": 1.75,
      "ffGiven": 8,
      "ffTaken": 0,
      "alive": "12:28.80",
      "deaths": 1
    },
    {
      "name": "Cxzstar",
      "steam": "76561198999242989",
      "si": 38,
      "ci": 27,
      "tank": 36,
      "acc": 42.35,
      "hs": 3.17,
      "ffGiven": 4,
      "ffTaken": 3,
      "alive": "12:33.96",
      "deaths": 0
    },
    {
      "name": "符炫",
      "steam": "76561199757657404",
      "si": 18,
      "ci": 28,
      "tank": 10,
      "acc": 37.66,
      "hs": 1.92,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "10:32.23",
      "deaths": 1
    }
  ],
  "stats": {
    "si": [
      39,
      6,
      38,
      18
    ],
    "ci": [
      24,
      21,
      27,
      28
    ],
    "tank": [
      34,
      20,
      36,
      10
    ],
    "acc": [
      50,
      29.17,
      42.35,
      37.66
    ],
    "hs": [
      2.67,
      1.75,
      3.17,
      1.92
    ],
    "ffGiven": [
      3,
      8,
      4,
      0
    ],
    "ffTaken": [
      12,
      0,
      3,
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 2,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 16,
      "smokers": 26,
      "hunters": 21,
      "jockeys": 21,
      "chargers": 17,
      "spitters": 18,
      "totalSI": 119,
      "siMin": 9.469912,
      "tanks": 12,
      "tankMin": 0.954949,
      "commons": 688,
      "ciMin": 54.750419
    },
    "timeAlive": {
      "full": "12:33.96",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 2,
      "reconnects": 0,
      "joins": 3,
      "teamSwitches": 4,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "1:45.37",
          "steam": "U:1:1842269606",
          "name": "小龙虾",
          "action": "join"
        },
        {
          "time": "3:38.20",
          "steam": "U:1:1842269606",
          "name": "小龙虾",
          "action": "leave"
        },
        {
          "time": "4:05.57",
          "steam": "U:1:489980887",
          "name": "Help! Smoker got me!",
          "action": "join"
        },
        {
          "time": "4:24.00",
          "steam": "U:1:489980887",
          "name": "Help! Smoker got me!",
          "action": "leave"
        },
        {
          "time": "11:27.30",
          "steam": "U:1:1747269814",
          "name": "求生小小生",
          "action": "join"
        },
        {
          "time": "12:33.97",
          "steam": "U:1:1747269814",
          "name": "求生小小生",
          "action": "switch"
        },
        {
          "time": "12:33.97",
          "steam": "U:1:1253119561",
          "name": "与小猫为伴",
          "action": "switch"
        },
        {
          "time": "12:36.07",
          "steam": "U:1:1747269814",
          "name": "求生小小生",
          "action": "switch"
        },
        {
          "time": "12:36.07",
          "steam": "U:1:1253119561",
          "name": "与小猫为伴",
          "action": "switch"
        }
      ]
    }
  },
  "id": 173,
  "recorded": "2026-12-08 20:48:47"
},
{
  "map": "c14m1_junkyard",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "server": "[CSS] Nanjing 1",
  "time": "15:45.50",
  "siMin": 6.726598,
  "date": "2026-12-08",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "天蛙",
      "steam": "76561199082399836",
      "si": 23,
      "ci": 31,
      "tank": 23,
      "acc": 28.3,
      "hs": 2.04,
      "ffGiven": 30,
      "ffTaken": 38,
      "alive": "15:45.50",
      "deaths": 0
    },
    {
      "name": "Celester",
      "steam": "76561198708233956",
      "si": 22,
      "ci": 14,
      "tank": 14,
      "acc": 43.52,
      "hs": 6.48,
      "ffGiven": 26,
      "ffTaken": 21,
      "alive": "13:02.40",
      "deaths": 2,
      "aliveFinal": "14:30.80"
    },
    {
      "name": "Cxzstar",
      "steam": "76561198999242989",
      "si": 25,
      "ci": 29,
      "tank": 38,
      "acc": 40.39,
      "hs": 3.98,
      "ffGiven": 9,
      "ffTaken": 29,
      "alive": "15:45.50",
      "deaths": 0
    },
    {
      "name": "符炫",
      "steam": "76561199757657404",
      "si": 31,
      "ci": 26,
      "tank": 25,
      "acc": 41.12,
      "hs": 3.67,
      "ffGiven": 54,
      "ffTaken": 31,
      "alive": "14:16.97",
      "deaths": 1
    }
  ],
  "stats": {
    "si": [
      23,
      22,
      25,
      31
    ],
    "ci": [
      31,
      14,
      29,
      26
    ],
    "tank": [
      23,
      14,
      38,
      25
    ],
    "acc": [
      28.3,
      43.52,
      40.39,
      41.12
    ],
    "hs": [
      2.04,
      6.48,
      3.98,
      3.67
    ],
    "ffGiven": [
      30,
      26,
      9,
      54
    ],
    "ffTaken": [
      38,
      21,
      29,
      31
    ],
    "med": [
      {
        "kits": 3,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 1,
        "defibs": 1,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 1
      },
      {
        "kits": 2,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 1,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 1,
        "p": 0,
        "b": 0
      },
      {
        "m": 1,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 1
      },
      {
        "m": 1,
        "p": 2,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 16,
      "smokers": 17,
      "hunters": 20,
      "jockeys": 18,
      "chargers": 17,
      "spitters": 18,
      "totalSI": 106,
      "siMin": 6.726598,
      "tanks": 17,
      "tankMin": 1.078794,
      "commons": 828,
      "ciMin": 52.543621
    },
    "timeAlive": {
      "full": "15:45.50",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 1,
      "reconnects": 0,
      "joins": 1,
      "teamSwitches": 3,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "1:26.87",
          "steam": "U:1:1122134108",
          "name": "天蛙",
          "action": "leave"
        },
        {
          "time": "1:41.57",
          "steam": "U:1:1122134108",
          "name": "天蛙",
          "action": "join"
        },
        {
          "time": "1:42.47",
          "steam": "U:1:1122134108",
          "name": "天蛙",
          "action": "switch"
        },
        {
          "time": "15:45.50",
          "steam": "U:1:1253119561",
          "name": "与小猫为伴",
          "action": "switch"
        },
        {
          "time": "15:47.60",
          "steam": "U:1:1253119561",
          "name": "与小猫为伴",
          "action": "switch"
        }
      ]
    }
  },
  "id": 174,
  "recorded": "2026-12-08 21:08:50"
},
{
  "map": "c9m1_alleys",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "17:11.63",
  "siMin": 11.86468,
  "date": "2026-12-08",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "符炫",
      "steam": "76561199757657404",
      "si": 24,
      "ci": 20,
      "tank": 33,
      "acc": 51.32,
      "hs": 3.84,
      "ffGiven": 6,
      "ffTaken": 0,
      "alive": "17:11.63",
      "deaths": 1
    },
    {
      "name": "求生小小生",
      "steam": "76561199707535542",
      "si": 23,
      "ci": 32,
      "tank": 19,
      "acc": 33.95,
      "hs": 2.03,
      "ffGiven": 4,
      "ffTaken": 3,
      "alive": "17:11.63",
      "deaths": 0
    },
    {
      "name": "No_Name_NoNa",
      "steam": "76561198411370935",
      "si": 24,
      "ci": 36,
      "tank": 22,
      "acc": 35.48,
      "hs": 2.07,
      "ffGiven": 0,
      "ffTaken": 3,
      "alive": "16:51.80",
      "deaths": 1
    },
    {
      "name": "爆刘继芬",
      "steam": "76561199805488324",
      "si": 30,
      "ci": 12,
      "tank": 26,
      "acc": 35.03,
      "hs": 3.52,
      "ffGiven": 3,
      "ffTaken": 7,
      "alive": "17:04.33",
      "deaths": 1
    }
  ],
  "stats": {
    "si": [
      24,
      23,
      24,
      30
    ],
    "ci": [
      20,
      32,
      36,
      12
    ],
    "tank": [
      33,
      19,
      22,
      26
    ],
    "acc": [
      51.32,
      33.95,
      35.48,
      35.03
    ],
    "hs": [
      3.84,
      2.03,
      2.07,
      3.52
    ],
    "ffGiven": [
      6,
      4,
      0,
      3
    ],
    "ffTaken": [
      0,
      3,
      3,
      7
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 1,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 1,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 23,
      "smokers": 48,
      "hunters": 39,
      "jockeys": 41,
      "chargers": 28,
      "spitters": 25,
      "totalSI": 204,
      "siMin": 11.86468,
      "tanks": 23,
      "tankMin": 1.337684,
      "commons": 1052,
      "ciMin": 61.184528
    },
    "timeAlive": {
      "full": "17:11.63",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 4,
      "reconnects": 0,
      "joins": 4,
      "teamSwitches": 6,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "1:07.13",
          "steam": "U:1:303404394",
          "name": "Myr",
          "action": "join"
        },
        {
          "time": "1:51.00",
          "steam": "U:1:857437884",
          "name": "Hamutaro",
          "action": "leave"
        },
        {
          "time": "2:12.47",
          "steam": "U:1:915114231",
          "name": "Ittōsai",
          "action": "join"
        },
        {
          "time": "2:22.77",
          "steam": "U:1:303404394",
          "name": "Myr",
          "action": "leave"
        },
        {
          "time": "2:25.40",
          "steam": "U:1:915114231",
          "name": "Ittōsai",
          "action": "leave"
        },
        {
          "time": "4:17.27",
          "steam": "U:1:1253119561",
          "name": "与小猫为伴",
          "action": "join"
        },
        {
          "time": "16:41.93",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "leave"
        },
        {
          "time": "17:03.13",
          "steam": "U:1:1280911098",
          "name": "闪光橘子皮",
          "action": "join"
        },
        {
          "time": "17:11.63",
          "steam": "U:1:409055257",
          "name": "Ada is tryin to be better",
          "action": "switch"
        },
        {
          "time": "17:11.63",
          "steam": "U:1:1253119561",
          "name": "与小猫为伴",
          "action": "switch"
        },
        {
          "time": "17:11.63",
          "steam": "U:1:1280911098",
          "name": "闪光橘子皮",
          "action": "switch"
        },
        {
          "time": "17:13.70",
          "steam": "U:1:1280911098",
          "name": "闪光橘子皮",
          "action": "switch"
        },
        {
          "time": "17:13.70",
          "steam": "U:1:1253119561",
          "name": "与小猫为伴",
          "action": "switch"
        },
        {
          "time": "17:13.70",
          "steam": "U:1:409055257",
          "name": "Ada is tryin to be better",
          "action": "switch"
        }
      ]
    }
  },
  "id": 175,
  "recorded": "2026-12-08 21:30:23"
},
{
  "map": "c7m3_port",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "16:25.96",
  "siMin": 9.432366,
  "date": "2026-12-08",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "求生小小生",
      "steam": "76561199707535542",
      "si": 21,
      "ci": 34,
      "tank": 28,
      "acc": 34.28,
      "hs": 2.91,
      "ffGiven": 2,
      "ffTaken": 2,
      "alive": "16:25.96",
      "deaths": 0
    },
    {
      "name": "No_Name_NoNa",
      "steam": "76561198411370935",
      "si": 8,
      "ci": 29,
      "tank": 25,
      "acc": 33.88,
      "hs": 2.79,
      "ffGiven": 0,
      "ffTaken": 2,
      "alive": "15:05.00",
      "deaths": 1
    },
    {
      "name": "无云",
      "steam": "76561199472908675",
      "si": 57,
      "ci": 23,
      "tank": 27,
      "acc": 52.54,
      "hs": 5.34,
      "ffGiven": 0,
      "ffTaken": 2,
      "alive": "16:25.96",
      "deaths": 0
    },
    {
      "name": "爆刘继芬",
      "steam": "76561199805488324",
      "si": 14,
      "ci": 14,
      "tank": 20,
      "acc": 29.55,
      "hs": 2.81,
      "ffGiven": 4,
      "ffTaken": 0,
      "alive": "16:25.96",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      21,
      8,
      57,
      14
    ],
    "ci": [
      34,
      29,
      23,
      14
    ],
    "tank": [
      28,
      25,
      27,
      20
    ],
    "acc": [
      34.28,
      33.88,
      52.54,
      29.55
    ],
    "hs": [
      2.91,
      2.79,
      5.34,
      2.81
    ],
    "ffGiven": [
      2,
      0,
      0,
      4
    ],
    "ffTaken": [
      2,
      2,
      2,
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 1,
        "b": 3
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 28,
      "smokers": 18,
      "hunters": 28,
      "jockeys": 30,
      "chargers": 26,
      "spitters": 25,
      "totalSI": 155,
      "siMin": 9.432366,
      "tanks": 14,
      "tankMin": 0.851955,
      "commons": 1045,
      "ciMin": 63.592407
    },
    "timeAlive": {
      "full": "16:25.96",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 2,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "16:25.97",
          "steam": "U:1:409055257",
          "name": "Ada is tryin to be better",
          "action": "switch"
        },
        {
          "time": "16:28.03",
          "steam": "U:1:409055257",
          "name": "Ada is tryin to be better",
          "action": "switch"
        }
      ]
    }
  },
  "id": 176,
  "recorded": "2026-12-08 21:07:21"
},
{
  "map": "c9m1_alleys",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "27:59.43",
  "siMin": 12.218405,
  "date": "2026-12-08",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 33,
      "ci": 19,
      "tank": 33,
      "acc": 51.22,
      "hs": 4.06,
      "ffGiven": 3,
      "ffTaken": 28,
      "alive": "27:59.43",
      "deaths": 1,
      "kills": {
        "hunter": 20,
        "smoker": 23,
        "boomer": 15,
        "charger": 26,
        "jockey": 16,
        "spitter": 13,
        "si": 113,
        "common": 423,
        "tank": 16,
        "total": 552
      },
      "tankDmg": 77825
    },
    {
      "name": "符炫",
      "steam": "76561199757657404",
      "si": 23,
      "ci": 13,
      "tank": 33,
      "acc": 50.27,
      "hs": 2.59,
      "ffGiven": 27,
      "ffTaken": 0,
      "alive": "27:59.43",
      "deaths": 0,
      "kills": {
        "hunter": 11,
        "smoker": 25,
        "boomer": 8,
        "charger": 15,
        "jockey": 10,
        "spitter": 9,
        "si": 78,
        "common": 289,
        "tank": 14,
        "total": 381
      },
      "tankDmg": 77063
    },
    {
      "name": "求生小小生",
      "steam": "76561199707535542",
      "si": 16,
      "ci": 31,
      "tank": 18,
      "acc": 34.28,
      "hs": 1.73,
      "ffGiven": 19,
      "ffTaken": 19,
      "alive": "27:59.43",
      "deaths": 0,
      "kills": {
        "hunter": 19,
        "smoker": 12,
        "boomer": 7,
        "charger": 4,
        "jockey": 4,
        "spitter": 8,
        "si": 54,
        "common": 677,
        "tank": 15,
        "total": 746
      },
      "tankDmg": 41702
    },
    {
      "name": "No_Name_NoNa",
      "steam": "76561198411370935",
      "si": 28,
      "ci": 36,
      "tank": 16,
      "acc": 35.24,
      "hs": 2.36,
      "ffGiven": 1,
      "ffTaken": 3,
      "alive": "27:59.43",
      "deaths": 0,
      "kills": {
        "hunter": 15,
        "smoker": 19,
        "boomer": 13,
        "charger": 12,
        "jockey": 27,
        "spitter": 11,
        "si": 97,
        "common": 796,
        "tank": 13,
        "total": 906
      },
      "tankDmg": 36966
    }
  ],
  "stats": {
    "si": [
      33,
      23,
      16,
      28
    ],
    "ci": [
      19,
      13,
      31,
      36
    ],
    "tank": [
      33,
      33,
      18,
      16
    ],
    "acc": [
      51.22,
      50.27,
      34.28,
      35.24
    ],
    "hs": [
      4.06,
      2.59,
      1.73,
      2.36
    ],
    "ffGiven": [
      3,
      27,
      19,
      1
    ],
    "ffTaken": [
      28,
      0,
      19,
      3
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 2,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 1,
        "p": 0,
        "b": 0
      },
      {
        "m": 1,
        "p": 0,
        "b": 0
      },
      {
        "m": 1,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 43,
      "smokers": 79,
      "hunters": 65,
      "jockeys": 57,
      "chargers": 57,
      "spitters": 41,
      "totalSI": 342,
      "siMin": 12.218405,
      "tanks": 58,
      "tankMin": 2.072127,
      "commons": 2185,
      "ciMin": 78.062034
    },
    "timeAlive": {
      "full": "27:59.43",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 4,
      "reconnects": 0,
      "joins": 2,
      "teamSwitches": 2,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "1:38.27",
          "steam": "U:1:1842269606",
          "name": "小龙虾",
          "action": "join"
        },
        {
          "time": "7:01.67",
          "steam": "U:1:333041428",
          "name": "調理農務系很有趣",
          "action": "join"
        },
        {
          "time": "10:11.83",
          "steam": "U:1:1845222596",
          "name": "爆刘继芬",
          "action": "leave"
        },
        {
          "time": "10:28.70",
          "steam": "U:1:1842269606",
          "name": "小龙虾",
          "action": "leave"
        },
        {
          "time": "16:59.40",
          "steam": "U:1:333041428",
          "name": "調理農務系很有趣",
          "action": "leave"
        },
        {
          "time": "22:22.00",
          "steam": "U:1:1280911098",
          "name": "闪光橘子皮",
          "action": "leave"
        },
        {
          "time": "27:59.43",
          "steam": "U:1:1253119561",
          "name": "与小猫为伴",
          "action": "switch"
        },
        {
          "time": "28:01.47",
          "steam": "U:1:1253119561",
          "name": "与小猫为伴",
          "action": "switch"
        }
      ]
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261208-215141-c9m1_alleys/auto-20261208-215141-c9m1_alleys.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261208-215141-c9m1_alleys/auto-20261208-215141-c9m1_alleys.dem",
  "id": 177,
  "recorded": "2026-12-08 21:51:41"
},
{
  "map": "c12m3_bridge",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "server": "[CSS] Nanjing 1",
  "time": "28:57.33",
  "siMin": 11.880274,
  "date": "2026-12-08",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "远洋 钻石湾",
      "steam": "76561198873643294",
      "si": 11,
      "ci": 30,
      "tank": 28,
      "acc": 36.64,
      "hs": 1.98,
      "ffGiven": 5,
      "ffTaken": 6,
      "alive": "28:57.33",
      "deaths": 0,
      "kills": {
        "hunter": 6,
        "smoker": 8,
        "boomer": 7,
        "charger": 6,
        "jockey": 3,
        "spitter": 7,
        "si": 37,
        "common": 646,
        "tank": 15,
        "total": 698
      },
      "tankDmg": 64900
    },
    {
      "name": "天蛙",
      "steam": "76561199082399836",
      "si": 39,
      "ci": 18,
      "tank": 22,
      "acc": 52.12,
      "hs": 4.69,
      "ffGiven": 15,
      "ffTaken": 2,
      "alive": "28:57.33",
      "deaths": 0,
      "kills": {
        "hunter": 13,
        "smoker": 35,
        "boomer": 18,
        "charger": 35,
        "jockey": 18,
        "spitter": 15,
        "si": 134,
        "common": 394,
        "tank": 14,
        "total": 542
      },
      "tankDmg": 49599
    },
    {
      "name": "Cxzstar",
      "steam": "76561198999242989",
      "si": 24,
      "ci": 25,
      "tank": 37,
      "acc": 47.57,
      "hs": 3.53,
      "ffGiven": 0,
      "ffTaken": 10,
      "alive": "28:57.33",
      "deaths": 0,
      "kills": {
        "hunter": 15,
        "smoker": 22,
        "boomer": 12,
        "charger": 12,
        "jockey": 11,
        "spitter": 11,
        "si": 83,
        "common": 536,
        "tank": 17,
        "total": 636
      },
      "tankDmg": 84160
    },
    {
      "name": "符炫",
      "steam": "76561199757657404",
      "si": 26,
      "ci": 27,
      "tank": 14,
      "acc": 42.33,
      "hs": 2.77,
      "ffGiven": 0,
      "ffTaken": 2,
      "alive": "28:57.33",
      "deaths": 0,
      "kills": {
        "hunter": 19,
        "smoker": 9,
        "boomer": 11,
        "charger": 20,
        "jockey": 15,
        "spitter": 16,
        "si": 90,
        "common": 586,
        "tank": 11,
        "total": 687
      },
      "tankDmg": 31654
    }
  ],
  "stats": {
    "si": [
      11,
      39,
      24,
      26
    ],
    "ci": [
      30,
      18,
      25,
      27
    ],
    "tank": [
      28,
      22,
      37,
      14
    ],
    "acc": [
      36.64,
      52.12,
      47.57,
      42.33
    ],
    "hs": [
      1.98,
      4.69,
      3.53,
      2.77
    ],
    "ffGiven": [
      5,
      15,
      0,
      0
    ],
    "ffTaken": [
      6,
      2,
      10,
      2
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 2,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 1
      },
      {
        "kits": 2,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 1,
        "p": 0,
        "b": 1
      },
      {
        "m": 1,
        "p": 1,
        "b": 0
      },
      {
        "m": 1,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 48,
      "smokers": 74,
      "hunters": 53,
      "jockeys": 47,
      "chargers": 73,
      "spitters": 49,
      "totalSI": 344,
      "siMin": 11.880274,
      "tanks": 57,
      "tankMin": 1.968533,
      "commons": 2162,
      "ciMin": 74.666145
    },
    "timeAlive": {
      "full": "28:57.33",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 4,
      "reconnects": 2,
      "joins": 5,
      "teamSwitches": 4,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "0:48.70",
          "steam": "U:1:844519371",
          "name": "Eternity",
          "action": "join"
        },
        {
          "time": "1:40.67",
          "steam": "U:1:1253119561",
          "name": "与小猫为伴",
          "action": "join"
        },
        {
          "time": "3:11.43",
          "steam": "U:1:844519371",
          "name": "Eternity",
          "action": "leave"
        },
        {
          "time": "6:28.67",
          "steam": "U:1:844519371",
          "name": "Eternity",
          "action": "join"
        },
        {
          "time": "6:52.00",
          "steam": "U:1:844519371",
          "name": "Eternity",
          "action": "leave"
        },
        {
          "time": "7:02.70",
          "steam": "U:1:844519371",
          "name": "Eternity",
          "action": "join"
        },
        {
          "time": "25:43.47",
          "steam": "U:1:657719350",
          "name": "ff victim",
          "action": "join"
        },
        {
          "time": "26:06.77",
          "steam": "U:1:844519371",
          "name": "Eternity",
          "action": "leave"
        },
        {
          "time": "26:31.60",
          "steam": "U:1:657719350",
          "name": "ff victim",
          "action": "leave"
        },
        {
          "time": "28:57.33",
          "steam": "U:1:1253119561",
          "name": "与小猫为伴",
          "action": "switch"
        },
        {
          "time": "28:57.33",
          "steam": "U:1:747968228",
          "name": "Celester",
          "action": "switch"
        },
        {
          "time": "28:59.37",
          "steam": "U:1:747968228",
          "name": "Celester",
          "action": "switch"
        },
        {
          "time": "28:59.37",
          "steam": "U:1:1253119561",
          "name": "与小猫为伴",
          "action": "switch"
        }
      ]
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261208-201229-c12m3_bridge/auto-20261208-201229-c12m3_bridge.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261208-201229-c12m3_bridge/auto-20261208-201229-c12m3_bridge.dem",
  "id": 178,
  "recorded": "2026-12-08 20:12:29"
},
{
  "map": "c9m1_alleys",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "43:32.00",
  "siMin": 12.771822,
  "date": "2026-12-08",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 22,
      "ci": 34,
      "tank": 22,
      "acc": 43.24,
      "hs": 2.48,
      "ffGiven": 4,
      "ffTaken": 47,
      "alive": "43:19.30",
      "deaths": 1,
      "kills": {
        "hunter": 36,
        "smoker": 19,
        "boomer": 12,
        "charger": 23,
        "jockey": 20,
        "spitter": 13,
        "si": 123,
        "common": 1189,
        "tank": 30,
        "total": 1342
      },
      "tankDmg": 96236
    },
    {
      "name": "符炫",
      "steam": "76561199757657404",
      "si": 21,
      "ci": 20,
      "tank": 28,
      "acc": 47.24,
      "hs": 3.5,
      "ffGiven": 49,
      "ffTaken": 3,
      "alive": "43:01.17",
      "deaths": 1,
      "kills": {
        "hunter": 26,
        "smoker": 20,
        "boomer": 14,
        "charger": 15,
        "jockey": 24,
        "spitter": 17,
        "si": 116,
        "common": 700,
        "tank": 24,
        "total": 840
      },
      "tankDmg": 120486
    },
    {
      "name": "求生小小生",
      "steam": "76561199707535542",
      "si": 25,
      "ci": 15,
      "tank": 32,
      "acc": 45.77,
      "hs": 3.7,
      "ffGiven": 18,
      "ffTaken": 12,
      "alive": "43:32.00",
      "deaths": 0,
      "kills": {
        "hunter": 20,
        "smoker": 40,
        "boomer": 14,
        "charger": 19,
        "jockey": 26,
        "spitter": 19,
        "si": 138,
        "common": 515,
        "tank": 35,
        "total": 688
      },
      "tankDmg": 137344
    },
    {
      "name": "No_Name_NoNa",
      "steam": "76561198411370935",
      "si": 32,
      "ci": 32,
      "tank": 18,
      "acc": 36.64,
      "hs": 2.44,
      "ffGiven": 4,
      "ffTaken": 13,
      "alive": "43:23.97",
      "deaths": 1,
      "kills": {
        "hunter": 37,
        "smoker": 31,
        "boomer": 32,
        "charger": 18,
        "jockey": 38,
        "spitter": 23,
        "si": 179,
        "common": 1110,
        "tank": 19,
        "total": 1308
      },
      "tankDmg": 75757
    }
  ],
  "stats": {
    "si": [
      22,
      21,
      25,
      32
    ],
    "ci": [
      34,
      20,
      15,
      32
    ],
    "tank": [
      22,
      28,
      32,
      18
    ],
    "acc": [
      43.24,
      47.24,
      45.77,
      36.64
    ],
    "hs": [
      2.48,
      3.5,
      3.7,
      2.44
    ],
    "ffGiven": [
      4,
      49,
      18,
      4
    ],
    "ffTaken": [
      47,
      3,
      12,
      13
    ],
    "med": [
      {
        "kits": 4,
        "pills": 3,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 1
      },
      {
        "kits": 1,
        "pills": 2,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 1
      },
      {
        "kits": 1,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 2,
        "pills": 2,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 1,
        "p": 1,
        "b": 2
      },
      {
        "m": 2,
        "p": 1,
        "b": 0
      },
      {
        "m": 1,
        "p": 1,
        "b": 0
      },
      {
        "m": 1,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 72,
      "smokers": 110,
      "hunters": 119,
      "jockeys": 108,
      "chargers": 75,
      "spitters": 72,
      "totalSI": 556,
      "siMin": 12.771822,
      "tanks": 108,
      "tankMin": 2.480857,
      "commons": 3514,
      "ciMin": 80.719757
    },
    "timeAlive": {
      "full": "43:32.00",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 2,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "43:32.00",
          "steam": "U:1:1253119561",
          "name": "与小猫为伴",
          "action": "switch"
        },
        {
          "time": "43:34.10",
          "steam": "U:1:1253119561",
          "name": "与小猫为伴",
          "action": "switch"
        }
      ]
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261208-222201-c9m1_alleys/auto-20261208-222201-c9m1_alleys.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261208-222201-c9m1_alleys/auto-20261208-222201-c9m1_alleys.dem",
  "id": 179,
  "recorded": "2026-12-08 22:22:01"
},
{
  "map": "c9m2_lots",
  "category": "solo",
  "bots": [
    "Zoey",
    "Louis",
    "Francis"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "02:35.46",
  "siMin": 5.789017,
  "date": "2026-12-08",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 54.45,
      "hs": 8.56,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "02:35.46",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      54.45
    ],
    "hs": [
      8.56
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 2,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 3,
      "smokers": 2,
      "hunters": 2,
      "jockeys": 3,
      "chargers": 2,
      "spitters": 3,
      "totalSI": 15,
      "siMin": 5.789017,
      "tanks": 2,
      "tankMin": 0.771869,
      "commons": 147,
      "ciMin": 56.732368
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "02:35.46"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 4,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "2:35.47",
          "steam": "U:1:451105207",
          "name": "No_Name_NoNa",
          "action": "switch"
        },
        {
          "time": "2:35.47",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "switch"
        },
        {
          "time": "2:37.47",
          "steam": "U:1:451105207",
          "name": "No_Name_NoNa",
          "action": "switch"
        },
        {
          "time": "2:37.47",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "switch"
        }
      ]
    }
  },
  "id": 180,
  "recorded": "2026-12-08 19:49:07"
},
{
  "map": "c1m4_atrium",
  "category": "trio",
  "bots": [],
  "botsAlive": [],
  "server": "[CSS] Nanjing 1",
  "time": "12:27.20",
  "siMin": 7.467877,
  "date": "2026-12-08",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "远洋 钻石湾",
      "steam": "76561198873643294",
      "si": 11,
      "ci": 35,
      "tank": 36,
      "acc": 54.48,
      "hs": 6.28,
      "ffGiven": 9,
      "ffTaken": 5,
      "alive": "12:27.20",
      "deaths": 0
    },
    {
      "name": "天蛙",
      "steam": "76561199082399836",
      "si": 52,
      "ci": 29,
      "tank": 57,
      "acc": 31.81,
      "hs": 3.35,
      "ffGiven": 10,
      "ffTaken": 1,
      "alive": "12:22.13",
      "deaths": 1
    },
    {
      "name": "Cxzstar",
      "steam": "76561198999242989",
      "si": 38,
      "ci": 36,
      "tank": 7,
      "acc": 50,
      "hs": 5.38,
      "ffGiven": 0,
      "ffTaken": 13,
      "alive": "11:05.23",
      "deaths": 1
    }
  ],
  "stats": {
    "si": [
      11,
      52,
      38
    ],
    "ci": [
      35,
      29,
      36
    ],
    "tank": [
      36,
      57,
      7
    ],
    "acc": [
      54.48,
      31.81,
      50
    ],
    "hs": [
      6.28,
      3.35,
      5.38
    ],
    "ffGiven": [
      9,
      10,
      0
    ],
    "ffTaken": [
      5,
      1,
      13
    ],
    "med": [
      {
        "kits": 1,
        "pills": 2,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 1
      },
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 1,
        "b": 0
      },
      {
        "m": 1,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 11,
      "smokers": 21,
      "hunters": 11,
      "jockeys": 15,
      "chargers": 20,
      "spitters": 15,
      "totalSI": 93,
      "siMin": 7.467877,
      "tanks": 3,
      "tankMin": 0.240899,
      "commons": 367,
      "ciMin": 29.470012
    },
    "timeAlive": {
      "full": "-",
      "trio": "12:27.20",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 1,
      "teamSwitches": 1,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "3:29.10",
          "steam": "U:1:747968228",
          "name": "Celester",
          "action": "join"
        },
        {
          "time": "3:29.10",
          "steam": "U:1:747968228",
          "name": "Celester",
          "action": "switch"
        }
      ]
    }
  },
  "id": 181,
  "recorded": "2026-12-08 19:55:29"
},
{
  "map": "c9m2_lots",
  "category": "solo",
  "bots": [
    "Louis",
    "Francis"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "06:05.66",
  "siMin": 8.204196,
  "date": "2026-12-08",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 42.59,
      "hs": 6.17,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "06:05.66",
      "deaths": 0,
      "kills": {
        "hunter": 11,
        "smoker": 8,
        "boomer": 7,
        "charger": 8,
        "jockey": 10,
        "spitter": 6,
        "si": 50,
        "common": 314,
        "tank": 4,
        "total": 368
      },
      "tankDmg": 16779
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      42.59
    ],
    "hs": [
      6.17
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 1,
        "pills": 2,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 1
      }
    ],
    "throwables": [
      {
        "m": 3,
        "p": 2,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 7,
      "smokers": 8,
      "hunters": 11,
      "jockeys": 10,
      "chargers": 8,
      "spitters": 6,
      "totalSI": 50,
      "siMin": 8.204196,
      "tanks": 4,
      "tankMin": 0.656335,
      "commons": 314,
      "ciMin": 51.522354
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "06:05.66"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 1,
      "teamSwitches": 3,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "3:17.97",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "join"
        },
        {
          "time": "3:17.97",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "switch"
        },
        {
          "time": "6:05.67",
          "steam": "U:1:451105207",
          "name": "No_Name_NoNa",
          "action": "switch"
        },
        {
          "time": "6:07.73",
          "steam": "U:1:451105207",
          "name": "No_Name_NoNa",
          "action": "switch"
        }
      ]
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261208-193612-c9m2_lots/auto-20261208-193612-c9m2_lots.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261208-193612-c9m2_lots/auto-20261208-193612-c9m2_lots.dem",
  "id": 182,
  "recorded": "2026-12-08 19:36:12"
},
{
  "map": "c9m2_lots",
  "category": "solo",
  "bots": [
    "Zoey",
    "Louis",
    "Francis"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "04:34.30",
  "siMin": 7.218372,
  "date": "2026-12-08",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 51.47,
      "hs": 8.24,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "04:34.30",
      "deaths": 0,
      "kills": {
        "hunter": 7,
        "smoker": 3,
        "boomer": 5,
        "charger": 6,
        "jockey": 7,
        "spitter": 5,
        "si": 33,
        "common": 268,
        "tank": 3,
        "total": 304
      },
      "tankDmg": 12000
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      51.47
    ],
    "hs": [
      8.24
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 2,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 2,
        "p": 2,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 5,
      "smokers": 3,
      "hunters": 7,
      "jockeys": 7,
      "chargers": 6,
      "spitters": 5,
      "totalSI": 33,
      "siMin": 7.218372,
      "tanks": 3,
      "tankMin": 0.656215,
      "commons": 268,
      "ciMin": 58.621932
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "04:34.30"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 4,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "4:34.30",
          "steam": "U:1:451105207",
          "name": "No_Name_NoNa",
          "action": "switch"
        },
        {
          "time": "4:34.30",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "switch"
        },
        {
          "time": "4:36.33",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "switch"
        },
        {
          "time": "4:36.33",
          "steam": "U:1:451105207",
          "name": "No_Name_NoNa",
          "action": "switch"
        }
      ]
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261208-194310-c9m2_lots/auto-20261208-194310-c9m2_lots.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261208-194310-c9m2_lots/auto-20261208-194310-c9m2_lots.dem",
  "id": 183,
  "recorded": "2026-12-08 19:43:10"
},
{
  "map": "c9m2_lots",
  "category": "solo",
  "bots": [
    "Zoey",
    "Louis",
    "Francis"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "00:42.86",
  "siMin": 4.199063,
  "date": "2026-12-08",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 0,
      "acc": 46.67,
      "hs": 5.56,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "00:42.86",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      0
    ],
    "acc": [
      46.67
    ],
    "hs": [
      5.56
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 1,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 0,
      "smokers": 1,
      "hunters": 1,
      "jockeys": 0,
      "chargers": 1,
      "spitters": 0,
      "totalSI": 3,
      "siMin": 4.199063,
      "tanks": 0,
      "tankMin": 0,
      "commons": 50,
      "ciMin": 69.98439
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "00:42.86"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 2,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "0:00.00",
          "steam": "U:1:451105207",
          "name": "No_Name_NoNa",
          "action": "switch"
        },
        {
          "time": "0:01.03",
          "steam": "U:1:451105207",
          "name": "No_Name_NoNa",
          "action": "switch"
        }
      ]
    }
  },
  "id": 184,
  "recorded": "2026-12-08 19:30:25"
},
{
  "map": "c9m2_lots",
  "category": "solo",
  "bots": [
    "Zoey",
    "Louis",
    "Francis"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "02:36.73",
  "siMin": 4.976603,
  "date": "2026-12-08",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 59.15,
      "hs": 10.13,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "02:36.73",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      59.15
    ],
    "hs": [
      10.13
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 2,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 1,
      "smokers": 2,
      "hunters": 2,
      "jockeys": 3,
      "chargers": 3,
      "spitters": 2,
      "totalSI": 13,
      "siMin": 4.976603,
      "tanks": 2,
      "tankMin": 0.765631,
      "commons": 147,
      "ciMin": 56.273899
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "02:36.73"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 2,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "2:36.73",
          "steam": "U:1:451105207",
          "name": "No_Name_NoNa",
          "action": "switch"
        },
        {
          "time": "2:38.73",
          "steam": "U:1:451105207",
          "name": "No_Name_NoNa",
          "action": "switch"
        }
      ]
    }
  },
  "id": 185,
  "recorded": "2026-12-08 19:31:46"
},
{
  "map": "c1m4_atrium",
  "category": "full-team",
  "bots": [
    "Rochelle"
  ],
  "botsAlive": [
    "Rochelle"
  ],
  "server": "[CSS] Nanjing 1",
  "time": "35:12.40",
  "siMin": 9.2028,
  "date": "2026-12-08",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "远洋 钻石湾",
      "steam": "76561198873643294",
      "si": 17,
      "ci": 31,
      "tank": 63,
      "acc": 69.26,
      "hs": 10.5,
      "ffGiven": 41,
      "ffTaken": 18,
      "alive": "35:12.40",
      "deaths": 0,
      "kills": {
        "hunter": 9,
        "smoker": 1,
        "boomer": 10,
        "charger": 18,
        "jockey": 11,
        "spitter": 7,
        "si": 56,
        "common": 334,
        "tank": 9,
        "total": 399
      },
      "tankDmg": 44563
    },
    {
      "name": "无限",
      "steam": "76561199471080415",
      "si": 0,
      "ci": 0,
      "tank": 0,
      "acc": 0,
      "hs": 0,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "35:12.40",
      "deaths": 0,
      "kills": {
        "hunter": 0,
        "smoker": 0,
        "boomer": 0,
        "charger": 0,
        "jockey": 0,
        "spitter": 0,
        "si": 0,
        "common": 0,
        "tank": 1,
        "total": 1
      },
      "tankDmg": 0
    },
    {
      "name": "天蛙",
      "steam": "76561199082399836",
      "si": 43,
      "ci": 31,
      "tank": 19,
      "acc": 48.59,
      "hs": 5.03,
      "ffGiven": 23,
      "ffTaken": 22,
      "alive": "33:47.07",
      "deaths": 1,
      "kills": {
        "hunter": 20,
        "smoker": 35,
        "boomer": 19,
        "charger": 24,
        "jockey": 27,
        "spitter": 15,
        "si": 140,
        "common": 334,
        "tank": 4,
        "total": 478
      },
      "tankDmg": 13804
    }
  ],
  "stats": {
    "si": [
      17,
      0,
      43
    ],
    "ci": [
      31,
      0,
      31
    ],
    "tank": [
      63,
      0,
      19
    ],
    "acc": [
      69.26,
      0,
      48.59
    ],
    "hs": [
      10.5,
      0,
      5.03
    ],
    "ffGiven": [
      41,
      0,
      23
    ],
    "ffTaken": [
      18,
      0,
      22
    ],
    "med": [
      {
        "kits": 2,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 1,
        "adr": 1
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 3,
        "pills": 3,
        "defibs": 0,
        "defibUsed": 1,
        "adr": 3
      }
    ],
    "throwables": [
      {
        "m": 2,
        "p": 3,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 1,
        "p": 2,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 47,
      "smokers": 61,
      "hunters": 49,
      "jockeys": 61,
      "chargers": 57,
      "spitters": 49,
      "totalSI": 324,
      "siMin": 9.2028,
      "tanks": 17,
      "tankMin": 0.482863,
      "commons": 1080,
      "ciMin": 30.676002
    },
    "timeAlive": {
      "full": "35:12.40",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 2,
      "reconnects": 0,
      "joins": 2,
      "teamSwitches": 1,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "6:39.83",
          "steam": "U:1:1038977261",
          "name": "Cxzstar",
          "action": "join"
        },
        {
          "time": "6:39.83",
          "steam": "U:1:1038977261",
          "name": "Cxzstar",
          "action": "switch"
        },
        {
          "time": "12:17.40",
          "steam": "U:1:1427814486",
          "name": "SHOOTER",
          "action": "join"
        },
        {
          "time": "13:31.63",
          "steam": "U:1:1427814486",
          "name": "SHOOTER",
          "action": "leave"
        },
        {
          "time": "15:56.93",
          "steam": "U:1:1510814687",
          "name": "无限",
          "action": "leave"
        }
      ]
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261208-191802-c1m4_atrium/auto-20261208-191802-c1m4_atrium.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261208-191802-c1m4_atrium/auto-20261208-191802-c1m4_atrium.dem",
  "id": 186,
  "recorded": "2026-12-08 19:18:02"
},
{
  "map": "c9m2_lots",
  "category": "solo",
  "bots": [
    "Zoey",
    "Louis",
    "Francis"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "02:20.63",
  "siMin": 5.97298,
  "date": "2026-12-08",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 48.3,
      "hs": 8.68,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "02:20.63",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      48.3
    ],
    "hs": [
      8.68
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 2,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 3,
      "smokers": 1,
      "hunters": 2,
      "jockeys": 4,
      "chargers": 2,
      "spitters": 2,
      "totalSI": 14,
      "siMin": 5.97298,
      "tanks": 1,
      "tankMin": 0.426641,
      "commons": 136,
      "ciMin": 58.023242
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "02:20.63"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 2,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "2:20.63",
          "steam": "U:1:451105207",
          "name": "No_Name_NoNa",
          "action": "switch"
        },
        {
          "time": "2:22.67",
          "steam": "U:1:451105207",
          "name": "No_Name_NoNa",
          "action": "switch"
        }
      ]
    }
  },
  "id": 187,
  "recorded": "2026-12-08 19:27:11"
},
{
  "map": "c9m2_lots",
  "category": "solo",
  "bots": [
    "Zoey",
    "Louis",
    "Francis"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "02:26.20",
  "siMin": 4.924757,
  "date": "2026-12-08",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 64.91,
      "hs": 8.77,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "02:26.20",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      64.91
    ],
    "hs": [
      8.77
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 1,
        "p": 2,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 2,
      "smokers": 1,
      "hunters": 2,
      "jockeys": 2,
      "chargers": 3,
      "spitters": 2,
      "totalSI": 12,
      "siMin": 4.924757,
      "tanks": 1,
      "tankMin": 0.410396,
      "commons": 148,
      "ciMin": 60.738681
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "02:26.20"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 1,
      "teamSwitches": 6,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "1:19.30",
          "steam": "U:1:913377566",
          "name": "远洋 钻石湾",
          "action": "join"
        },
        {
          "time": "1:19.30",
          "steam": "U:1:913377566",
          "name": "远洋 钻石湾",
          "action": "switch"
        },
        {
          "time": "1:19.87",
          "steam": "U:1:913377566",
          "name": "远洋 钻石湾",
          "action": "switch"
        },
        {
          "time": "2:26.20",
          "steam": "U:1:451105207",
          "name": "No_Name_NoNa",
          "action": "switch"
        },
        {
          "time": "2:26.20",
          "steam": "U:1:913377566",
          "name": "远洋 钻石湾",
          "action": "switch"
        },
        {
          "time": "2:28.27",
          "steam": "U:1:913377566",
          "name": "远洋 钻石湾",
          "action": "switch"
        },
        {
          "time": "2:28.27",
          "steam": "U:1:451105207",
          "name": "No_Name_NoNa",
          "action": "switch"
        }
      ]
    }
  },
  "id": 188,
  "recorded": "2026-12-08 19:08:33"
},
{
  "map": "c9m2_lots",
  "category": "solo",
  "bots": [
    "Zoey",
    "Louis",
    "Francis"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "01:35.13",
  "siMin": 4.414857,
  "date": "2026-12-08",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 62.09,
      "hs": 8.5,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "01:35.13",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      62.09
    ],
    "hs": [
      8.5
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 2,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 0,
      "smokers": 1,
      "hunters": 1,
      "jockeys": 2,
      "chargers": 1,
      "spitters": 2,
      "totalSI": 7,
      "siMin": 4.414857,
      "tanks": 1,
      "tankMin": 0.630693,
      "commons": 88,
      "ciMin": 55.501071
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "01:35.13"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 4,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "1:35.13",
          "steam": "U:1:451105207",
          "name": "No_Name_NoNa",
          "action": "switch"
        },
        {
          "time": "1:35.13",
          "steam": "U:1:913377566",
          "name": "远洋 钻石湾",
          "action": "switch"
        },
        {
          "time": "1:37.17",
          "steam": "U:1:913377566",
          "name": "远洋 钻石湾",
          "action": "switch"
        },
        {
          "time": "1:37.17",
          "steam": "U:1:451105207",
          "name": "No_Name_NoNa",
          "action": "switch"
        }
      ]
    }
  },
  "id": 189,
  "recorded": "2026-12-08 19:11:49"
},
{
  "map": "c9m2_lots",
  "category": "solo",
  "bots": [
    "Zoey",
    "Louis",
    "Francis"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "01:28.73",
  "siMin": 6.085649,
  "date": "2026-12-08",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 50.94,
      "hs": 6.6,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "01:28.73",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      50.94
    ],
    "hs": [
      6.6
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 2,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 2,
      "smokers": 2,
      "hunters": 1,
      "jockeys": 2,
      "chargers": 2,
      "spitters": 0,
      "totalSI": 9,
      "siMin": 6.085649,
      "tanks": 1,
      "tankMin": 0.676183,
      "commons": 98,
      "ciMin": 66.26596
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "01:28.73"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 190,
  "recorded": "2026-12-08 18:59:42"
},
{
  "map": "c9m2_lots",
  "category": "solo",
  "bots": [
    "Zoey",
    "Louis",
    "Francis"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "05:50.63",
  "siMin": 7.871469,
  "date": "2026-12-08",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 43.18,
      "hs": 5.37,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "05:50.63",
      "deaths": 0,
      "kills": {
        "hunter": 8,
        "smoker": 9,
        "boomer": 7,
        "charger": 9,
        "jockey": 8,
        "spitter": 5,
        "si": 46,
        "common": 329,
        "tank": 4,
        "total": 379
      },
      "tankDmg": 16736
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      43.18
    ],
    "hs": [
      5.37
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 2,
        "p": 2,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 7,
      "smokers": 9,
      "hunters": 8,
      "jockeys": 8,
      "chargers": 9,
      "spitters": 5,
      "totalSI": 46,
      "siMin": 7.871469,
      "tanks": 4,
      "tankMin": 0.684475,
      "commons": 329,
      "ciMin": 56.298122
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "05:50.63"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 1,
      "teamSwitches": 4,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "5:31.33",
          "steam": "U:1:451105207",
          "name": "No_Name_NoNa",
          "action": "join"
        },
        {
          "time": "5:31.33",
          "steam": "U:1:451105207",
          "name": "No_Name_NoNa",
          "action": "switch"
        },
        {
          "time": "5:31.93",
          "steam": "U:1:451105207",
          "name": "No_Name_NoNa",
          "action": "switch"
        },
        {
          "time": "5:50.63",
          "steam": "U:1:451105207",
          "name": "No_Name_NoNa",
          "action": "switch"
        },
        {
          "time": "5:52.63",
          "steam": "U:1:451105207",
          "name": "No_Name_NoNa",
          "action": "switch"
        }
      ]
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261208-190152-c9m2_lots/auto-20261208-190152-c9m2_lots.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261208-190152-c9m2_lots/auto-20261208-190152-c9m2_lots.dem",
  "id": 191,
  "recorded": "2026-12-08 19:01:52"
},
{
  "map": "c9m2_lots",
  "category": "solo",
  "bots": [
    "Zoey",
    "Louis",
    "Francis"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "02:51.53",
  "siMin": 6.296151,
  "date": "2026-12-08",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 54.41,
      "hs": 7.6,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "02:51.53",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      54.41
    ],
    "hs": [
      7.6
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 1,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 2,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 3,
      "smokers": 3,
      "hunters": 3,
      "jockeys": 4,
      "chargers": 2,
      "spitters": 3,
      "totalSI": 18,
      "siMin": 6.296151,
      "tanks": 2,
      "tankMin": 0.699572,
      "commons": 150,
      "ciMin": 52.467929
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "02:51.53"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 192,
  "recorded": "2026-12-08 18:52:07"
},
{
  "map": "c9m2_lots",
  "category": "solo",
  "bots": [
    "Zoey",
    "Louis",
    "Francis"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "03:05.90",
  "siMin": 6.777836,
  "date": "2026-12-08",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 48.09,
      "hs": 4.99,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "03:05.90",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      48.09
    ],
    "hs": [
      4.99
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 1,
        "p": 2,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 4,
      "smokers": 4,
      "hunters": 4,
      "jockeys": 3,
      "chargers": 2,
      "spitters": 4,
      "totalSI": 21,
      "siMin": 6.777836,
      "tanks": 2,
      "tankMin": 0.645508,
      "commons": 156,
      "ciMin": 50.349643
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "03:05.90"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 1,
      "reconnects": 0,
      "joins": 1,
      "teamSwitches": 2,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "0:00.00",
          "steam": "U:1:451105207",
          "name": "No_Name_NoNa",
          "action": "join"
        },
        {
          "time": "0:00.00",
          "steam": "U:1:451105207",
          "name": "No_Name_NoNa",
          "action": "switch"
        },
        {
          "time": "0:00.00",
          "steam": "U:1:451105207",
          "name": "No_Name_NoNa",
          "action": "switch"
        },
        {
          "time": "0:00.00",
          "steam": "U:1:451105207",
          "name": "No_Name_NoNa",
          "action": "leave"
        }
      ]
    }
  },
  "id": 193,
  "recorded": "2026-12-08 18:55:54"
},
{
  "map": "c5m4_quarter",
  "category": "full-team",
  "bots": [
    "Coach",
    "Rochelle",
    "Ellis"
  ],
  "botsAlive": [
    "Coach",
    "Rochelle",
    "Ellis"
  ],
  "server": "[CSS] Nanjing 1",
  "time": "00:08.70",
  "siMin": 0,
  "date": "2026-12-08",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "No_Name_NoNa",
      "steam": "76561198411370935",
      "si": 0,
      "ci": 0,
      "tank": 0,
      "acc": 0,
      "hs": 0,
      "ffGiven": 3,
      "ffTaken": 0,
      "alive": "00:08.70",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      0
    ],
    "ci": [
      0
    ],
    "tank": [
      0
    ],
    "acc": [
      0
    ],
    "hs": [
      0
    ],
    "ffGiven": [
      3
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 0,
      "smokers": 0,
      "hunters": 0,
      "jockeys": 0,
      "chargers": 0,
      "spitters": 0,
      "totalSI": 0,
      "siMin": 0,
      "tanks": 0,
      "tankMin": 0,
      "commons": 10,
      "ciMin": 68.965423
    },
    "timeAlive": {
      "full": "00:08.70",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 194,
  "recorded": "2026-12-08 13:13:26"
},
{
  "map": "c5m4_quarter",
  "category": "full-team",
  "bots": [
    "Coach",
    "Rochelle",
    "Ellis"
  ],
  "botsAlive": [
    "Coach",
    "Rochelle",
    "Ellis"
  ],
  "server": "[CSS] Nanjing 1",
  "time": "00:09.73",
  "siMin": 0,
  "date": "2026-12-08",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "No_Name_NoNa",
      "steam": "76561198411370935",
      "si": 0,
      "ci": 0,
      "tank": 0,
      "acc": 0,
      "hs": 0,
      "ffGiven": 3,
      "ffTaken": 0,
      "alive": "00:09.73",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      0
    ],
    "ci": [
      0
    ],
    "tank": [
      0
    ],
    "acc": [
      0
    ],
    "hs": [
      0
    ],
    "ffGiven": [
      3
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 0,
      "smokers": 0,
      "hunters": 0,
      "jockeys": 0,
      "chargers": 0,
      "spitters": 0,
      "totalSI": 0,
      "siMin": 0,
      "tanks": 0,
      "tankMin": 0,
      "commons": 8,
      "ciMin": 49.315044
    },
    "timeAlive": {
      "full": "00:09.73",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 195,
  "recorded": "2026-12-08 13:13:45"
},
{
  "map": "c5m4_quarter",
  "category": "full-team",
  "bots": [
    "Coach",
    "Rochelle",
    "Ellis"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 1",
  "time": "00:05.03",
  "siMin": 0,
  "date": "2026-12-08",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "No_Name_NoNa",
      "steam": "76561198411370935",
      "si": 0,
      "ci": 0,
      "tank": 0,
      "acc": 0,
      "hs": 0,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "00:05.03",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      0
    ],
    "ci": [
      0
    ],
    "tank": [
      0
    ],
    "acc": [
      0
    ],
    "hs": [
      0
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 0,
      "smokers": 0,
      "hunters": 0,
      "jockeys": 0,
      "chargers": 0,
      "spitters": 0,
      "totalSI": 0,
      "siMin": 0,
      "tanks": 0,
      "tankMin": 0,
      "commons": 0,
      "ciMin": 0
    },
    "timeAlive": {
      "full": "00:05.03",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 196,
  "recorded": "2026-12-08 13:12:31"
},
{
  "map": "c5m4_quarter",
  "category": "full-team",
  "bots": [
    "Coach",
    "Rochelle",
    "Ellis"
  ],
  "botsAlive": [
    "Coach",
    "Rochelle",
    "Ellis"
  ],
  "server": "[CSS] Nanjing 1",
  "time": "00:10.53",
  "siMin": 0,
  "date": "2026-12-08",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "No_Name_NoNa",
      "steam": "76561198411370935",
      "si": 0,
      "ci": 0,
      "tank": 0,
      "acc": 0,
      "hs": 0,
      "ffGiven": 3,
      "ffTaken": 0,
      "alive": "00:10.53",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      0
    ],
    "ci": [
      0
    ],
    "tank": [
      0
    ],
    "acc": [
      0
    ],
    "hs": [
      0
    ],
    "ffGiven": [
      3
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 0,
      "smokers": 0,
      "hunters": 0,
      "jockeys": 0,
      "chargers": 0,
      "spitters": 0,
      "totalSI": 0,
      "siMin": 0,
      "tanks": 0,
      "tankMin": 0,
      "commons": 16,
      "ciMin": 91.139312
    },
    "timeAlive": {
      "full": "00:10.53",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 197,
  "recorded": "2026-12-08 13:12:47"
},
{
  "map": "c5m4_quarter",
  "category": "full-team",
  "bots": [
    "Coach",
    "Rochelle",
    "Ellis"
  ],
  "botsAlive": [
    "Coach",
    "Rochelle",
    "Ellis"
  ],
  "server": "[CSS] Nanjing 1",
  "time": "00:10.26",
  "siMin": 0,
  "date": "2026-12-08",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "No_Name_NoNa",
      "steam": "76561198411370935",
      "si": 0,
      "ci": 0,
      "tank": 0,
      "acc": 0,
      "hs": 0,
      "ffGiven": 3,
      "ffTaken": 0,
      "alive": "00:10.26",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      0
    ],
    "ci": [
      0
    ],
    "tank": [
      0
    ],
    "acc": [
      0
    ],
    "hs": [
      0
    ],
    "ffGiven": [
      3
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 0,
      "smokers": 0,
      "hunters": 0,
      "jockeys": 0,
      "chargers": 0,
      "spitters": 0,
      "totalSI": 0,
      "siMin": 0,
      "tanks": 0,
      "tankMin": 0,
      "commons": 4,
      "ciMin": 23.376632
    },
    "timeAlive": {
      "full": "00:10.26",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 198,
  "recorded": "2026-12-08 13:11:57"
},
{
  "map": "c5m4_quarter",
  "category": "full-team",
  "bots": [
    "Coach",
    "Rochelle",
    "Ellis"
  ],
  "botsAlive": [
    "Coach",
    "Rochelle",
    "Ellis"
  ],
  "server": "[CSS] Nanjing 1",
  "time": "00:09.86",
  "siMin": 0,
  "date": "2026-12-08",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "No_Name_NoNa",
      "steam": "76561198411370935",
      "si": 0,
      "ci": 0,
      "tank": 0,
      "acc": 0,
      "hs": 0,
      "ffGiven": 3,
      "ffTaken": 0,
      "alive": "00:09.86",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      0
    ],
    "ci": [
      0
    ],
    "tank": [
      0
    ],
    "acc": [
      0
    ],
    "hs": [
      0
    ],
    "ffGiven": [
      3
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 0,
      "smokers": 0,
      "hunters": 0,
      "jockeys": 0,
      "chargers": 0,
      "spitters": 0,
      "totalSI": 0,
      "siMin": 0,
      "tanks": 0,
      "tankMin": 0,
      "commons": 18,
      "ciMin": 109.459434
    },
    "timeAlive": {
      "full": "00:09.86",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 199,
  "recorded": "2026-12-08 13:12:14"
},
{
  "map": "c5m4_quarter",
  "category": "full-team",
  "bots": [
    "Coach",
    "Rochelle",
    "Ellis"
  ],
  "botsAlive": [
    "Coach",
    "Rochelle",
    "Ellis"
  ],
  "server": "[CSS] Nanjing 1",
  "time": "00:12.66",
  "siMin": 4.736845,
  "date": "2026-12-08",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "No_Name_NoNa",
      "steam": "76561198411370935",
      "si": 0,
      "ci": 0,
      "tank": 0,
      "acc": 0,
      "hs": 0,
      "ffGiven": 3,
      "ffTaken": 0,
      "alive": "00:12.66",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      0
    ],
    "ci": [
      0
    ],
    "tank": [
      0
    ],
    "acc": [
      0
    ],
    "hs": [
      0
    ],
    "ffGiven": [
      3
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 0,
      "smokers": 0,
      "hunters": 0,
      "jockeys": 0,
      "chargers": 0,
      "spitters": 1,
      "totalSI": 1,
      "siMin": 4.736845,
      "tanks": 0,
      "tankMin": 0,
      "commons": 8,
      "ciMin": 37.894767
    },
    "timeAlive": {
      "full": "00:12.66",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 200,
  "recorded": "2026-12-08 13:11:19"
},
{
  "map": "c5m4_quarter",
  "category": "full-team",
  "bots": [
    "Coach",
    "Rochelle",
    "Ellis"
  ],
  "botsAlive": [
    "Coach",
    "Rochelle",
    "Ellis"
  ],
  "server": "[CSS] Nanjing 1",
  "time": "00:11.50",
  "siMin": 0,
  "date": "2026-12-08",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "No_Name_NoNa",
      "steam": "76561198411370935",
      "si": 0,
      "ci": 25,
      "tank": 0,
      "acc": 42.86,
      "hs": 0,
      "ffGiven": 3,
      "ffTaken": 0,
      "alive": "00:11.50",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      0
    ],
    "ci": [
      25
    ],
    "tank": [
      0
    ],
    "acc": [
      42.86
    ],
    "hs": [
      0
    ],
    "ffGiven": [
      3
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 0,
      "smokers": 0,
      "hunters": 0,
      "jockeys": 0,
      "chargers": 0,
      "spitters": 0,
      "totalSI": 0,
      "siMin": 0,
      "tanks": 0,
      "tankMin": 0,
      "commons": 16,
      "ciMin": 83.478263
    },
    "timeAlive": {
      "full": "00:11.50",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 201,
  "recorded": "2026-12-08 13:11:39"
},
{
  "map": "c5m4_quarter",
  "category": "full-team",
  "bots": [
    "Coach",
    "Rochelle",
    "Ellis"
  ],
  "botsAlive": [
    "Coach",
    "Rochelle",
    "Ellis"
  ],
  "server": "[CSS] Nanjing 1",
  "time": "00:11.39",
  "siMin": 0,
  "date": "2026-12-08",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "No_Name_NoNa",
      "steam": "76561198411370935",
      "si": 0,
      "ci": 0,
      "tank": 0,
      "acc": 0,
      "hs": 0,
      "ffGiven": 3,
      "ffTaken": 0,
      "alive": "00:11.39",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      0
    ],
    "ci": [
      0
    ],
    "tank": [
      0
    ],
    "acc": [
      0
    ],
    "hs": [
      0
    ],
    "ffGiven": [
      3
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 0,
      "smokers": 0,
      "hunters": 0,
      "jockeys": 0,
      "chargers": 0,
      "spitters": 0,
      "totalSI": 0,
      "siMin": 0,
      "tanks": 0,
      "tankMin": 0,
      "commons": 6,
      "ciMin": 31.578964
    },
    "timeAlive": {
      "full": "00:11.39",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 204,
  "recorded": "2026-12-08 13:10:27"
},
{
  "map": "c5m4_quarter",
  "category": "full-team",
  "bots": [
    "Coach",
    "Rochelle",
    "Ellis"
  ],
  "botsAlive": [
    "Ellis"
  ],
  "server": "[CSS] Nanjing 1",
  "time": "00:08.39",
  "siMin": 0,
  "date": "2026-12-08",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "No_Name_NoNa",
      "steam": "76561198411370935",
      "si": 0,
      "ci": 0,
      "tank": 0,
      "acc": 0,
      "hs": 0,
      "ffGiven": 3,
      "ffTaken": 0,
      "alive": "00:08.39",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      0
    ],
    "ci": [
      0
    ],
    "tank": [
      0
    ],
    "acc": [
      0
    ],
    "hs": [
      0
    ],
    "ffGiven": [
      3
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 0,
      "smokers": 0,
      "hunters": 0,
      "jockeys": 0,
      "chargers": 0,
      "spitters": 0,
      "totalSI": 0,
      "siMin": 0,
      "tanks": 0,
      "tankMin": 0,
      "commons": 2,
      "ciMin": 14.285724
    },
    "timeAlive": {
      "full": "00:08.39",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 206,
  "recorded": "2026-12-08 13:09:54"
},
{
  "map": "c5m4_quarter",
  "category": "full-team",
  "bots": [
    "Coach",
    "Rochelle",
    "Ellis"
  ],
  "botsAlive": [
    "Coach",
    "Rochelle",
    "Ellis"
  ],
  "server": "[CSS] Nanjing 1",
  "time": "00:10.03",
  "siMin": 0,
  "date": "2026-12-08",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "No_Name_NoNa",
      "steam": "76561198411370935",
      "si": 0,
      "ci": 0,
      "tank": 0,
      "acc": 0,
      "hs": 0,
      "ffGiven": 3,
      "ffTaken": 0,
      "alive": "00:10.03",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      0
    ],
    "ci": [
      0
    ],
    "tank": [
      0
    ],
    "acc": [
      0
    ],
    "hs": [
      0
    ],
    "ffGiven": [
      3
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 0,
      "smokers": 0,
      "hunters": 0,
      "jockeys": 0,
      "chargers": 0,
      "spitters": 0,
      "totalSI": 0,
      "siMin": 0,
      "tanks": 0,
      "tankMin": 0,
      "commons": 14,
      "ciMin": 83.721
    },
    "timeAlive": {
      "full": "00:10.03",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 207,
  "recorded": "2026-12-08 13:10:09"
},
{
  "map": "c5m4_quarter",
  "category": "full-team",
  "bots": [
    "Coach",
    "Rochelle",
    "Ellis"
  ],
  "botsAlive": [
    "Coach",
    "Ellis"
  ],
  "server": "[CSS] Nanjing 1",
  "time": "00:13.66",
  "siMin": 8.780484,
  "date": "2026-12-08",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "No_Name_NoNa",
      "steam": "76561198411370935",
      "si": 50,
      "ci": 0,
      "tank": 0,
      "acc": 33.33,
      "hs": 0,
      "ffGiven": 3,
      "ffTaken": 0,
      "alive": "00:13.66",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      50
    ],
    "ci": [
      0
    ],
    "tank": [
      0
    ],
    "acc": [
      33.33
    ],
    "hs": [
      0
    ],
    "ffGiven": [
      3
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 1,
      "smokers": 0,
      "hunters": 0,
      "jockeys": 1,
      "chargers": 0,
      "spitters": 0,
      "totalSI": 2,
      "siMin": 8.780484,
      "tanks": 0,
      "tankMin": 0,
      "commons": 2,
      "ciMin": 8.780484
    },
    "timeAlive": {
      "full": "00:13.66",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 208,
  "recorded": "2026-12-08 13:09:07"
},
{
  "map": "c1m4_atrium",
  "category": "solo",
  "bots": [
    "Coach",
    "Rochelle",
    "Ellis"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "01:14.93",
  "siMin": 2.402126,
  "date": "2026-12-09",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "y星程",
      "steam": "76561199822355417",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 40.82,
      "hs": 8.16,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "01:14.93",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      40.82
    ],
    "hs": [
      8.16
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 1,
      "smokers": 0,
      "hunters": 0,
      "jockeys": 1,
      "chargers": 0,
      "spitters": 1,
      "totalSI": 3,
      "siMin": 2.402126,
      "tanks": 0,
      "tankMin": 0,
      "commons": 27,
      "ciMin": 21.61914
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "01:14.93"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 202,
  "recorded": "2026-12-09 13:06:26"
},
{
  "map": "c1m4_atrium",
  "category": "solo",
  "bots": [
    "Coach",
    "Rochelle",
    "Ellis"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "01:41.60",
  "siMin": 2.95271,
  "date": "2026-12-09",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "y星程",
      "steam": "76561199822355417",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 76.19,
      "hs": 6.35,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "01:41.60",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      76.19
    ],
    "hs": [
      6.35
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 0,
      "smokers": 2,
      "hunters": 1,
      "jockeys": 0,
      "chargers": 1,
      "spitters": 1,
      "totalSI": 5,
      "siMin": 2.95271,
      "tanks": 0,
      "tankMin": 0,
      "commons": 32,
      "ciMin": 18.897346
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "01:41.60"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 1,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "1:44.47",
          "steam": "U:1:1862089689",
          "name": "y星程",
          "action": "leave"
        }
      ]
    }
  },
  "id": 203,
  "recorded": "2026-12-09 13:08:00"
},
{
  "map": "c1m4_atrium",
  "category": "solo",
  "bots": [
    "Coach",
    "Rochelle",
    "Ellis"
  ],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "05:44.36",
  "siMin": 3.484652,
  "date": "2026-12-09",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "y星程",
      "steam": "76561199822355417",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 54.42,
      "hs": 8.16,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "05:44.36",
      "deaths": 0,
      "kills": {
        "hunter": 2,
        "smoker": 2,
        "boomer": 6,
        "charger": 4,
        "jockey": 3,
        "spitter": 3,
        "si": 20,
        "common": 105,
        "tank": 2,
        "total": 127
      },
      "tankDmg": 14078
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      54.42
    ],
    "hs": [
      8.16
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 2,
        "pills": 2,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 2,
        "p": 2,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 6,
      "smokers": 2,
      "hunters": 2,
      "jockeys": 3,
      "chargers": 4,
      "spitters": 3,
      "totalSI": 20,
      "siMin": 3.484652,
      "tanks": 2,
      "tankMin": 0.348465,
      "commons": 105,
      "ciMin": 18.294425
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "05:44.36"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261209-130008-c1m4_atrium/auto-20261209-130008-c1m4_atrium.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261209-130008-c1m4_atrium/auto-20261209-130008-c1m4_atrium.dem",
  "id": 205,
  "recorded": "2026-12-09 13:00:08"
},
{
  "map": "c1m2_streets",
  "category": "full-team",
  "bots": [
    "Rochelle"
  ],
  "botsAlive": [
    "Rochelle"
  ],
  "server": "[CSS] Nanjing 1",
  "time": "12:21.03",
  "siMin": 10.849713,
  "date": "2026-12-09",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "y星程",
      "steam": "76561199822355417",
      "si": 22,
      "ci": 18,
      "tank": 22,
      "acc": 19.85,
      "hs": 1.5,
      "ffGiven": 7,
      "ffTaken": 5,
      "alive": "12:21.03",
      "deaths": 0
    },
    {
      "name": "没睡醒",
      "steam": "76561199657798865",
      "si": 24,
      "ci": 24,
      "tank": 25,
      "acc": 27.04,
      "hs": 1.82,
      "ffGiven": 4,
      "ffTaken": 6,
      "alive": "12:21.03",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      22,
      24
    ],
    "ci": [
      18,
      24
    ],
    "tank": [
      22,
      25
    ],
    "acc": [
      19.85,
      27.04
    ],
    "hs": [
      1.5,
      1.82
    ],
    "ffGiven": [
      7,
      4
    ],
    "ffTaken": [
      5,
      6
    ],
    "med": [
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 17,
      "smokers": 18,
      "hunters": 30,
      "jockeys": 23,
      "chargers": 28,
      "spitters": 18,
      "totalSI": 134,
      "siMin": 10.849713,
      "tanks": 13,
      "tankMin": 1.052584,
      "commons": 680,
      "ciMin": 55.058246
    },
    "timeAlive": {
      "full": "12:21.03",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 1,
      "reconnects": 0,
      "joins": 2,
      "teamSwitches": 2,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "3:37.70",
          "steam": "U:1:451105207",
          "name": "No_Name_NoNa",
          "action": "join"
        },
        {
          "time": "3:40.33",
          "steam": "U:1:451105207",
          "name": "No_Name_NoNa",
          "action": "switch"
        },
        {
          "time": "8:12.10",
          "steam": "U:1:337925014",
          "name": "Phoenix",
          "action": "join"
        },
        {
          "time": "8:16.13",
          "steam": "U:1:337925014",
          "name": "Phoenix",
          "action": "switch"
        },
        {
          "time": "8:26.10",
          "steam": "U:1:337925014",
          "name": "Phoenix",
          "action": "leave"
        }
      ]
    }
  },
  "id": 209,
  "recorded": "2026-12-09 17:05:39"
},
{
  "map": "c6m1_riverbank",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "server": "[CSS] Nanjing 1",
  "time": "17:07.26",
  "siMin": 11.564668,
  "date": "2026-12-09",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "y星程",
      "steam": "76561199822355417",
      "si": 18,
      "ci": 26,
      "tank": 17,
      "acc": 33.46,
      "hs": 1.22,
      "ffGiven": 12,
      "ffTaken": 20,
      "alive": "15:26.87",
      "deaths": 1
    },
    {
      "name": "没睡醒",
      "steam": "76561199657798865",
      "si": 6,
      "ci": 13,
      "tank": 12,
      "acc": 48.23,
      "hs": 6.78,
      "ffGiven": 12,
      "ffTaken": 17,
      "alive": "15:27.67",
      "deaths": 1
    },
    {
      "name": "No_Name_NoNa",
      "steam": "76561198411370935",
      "si": 42,
      "ci": 32,
      "tank": 43,
      "acc": 51.61,
      "hs": 3.7,
      "ffGiven": 5,
      "ffTaken": 6,
      "alive": "17:07.26",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      18,
      6,
      42
    ],
    "ci": [
      26,
      13,
      32
    ],
    "tank": [
      17,
      12,
      43
    ],
    "acc": [
      33.46,
      48.23,
      51.61
    ],
    "hs": [
      1.22,
      6.78,
      3.7
    ],
    "ffGiven": [
      12,
      12,
      5
    ],
    "ffTaken": [
      20,
      17,
      6
    ],
    "med": [
      {
        "kits": 1,
        "pills": 2,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 1
      },
      {
        "kits": 1,
        "pills": 3,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 2,
        "p": 2,
        "b": 0
      },
      {
        "m": 0,
        "p": 1,
        "b": 0
      },
      {
        "m": 2,
        "p": 1,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 22,
      "smokers": 39,
      "hunters": 36,
      "jockeys": 40,
      "chargers": 35,
      "spitters": 26,
      "totalSI": 198,
      "siMin": 11.564668,
      "tanks": 19,
      "tankMin": 1.10974,
      "commons": 953,
      "ciMin": 55.662269
    },
    "timeAlive": {
      "full": "17:07.26",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 1,
      "teamSwitches": 1,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "1:48.87",
          "steam": "U:1:337925014",
          "name": "Phoenix",
          "action": "join"
        },
        {
          "time": "1:50.70",
          "steam": "U:1:337925014",
          "name": "Phoenix",
          "action": "switch"
        }
      ]
    }
  },
  "id": 210,
  "recorded": "2026-12-09 17:21:10"
},
{
  "map": "c6m2_bedlam",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "server": "[CSS] Nanjing 1",
  "time": "33:12.66",
  "siMin": 11.110738,
  "date": "2026-12-09",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "y星程",
      "steam": "76561199822355417",
      "si": 6,
      "ci": 17,
      "tank": 17,
      "acc": 34.1,
      "hs": 1.54,
      "ffGiven": 26,
      "ffTaken": 21,
      "alive": "29:44.13",
      "deaths": 1,
      "kills": {
        "hunter": 4,
        "smoker": 3,
        "boomer": 4,
        "charger": 3,
        "jockey": 1,
        "spitter": 6,
        "si": 21,
        "common": 293,
        "tank": 13,
        "total": 327
      },
      "tankDmg": 41594
    },
    {
      "name": "没睡醒",
      "steam": "76561199657798865",
      "si": 4,
      "ci": 12,
      "tank": 16,
      "acc": 36.69,
      "hs": 2.78,
      "ffGiven": 27,
      "ffTaken": 9,
      "alive": "33:12.66",
      "deaths": 0,
      "kills": {
        "hunter": 3,
        "smoker": 2,
        "boomer": 1,
        "charger": 2,
        "jockey": 2,
        "spitter": 4,
        "si": 14,
        "common": 198,
        "tank": 11,
        "total": 223
      },
      "tankDmg": 40488
    },
    {
      "name": "Phoenix",
      "steam": "76561198298190742",
      "si": 66,
      "ci": 37,
      "tank": 33,
      "acc": 63.59,
      "hs": 7.88,
      "ffGiven": 9,
      "ffTaken": 9,
      "alive": "33:12.66",
      "deaths": 0,
      "kills": {
        "hunter": 47,
        "smoker": 61,
        "boomer": 25,
        "charger": 34,
        "jockey": 46,
        "spitter": 30,
        "si": 243,
        "common": 624,
        "tank": 17,
        "total": 884
      },
      "tankDmg": 84273
    },
    {
      "name": "No_Name_NoNa",
      "steam": "76561198411370935",
      "si": 25,
      "ci": 35,
      "tank": 34,
      "acc": 49.74,
      "hs": 3.67,
      "ffGiven": 15,
      "ffTaken": 38,
      "alive": "33:12.66",
      "deaths": 1,
      "kills": {
        "hunter": 11,
        "smoker": 23,
        "boomer": 15,
        "charger": 14,
        "jockey": 18,
        "spitter": 10,
        "si": 91,
        "common": 589,
        "tank": 22,
        "total": 702
      },
      "tankDmg": 85645
    }
  ],
  "stats": {
    "si": [
      6,
      4,
      66,
      25
    ],
    "ci": [
      17,
      12,
      37,
      35
    ],
    "tank": [
      17,
      16,
      33,
      34
    ],
    "acc": [
      34.1,
      36.69,
      63.59,
      49.74
    ],
    "hs": [
      1.54,
      2.78,
      7.88,
      3.67
    ],
    "ffGiven": [
      26,
      27,
      9,
      15
    ],
    "ffTaken": [
      21,
      9,
      9,
      38
    ],
    "med": [
      {
        "kits": 2,
        "pills": 2,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 1
      },
      {
        "kits": 1,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 3,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 3,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 1,
        "b": 0
      },
      {
        "m": 4,
        "p": 1,
        "b": 0
      },
      {
        "m": 1,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 45,
      "smokers": 89,
      "hunters": 65,
      "jockeys": 67,
      "chargers": 53,
      "spitters": 50,
      "totalSI": 369,
      "siMin": 11.110738,
      "tanks": 63,
      "tankMin": 1.896955,
      "commons": 1704,
      "ciMin": 51.308128
    },
    "timeAlive": {
      "full": "33:12.66",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 2,
      "reconnects": 0,
      "joins": 4,
      "teamSwitches": 4,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "4:46.73",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "join"
        },
        {
          "time": "8:52.23",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "leave"
        },
        {
          "time": "15:03.30",
          "steam": "U:1:1253119561",
          "name": "与小猫为伴",
          "action": "join"
        },
        {
          "time": "18:49.07",
          "steam": "U:1:384822849",
          "name": "wen125",
          "action": "join"
        },
        {
          "time": "19:39.27",
          "steam": "U:1:1797391676",
          "name": "符炫",
          "action": "join"
        },
        {
          "time": "28:15.87",
          "steam": "U:1:384822849",
          "name": "wen125",
          "action": "leave"
        },
        {
          "time": "33:12.67",
          "steam": "U:1:1797391676",
          "name": "符炫",
          "action": "switch"
        },
        {
          "time": "33:12.67",
          "steam": "U:1:1253119561",
          "name": "与小猫为伴",
          "action": "switch"
        },
        {
          "time": "33:14.70",
          "steam": "U:1:1253119561",
          "name": "与小猫为伴",
          "action": "switch"
        },
        {
          "time": "33:14.70",
          "steam": "U:1:1797391676",
          "name": "符炫",
          "action": "switch"
        }
      ]
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261209-174031-c6m2_bedlam/auto-20261209-174031-c6m2_bedlam.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261209-174031-c6m2_bedlam/auto-20261209-174031-c6m2_bedlam.dem",
  "id": 211,
  "recorded": "2026-12-09 17:40:31"
},
{
  "map": "c9m1_alleys",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "server": "[CSS] Nanjing 1",
  "time": "23:32.96",
  "siMin": 12.441905,
  "date": "2026-12-09",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Jade",
      "steam": "76561198617985078",
      "si": 37,
      "ci": 45,
      "tank": 14,
      "acc": 36.54,
      "hs": 2.55,
      "ffGiven": 0,
      "ffTaken": 9,
      "alive": "23:32.96",
      "deaths": 0,
      "kills": {
        "hunter": 28,
        "smoker": 17,
        "boomer": 14,
        "charger": 14,
        "jockey": 16,
        "spitter": 19,
        "si": 108,
        "common": 761,
        "tank": 4,
        "total": 873
      },
      "tankDmg": 24019
    },
    {
      "name": "Celester",
      "steam": "76561198708233956",
      "si": 10,
      "ci": 12,
      "tank": 30,
      "acc": 35.29,
      "hs": 2.55,
      "ffGiven": 27,
      "ffTaken": 3,
      "alive": "23:32.96",
      "deaths": 1,
      "kills": {
        "hunter": 3,
        "smoker": 7,
        "boomer": 2,
        "charger": 6,
        "jockey": 5,
        "spitter": 5,
        "si": 28,
        "common": 198,
        "tank": 12,
        "total": 238
      },
      "tankDmg": 52676
    },
    {
      "name": "符炫",
      "steam": "76561199757657404",
      "si": 29,
      "ci": 16,
      "tank": 32,
      "acc": 49.91,
      "hs": 3.69,
      "ffGiven": 15,
      "ffTaken": 21,
      "alive": "23:32.96",
      "deaths": 0,
      "kills": {
        "hunter": 22,
        "smoker": 21,
        "boomer": 6,
        "charger": 12,
        "jockey": 12,
        "spitter": 13,
        "si": 86,
        "common": 266,
        "tank": 15,
        "total": 367
      },
      "tankDmg": 55511
    },
    {
      "name": "No_Name_NoNa",
      "steam": "76561198411370935",
      "si": 24,
      "ci": 27,
      "tank": 25,
      "acc": 35.15,
      "hs": 1.96,
      "ffGiven": 0,
      "ffTaken": 9,
      "alive": "23:32.96",
      "deaths": 0,
      "kills": {
        "hunter": 14,
        "smoker": 19,
        "boomer": 11,
        "charger": 12,
        "jockey": 9,
        "spitter": 6,
        "si": 71,
        "common": 453,
        "tank": 12,
        "total": 536
      },
      "tankDmg": 43957
    }
  ],
  "stats": {
    "si": [
      37,
      10,
      29,
      24
    ],
    "ci": [
      45,
      12,
      16,
      27
    ],
    "tank": [
      14,
      30,
      32,
      25
    ],
    "acc": [
      36.54,
      35.29,
      49.91,
      35.15
    ],
    "hs": [
      2.55,
      2.55,
      3.69,
      1.96
    ],
    "ffGiven": [
      0,
      27,
      15,
      0
    ],
    "ffTaken": [
      9,
      3,
      21,
      9
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 33,
      "smokers": 64,
      "hunters": 67,
      "jockeys": 42,
      "chargers": 44,
      "spitters": 43,
      "totalSI": 293,
      "siMin": 12.441905,
      "tanks": 43,
      "tankMin": 1.825945,
      "commons": 1678,
      "ciMin": 71.254333
    },
    "timeAlive": {
      "full": "23:32.96",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 1,
      "reconnects": 0,
      "joins": 2,
      "teamSwitches": 6,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "1:29.20",
          "steam": "U:1:337925014",
          "name": "Phoenix",
          "action": "leave"
        },
        {
          "time": "5:18.60",
          "steam": "U:1:913377566",
          "name": "远洋 钻石湾",
          "action": "join"
        },
        {
          "time": "6:46.80",
          "steam": "U:1:409055257",
          "name": "Ada is tryin to be better",
          "action": "join"
        },
        {
          "time": "23:32.97",
          "steam": "U:1:409055257",
          "name": "Ada is tryin to be better",
          "action": "switch"
        },
        {
          "time": "23:32.97",
          "steam": "U:1:913377566",
          "name": "远洋 钻石湾",
          "action": "switch"
        },
        {
          "time": "23:32.97",
          "steam": "U:1:1253119561",
          "name": "与小猫为伴",
          "action": "switch"
        },
        {
          "time": "23:35.03",
          "steam": "U:1:1253119561",
          "name": "与小猫为伴",
          "action": "switch"
        },
        {
          "time": "23:35.03",
          "steam": "U:1:913377566",
          "name": "远洋 钻石湾",
          "action": "switch"
        },
        {
          "time": "23:35.03",
          "steam": "U:1:409055257",
          "name": "Ada is tryin to be better",
          "action": "switch"
        }
      ]
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261209-185640-c9m1_alleys/auto-20261209-185640-c9m1_alleys.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261209-185640-c9m1_alleys/auto-20261209-185640-c9m1_alleys.dem",
  "id": 212,
  "recorded": "2026-12-09 18:56:40"
},
{
  "map": "c1m4_atrium",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "13:52.60",
  "siMin": 6.485695,
  "date": "2026-12-09",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "远洋 钻石湾",
      "steam": "76561198873643294",
      "si": 31,
      "ci": 38,
      "tank": 52,
      "acc": 66.35,
      "hs": 8.65,
      "ffGiven": 1,
      "ffTaken": 5,
      "alive": "13:52.60",
      "deaths": 0
    },
    {
      "name": "Cxzstar",
      "steam": "76561198999242989",
      "si": 57,
      "ci": 47,
      "tank": 48,
      "acc": 51.98,
      "hs": 7.71,
      "ffGiven": 5,
      "ffTaken": 0,
      "alive": "13:52.60",
      "deaths": 0
    },
    {
      "name": "符炫",
      "steam": "76561199757657404",
      "si": 0,
      "ci": 2,
      "tank": 0,
      "acc": 13.64,
      "hs": 0,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "1:06.50",
      "deaths": 2,
      "aliveFinal": "2:20.63"
    }
  ],
  "stats": {
    "si": [
      31,
      57,
      0
    ],
    "ci": [
      38,
      47,
      2
    ],
    "tank": [
      52,
      48,
      0
    ],
    "acc": [
      66.35,
      51.98,
      13.64
    ],
    "hs": [
      8.65,
      7.71,
      0
    ],
    "ffGiven": [
      1,
      5,
      0
    ],
    "ffTaken": [
      5,
      0,
      0
    ],
    "med": [
      {
        "kits": 1,
        "pills": 3,
        "defibs": 0,
        "defibUsed": 2,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 2,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 1,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 1,
        "b": 0
      },
      {
        "m": 0,
        "p": 3,
        "b": 1
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 13,
      "smokers": 13,
      "hunters": 18,
      "jockeys": 22,
      "chargers": 14,
      "spitters": 10,
      "totalSI": 90,
      "siMin": 6.485695,
      "tanks": 1,
      "tankMin": 0.072063,
      "commons": 356,
      "ciMin": 25.654527
    },
    "timeAlive": {
      "full": "13:52.60",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 1,
      "teamSwitches": 1,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "3:33.63",
          "steam": "U:1:1163919725",
          "name": "金毛",
          "action": "join"
        },
        {
          "time": "3:33.63",
          "steam": "U:1:1163919725",
          "name": "金毛",
          "action": "switch"
        }
      ]
    }
  },
  "id": 213,
  "recorded": "2026-12-09 19:27:27"
},
{
  "map": "c13m4_cutthroatcreek",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "62:24.10",
  "siMin": 16.602119,
  "date": "2026-12-09",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "远洋 钻石湾",
      "steam": "76561198873643294",
      "si": 24,
      "ci": 7,
      "tank": 23,
      "acc": 49.77,
      "hs": 4.23,
      "ffGiven": 8,
      "ffTaken": 16,
      "alive": "62:16.03",
      "deaths": 1,
      "kills": {
        "hunter": 34,
        "smoker": 70,
        "boomer": 40,
        "charger": 38,
        "jockey": 35,
        "spitter": 31,
        "si": 248,
        "common": 305,
        "tank": 20,
        "total": 573
      },
      "tankDmg": 147783
    },
    {
      "name": "Cxzstar",
      "steam": "76561198999242989",
      "si": 22,
      "ci": 46,
      "tank": 30,
      "acc": 52.39,
      "hs": 9.17,
      "ffGiven": 8,
      "ffTaken": 27,
      "alive": "62:24.10",
      "deaths": 0,
      "kills": {
        "hunter": 38,
        "smoker": 40,
        "boomer": 33,
        "charger": 47,
        "jockey": 41,
        "spitter": 25,
        "si": 224,
        "common": 1956,
        "tank": 53,
        "total": 2233
      },
      "tankDmg": 187809
    },
    {
      "name": "符炫",
      "steam": "76561199757657404",
      "si": 22,
      "ci": 13,
      "tank": 20,
      "acc": 45.44,
      "hs": 4.05,
      "ffGiven": 24,
      "ffTaken": 25,
      "alive": "62:20.63",
      "deaths": 1,
      "kills": {
        "hunter": 36,
        "smoker": 43,
        "boomer": 31,
        "charger": 32,
        "jockey": 50,
        "spitter": 33,
        "si": 225,
        "common": 558,
        "tank": 37,
        "total": 820
      },
      "tankDmg": 126147
    },
    {
      "name": "金毛",
      "steam": "76561199124185453",
      "si": 33,
      "ci": 34,
      "tank": 27,
      "acc": 59.4,
      "hs": 10.58,
      "ffGiven": 45,
      "ffTaken": 17,
      "alive": "61:37.30",
      "deaths": 1,
      "kills": {
        "hunter": 75,
        "smoker": 63,
        "boomer": 39,
        "charger": 53,
        "jockey": 59,
        "spitter": 50,
        "si": 339,
        "common": 1446,
        "tank": 47,
        "total": 1832
      },
      "tankDmg": 170654
    }
  ],
  "stats": {
    "si": [
      24,
      22,
      22,
      33
    ],
    "ci": [
      7,
      46,
      13,
      34
    ],
    "tank": [
      23,
      30,
      20,
      27
    ],
    "acc": [
      49.77,
      52.39,
      45.44,
      59.4
    ],
    "hs": [
      4.23,
      9.17,
      4.05,
      10.58
    ],
    "ffGiven": [
      8,
      8,
      24,
      45
    ],
    "ffTaken": [
      16,
      27,
      25,
      17
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 3,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 1
      },
      {
        "kits": 0,
        "pills": 2,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 2,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 1,
        "p": 0,
        "b": 0
      },
      {
        "m": 1,
        "p": 1,
        "b": 0
      },
      {
        "m": 2,
        "p": 0,
        "b": 1
      },
      {
        "m": 2,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 143,
      "smokers": 216,
      "hunters": 183,
      "jockeys": 185,
      "chargers": 170,
      "spitters": 139,
      "totalSI": 1036,
      "siMin": 16.602119,
      "tanks": 157,
      "tankMin": 2.515958,
      "commons": 4265,
      "ciMin": 68.347534
    },
    "timeAlive": {
      "full": "62:24.10",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 6,
      "reconnects": 1,
      "joins": 5,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "13:01.63",
          "steam": "U:1:333041428",
          "name": "調理農務系很有趣",
          "action": "join"
        },
        {
          "time": "13:02.80",
          "steam": "U:1:333041428",
          "name": "調理農務系很有趣",
          "action": "leave"
        },
        {
          "time": "13:10.53",
          "steam": "U:1:333041428",
          "name": "調理農務系很有趣",
          "action": "join"
        },
        {
          "time": "21:49.57",
          "steam": "U:1:1845222596",
          "name": "爆刘继芬",
          "action": "join"
        },
        {
          "time": "21:57.37",
          "steam": "U:1:1747269814",
          "name": "求生小小生",
          "action": "join"
        },
        {
          "time": "24:59.83",
          "steam": "U:1:847445173",
          "name": "Overlord_Error",
          "action": "leave"
        },
        {
          "time": "28:20.40",
          "steam": "U:1:1747269814",
          "name": "求生小小生",
          "action": "leave"
        },
        {
          "time": "38:38.27",
          "steam": "U:1:333041428",
          "name": "調理農務系很有趣",
          "action": "leave"
        },
        {
          "time": "40:47.77",
          "steam": "U:1:1845222596",
          "name": "爆刘继芬",
          "action": "leave"
        },
        {
          "time": "46:18.63",
          "steam": "U:1:409055257",
          "name": "Ada is tryin to be better",
          "action": "join"
        },
        {
          "time": "60:14.73",
          "steam": "U:1:409055257",
          "name": "Ada is tryin to be better",
          "action": "leave"
        }
      ]
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261209-194424-c13m4_cutthroatcreek/auto-20261209-194424-c13m4_cutthroatcreek.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261209-194424-c13m4_cutthroatcreek/auto-20261209-194424-c13m4_cutthroatcreek.dem",
  "id": 214,
  "recorded": "2026-12-09 19:44:24"
},
{
  "map": "c2m4_barns",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "25:12.33",
  "siMin": 11.188008,
  "date": "2026-12-09",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "爆刘继芬",
      "steam": "76561199805488324",
      "si": 11,
      "ci": 17,
      "tank": 20,
      "acc": 27.26,
      "hs": 2.04,
      "ffGiven": 6,
      "ffTaken": 3,
      "alive": "24:09.03",
      "deaths": 1,
      "kills": {
        "hunter": 10,
        "smoker": 6,
        "boomer": 6,
        "charger": 1,
        "jockey": 6,
        "spitter": 2,
        "si": 31,
        "common": 258,
        "tank": 10,
        "total": 299
      },
      "tankDmg": 33517
    },
    {
      "name": "Cxzstar",
      "steam": "76561198999242989",
      "si": 18,
      "ci": 33,
      "tank": 25,
      "acc": 38.49,
      "hs": 2.84,
      "ffGiven": 5,
      "ffTaken": 5,
      "alive": "25:12.33",
      "deaths": 0,
      "kills": {
        "hunter": 6,
        "smoker": 11,
        "boomer": 7,
        "charger": 9,
        "jockey": 10,
        "spitter": 9,
        "si": 52,
        "common": 506,
        "tank": 10,
        "total": 568
      },
      "tankDmg": 41419
    },
    {
      "name": "符炫",
      "steam": "76561199757657404",
      "si": 35,
      "ci": 33,
      "tank": 25,
      "acc": 43.72,
      "hs": 3.44,
      "ffGiven": 4,
      "ffTaken": 4,
      "alive": "24:17.33",
      "deaths": 1,
      "kills": {
        "hunter": 28,
        "smoker": 11,
        "boomer": 14,
        "charger": 21,
        "jockey": 14,
        "spitter": 12,
        "si": 100,
        "common": 505,
        "tank": 11,
        "total": 616
      },
      "tankDmg": 40216
    },
    {
      "name": "天蛙",
      "steam": "76561199082399836",
      "si": 35,
      "ci": 17,
      "tank": 30,
      "acc": 49.25,
      "hs": 3.05,
      "ffGiven": 6,
      "ffTaken": 9,
      "alive": "25:01.57",
      "deaths": 1,
      "kills": {
        "hunter": 17,
        "smoker": 31,
        "boomer": 8,
        "charger": 19,
        "jockey": 14,
        "spitter": 10,
        "si": 99,
        "common": 260,
        "tank": 10,
        "total": 369
      },
      "tankDmg": 48880
    }
  ],
  "stats": {
    "si": [
      11,
      18,
      35,
      35
    ],
    "ci": [
      17,
      33,
      33,
      17
    ],
    "tank": [
      20,
      25,
      25,
      30
    ],
    "acc": [
      27.26,
      38.49,
      43.72,
      49.25
    ],
    "hs": [
      2.04,
      2.84,
      3.44,
      3.05
    ],
    "ffGiven": [
      6,
      5,
      4,
      6
    ],
    "ffTaken": [
      3,
      5,
      4,
      9
    ],
    "med": [
      {
        "kits": 1,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 2
      },
      {
        "kits": 1,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 2,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 3,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 1,
        "p": 3,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 35,
      "smokers": 59,
      "hunters": 61,
      "jockeys": 44,
      "chargers": 50,
      "spitters": 33,
      "totalSI": 282,
      "siMin": 11.188008,
      "tanks": 41,
      "tankMin": 1.626625,
      "commons": 1529,
      "ciMin": 60.66122
    },
    "timeAlive": {
      "full": "25:12.33",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 1,
      "reconnects": 1,
      "joins": 3,
      "teamSwitches": 4,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "8:13.97",
          "steam": "U:1:409055257",
          "name": "Ada is tryin to be better",
          "action": "join"
        },
        {
          "time": "9:09.23",
          "steam": "U:1:1747269814",
          "name": "求生小小生",
          "action": "join"
        },
        {
          "time": "13:37.97",
          "steam": "U:1:1747269814",
          "name": "求生小小生",
          "action": "leave"
        },
        {
          "time": "14:34.33",
          "steam": "U:1:1747269814",
          "name": "求生小小生",
          "action": "join"
        },
        {
          "time": "25:12.33",
          "steam": "U:1:1747269814",
          "name": "求生小小生",
          "action": "switch"
        },
        {
          "time": "25:12.33",
          "steam": "U:1:409055257",
          "name": "Ada is tryin to be better",
          "action": "switch"
        },
        {
          "time": "25:14.33",
          "steam": "U:1:409055257",
          "name": "Ada is tryin to be better",
          "action": "switch"
        },
        {
          "time": "25:14.33",
          "steam": "U:1:1747269814",
          "name": "求生小小生",
          "action": "switch"
        }
      ]
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261209-205930-c2m4_barns/auto-20261209-205930-c2m4_barns.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261209-205930-c2m4_barns/auto-20261209-205930-c2m4_barns.dem",
  "id": 215,
  "recorded": "2026-12-09 20:59:30"
},
{
  "map": "c10m5_houseboat",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "server": "[CSS] Nanjing 1",
  "time": "26:02.90",
  "siMin": 14.434702,
  "date": "2026-12-09",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "小龙虾",
      "steam": "76561199802535334",
      "si": 26,
      "ci": 12,
      "tank": 30,
      "acc": 46.37,
      "hs": 3.25,
      "ffGiven": 2,
      "ffTaken": 0,
      "alive": "23:43.17",
      "deaths": 1,
      "kills": {
        "hunter": 11,
        "smoker": 25,
        "boomer": 13,
        "charger": 20,
        "jockey": 12,
        "spitter": 16,
        "si": 97,
        "common": 247,
        "tank": 17,
        "total": 361
      },
      "tankDmg": 59619
    },
    {
      "name": "ヰ世界情緒",
      "steam": "76561199076925118",
      "si": 25,
      "ci": 30,
      "tank": 24,
      "acc": 50.18,
      "hs": 4.05,
      "ffGiven": 2,
      "ffTaken": 5,
      "alive": "26:02.90",
      "deaths": 0,
      "kills": {
        "hunter": 17,
        "smoker": 11,
        "boomer": 8,
        "charger": 18,
        "jockey": 28,
        "spitter": 13,
        "si": 95,
        "common": 602,
        "tank": 14,
        "total": 711
      },
      "tankDmg": 47893
    },
    {
      "name": "与小猫为伴",
      "steam": "76561199213385289",
      "si": 33,
      "ci": 23,
      "tank": 30,
      "acc": 40.05,
      "hs": 2.62,
      "ffGiven": 9,
      "ffTaken": 0,
      "alive": "26:02.90",
      "deaths": 0,
      "kills": {
        "hunter": 16,
        "smoker": 25,
        "boomer": 18,
        "charger": 28,
        "jockey": 16,
        "spitter": 20,
        "si": 123,
        "common": 461,
        "tank": 7,
        "total": 591
      },
      "tankDmg": 58072
    },
    {
      "name": "No_Name_NoNa",
      "steam": "76561198411370935",
      "si": 16,
      "ci": 34,
      "tank": 15,
      "acc": 28.1,
      "hs": 1.56,
      "ffGiven": 0,
      "ffTaken": 8,
      "alive": "26:02.90",
      "deaths": 1,
      "kills": {
        "hunter": 11,
        "smoker": 3,
        "boomer": 4,
        "charger": 18,
        "jockey": 18,
        "spitter": 7,
        "si": 61,
        "common": 674,
        "tank": 10,
        "total": 745
      },
      "tankDmg": 30244
    }
  ],
  "stats": {
    "si": [
      26,
      25,
      33,
      16
    ],
    "ci": [
      12,
      30,
      23,
      34
    ],
    "tank": [
      30,
      24,
      30,
      15
    ],
    "acc": [
      46.37,
      50.18,
      40.05,
      28.1
    ],
    "hs": [
      3.25,
      4.05,
      2.62,
      1.56
    ],
    "ffGiven": [
      2,
      2,
      9,
      0
    ],
    "ffTaken": [
      0,
      5,
      0,
      8
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 1
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 2,
        "b": 0
      },
      {
        "m": 0,
        "p": 1,
        "b": 1
      }
    ],
    "teamKills": {
      "boomers": 43,
      "smokers": 64,
      "hunters": 55,
      "jockeys": 74,
      "chargers": 84,
      "spitters": 56,
      "totalSI": 376,
      "siMin": 14.434702,
      "tanks": 48,
      "tankMin": 1.842728,
      "commons": 1984,
      "ciMin": 76.166091
    },
    "timeAlive": {
      "full": "26:02.90",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 4,
      "reconnects": 0,
      "joins": 4,
      "teamSwitches": 2,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "0:12.77",
          "steam": "U:1:747968228",
          "name": "Celester",
          "action": "join"
        },
        {
          "time": "1:29.93",
          "steam": "U:1:747968228",
          "name": "Celester",
          "action": "leave"
        },
        {
          "time": "9:48.13",
          "steam": "U:1:409055257",
          "name": "Ada is tryin to be better",
          "action": "join"
        },
        {
          "time": "13:24.20",
          "steam": "U:1:333041428",
          "name": "調理農務系很有趣",
          "action": "leave"
        },
        {
          "time": "16:14.27",
          "steam": "U:1:913377566",
          "name": "远洋 钻石湾",
          "action": "join"
        },
        {
          "time": "17:01.27",
          "steam": "U:1:1047727086",
          "name": "圆蛤镇突击手皮特",
          "action": "join"
        },
        {
          "time": "17:50.67",
          "steam": "U:1:1047727086",
          "name": "圆蛤镇突击手皮特",
          "action": "leave"
        },
        {
          "time": "22:46.90",
          "steam": "U:1:913377566",
          "name": "远洋 钻石湾",
          "action": "leave"
        },
        {
          "time": "26:02.90",
          "steam": "U:1:409055257",
          "name": "Ada is tryin to be better",
          "action": "switch"
        },
        {
          "time": "26:04.97",
          "steam": "U:1:409055257",
          "name": "Ada is tryin to be better",
          "action": "switch"
        }
      ]
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261209-203527-c10m5_houseboat/auto-20261209-203527-c10m5_houseboat.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261209-203527-c10m5_houseboat/auto-20261209-203527-c10m5_houseboat.dem",
  "id": 216,
  "recorded": "2026-12-09 20:35:27"
},
{
  "map": "c10m5_houseboat",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "server": "[CSS] Nanjing 1",
  "time": "51:50.70",
  "siMin": 15.257014,
  "date": "2026-12-09",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "小龙虾",
      "steam": "76561199802535334",
      "si": 24,
      "ci": 30,
      "tank": 24,
      "acc": 47.84,
      "hs": 4.25,
      "ffGiven": 6,
      "ffTaken": 2,
      "alive": "49:08.10",
      "deaths": 1,
      "kills": {
        "hunter": 35,
        "smoker": 22,
        "boomer": 29,
        "charger": 27,
        "jockey": 57,
        "spitter": 21,
        "si": 191,
        "common": 1398,
        "tank": 38,
        "total": 1627
      },
      "tankDmg": 122643
    },
    {
      "name": "ヰ世界情緒",
      "steam": "76561199076925118",
      "si": 0,
      "ci": 0,
      "tank": 0,
      "acc": 0,
      "hs": 0,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "48:01.30",
      "deaths": 1,
      "kills": {
        "hunter": 0,
        "smoker": 0,
        "boomer": 0,
        "charger": 0,
        "jockey": 0,
        "spitter": 0,
        "si": 0,
        "common": 0,
        "tank": 33,
        "total": 33
      },
      "tankDmg": 0
    },
    {
      "name": "与小猫为伴",
      "steam": "76561199213385289",
      "si": 25,
      "ci": 13,
      "tank": 36,
      "acc": 51.64,
      "hs": 3.15,
      "ffGiven": 7,
      "ffTaken": 14,
      "alive": "51:50.70",
      "deaths": 0,
      "kills": {
        "hunter": 25,
        "smoker": 40,
        "boomer": 38,
        "charger": 40,
        "jockey": 12,
        "spitter": 43,
        "si": 198,
        "common": 615,
        "tank": 23,
        "total": 836
      },
      "tankDmg": 181936
    },
    {
      "name": "No_Name_NoNa",
      "steam": "76561198411370935",
      "si": 16,
      "ci": 33,
      "tank": 16,
      "acc": 31.78,
      "hs": 2.05,
      "ffGiven": 9,
      "ffTaken": 5,
      "alive": "49:55.77",
      "deaths": 1,
      "kills": {
        "hunter": 29,
        "smoker": 8,
        "boomer": 6,
        "charger": 38,
        "jockey": 34,
        "spitter": 15,
        "si": 130,
        "common": 1530,
        "tank": 33,
        "total": 1693
      },
      "tankDmg": 82592
    }
  ],
  "stats": {
    "si": [
      24,
      0,
      25,
      16
    ],
    "ci": [
      30,
      0,
      13,
      33
    ],
    "tank": [
      24,
      0,
      36,
      16
    ],
    "acc": [
      47.84,
      0,
      51.64,
      31.78
    ],
    "hs": [
      4.25,
      0,
      3.15,
      2.05
    ],
    "ffGiven": [
      6,
      0,
      7,
      9
    ],
    "ffTaken": [
      2,
      0,
      14,
      5
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 1,
        "defibUsed": 0,
        "adr": 1
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 1,
        "adr": 2
      },
      {
        "kits": 1,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 1,
        "p": 1,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 1,
        "p": 2,
        "b": 1
      },
      {
        "m": 1,
        "p": 1,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 98,
      "smokers": 145,
      "hunters": 143,
      "jockeys": 148,
      "chargers": 142,
      "spitters": 115,
      "totalSI": 791,
      "siMin": 15.257014,
      "tanks": 127,
      "tankMin": 2.449609,
      "commons": 4620,
      "ciMin": 89.11177
    },
    "timeAlive": {
      "full": "51:50.70",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 5,
      "reconnects": 2,
      "joins": 8,
      "teamSwitches": 10,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "2:54.20",
          "steam": "U:1:409055257",
          "name": "Ada is tryin to be better",
          "action": "leave"
        },
        {
          "time": "3:53.23",
          "steam": "U:1:1747269814",
          "name": "求生小小生",
          "action": "join"
        },
        {
          "time": "4:03.27",
          "steam": "U:1:1747269814",
          "name": "求生小小生",
          "action": "leave"
        },
        {
          "time": "15:55.17",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "join"
        },
        {
          "time": "16:52.20",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "leave"
        },
        {
          "time": "32:47.13",
          "steam": "U:1:409055257",
          "name": "Ada is tryin to be better",
          "action": "join"
        },
        {
          "time": "37:11.37",
          "steam": "U:1:1248479084",
          "name": "Vanilla",
          "action": "join"
        },
        {
          "time": "44:22.57",
          "steam": "U:1:747968228",
          "name": "Celester",
          "action": "join"
        },
        {
          "time": "44:38.00",
          "steam": "U:1:747968228",
          "name": "Celester",
          "action": "leave"
        },
        {
          "time": "47:49.17",
          "steam": "U:1:747968228",
          "name": "Celester",
          "action": "join"
        },
        {
          "time": "49:02.13",
          "steam": "U:1:747968228",
          "name": "Celester",
          "action": "leave"
        },
        {
          "time": "49:41.97",
          "steam": "U:1:1116659390",
          "name": "ヰ世界情緒",
          "action": "switch"
        },
        {
          "time": "49:52.60",
          "steam": "U:1:747968228",
          "name": "Celester",
          "action": "join"
        },
        {
          "time": "49:52.60",
          "steam": "U:1:747968228",
          "name": "Celester",
          "action": "switch"
        },
        {
          "time": "51:37.00",
          "steam": "U:1:1845222596",
          "name": "爆刘继芬",
          "action": "join"
        },
        {
          "time": "51:50.70",
          "steam": "U:1:1116659390",
          "name": "ヰ世界情緒",
          "action": "switch"
        },
        {
          "time": "51:50.70",
          "steam": "U:1:1248479084",
          "name": "Vanilla",
          "action": "switch"
        },
        {
          "time": "51:50.70",
          "steam": "U:1:1845222596",
          "name": "爆刘继芬",
          "action": "switch"
        },
        {
          "time": "51:50.70",
          "steam": "U:1:409055257",
          "name": "Ada is tryin to be better",
          "action": "switch"
        },
        {
          "time": "51:52.73",
          "steam": "U:1:1116659390",
          "name": "ヰ世界情緒",
          "action": "switch"
        },
        {
          "time": "51:52.73",
          "steam": "U:1:1248479084",
          "name": "Vanilla",
          "action": "switch"
        },
        {
          "time": "51:52.73",
          "steam": "U:1:1845222596",
          "name": "爆刘继芬",
          "action": "switch"
        },
        {
          "time": "51:52.73",
          "steam": "U:1:409055257",
          "name": "Ada is tryin to be better",
          "action": "switch"
        }
      ]
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261209-210424-c10m5_houseboat/auto-20261209-210424-c10m5_houseboat.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261209-210424-c10m5_houseboat/auto-20261209-210424-c10m5_houseboat.dem",
  "id": 217,
  "recorded": "2026-12-09 21:04:24"
},
{
  "map": "c9m2_lots",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "server": "[CSS] Nanjing 2",
  "time": "23:23.06",
  "siMin": 15.950772,
  "date": "2026-12-09",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Cxzstar",
      "steam": "76561198999242989",
      "si": 33,
      "ci": 27,
      "tank": 25,
      "acc": 41.37,
      "hs": 3.73,
      "ffGiven": 15,
      "ffTaken": 11,
      "alive": "23:23.06",
      "deaths": 0,
      "kills": {
        "hunter": 30,
        "smoker": 16,
        "boomer": 9,
        "charger": 27,
        "jockey": 31,
        "spitter": 11,
        "si": 124,
        "common": 523,
        "tank": 5,
        "total": 652
      },
      "tankDmg": 44601
    },
    {
      "name": "求生小小生",
      "steam": "76561199707535542",
      "si": 20,
      "ci": 36,
      "tank": 26,
      "acc": 47.33,
      "hs": 4.51,
      "ffGiven": 2,
      "ffTaken": 15,
      "alive": "23:23.06",
      "deaths": 0,
      "kills": {
        "hunter": 13,
        "smoker": 20,
        "boomer": 10,
        "charger": 8,
        "jockey": 13,
        "spitter": 10,
        "si": 74,
        "common": 687,
        "tank": 7,
        "total": 768
      },
      "tankDmg": 47880
    },
    {
      "name": "符炫",
      "steam": "76561199757657404",
      "si": 28,
      "ci": 20,
      "tank": 23,
      "acc": 45.54,
      "hs": 3.64,
      "ffGiven": 12,
      "ffTaken": 7,
      "alive": "23:23.06",
      "deaths": 0,
      "kills": {
        "hunter": 14,
        "smoker": 7,
        "boomer": 16,
        "charger": 17,
        "jockey": 33,
        "spitter": 18,
        "si": 105,
        "common": 385,
        "tank": 13,
        "total": 503
      },
      "tankDmg": 42067
    },
    {
      "name": "天蛙",
      "steam": "76561199082399836",
      "si": 19,
      "ci": 17,
      "tank": 26,
      "acc": 30.77,
      "hs": 2.18,
      "ffGiven": 4,
      "ffTaken": 0,
      "alive": "23:08.70",
      "deaths": 1,
      "kills": {
        "hunter": 16,
        "smoker": 17,
        "boomer": 5,
        "charger": 13,
        "jockey": 11,
        "spitter": 8,
        "si": 70,
        "common": 319,
        "tank": 19,
        "total": 408
      },
      "tankDmg": 46284
    }
  ],
  "stats": {
    "si": [
      33,
      20,
      28,
      19
    ],
    "ci": [
      27,
      36,
      20,
      17
    ],
    "tank": [
      25,
      26,
      23,
      26
    ],
    "acc": [
      41.37,
      47.33,
      45.54,
      30.77
    ],
    "hs": [
      3.73,
      4.51,
      3.64,
      2.18
    ],
    "ffGiven": [
      15,
      2,
      12,
      4
    ],
    "ffTaken": [
      11,
      15,
      7,
      0
    ],
    "med": [
      {
        "kits": 1,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 1,
        "p": 0,
        "b": 0
      },
      {
        "m": 1,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 1,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 40,
      "smokers": 60,
      "hunters": 73,
      "jockeys": 88,
      "chargers": 65,
      "spitters": 47,
      "totalSI": 373,
      "siMin": 15.950772,
      "tanks": 44,
      "tankMin": 1.881592,
      "commons": 1914,
      "ciMin": 81.849273
    },
    "timeAlive": {
      "full": "23:23.06",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 1,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 2,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "3:18.37",
          "steam": "U:1:409055257",
          "name": "Ada is tryin to be better",
          "action": "leave"
        },
        {
          "time": "23:23.07",
          "steam": "U:1:1845222596",
          "name": "爆刘继芬",
          "action": "switch"
        },
        {
          "time": "23:25.13",
          "steam": "U:1:1845222596",
          "name": "爆刘继芬",
          "action": "switch"
        }
      ]
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261209-213150-c9m2_lots/auto-20261209-213150-c9m2_lots.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261209-213150-c9m2_lots/auto-20261209-213150-c9m2_lots.dem",
  "id": 218,
  "recorded": "2026-12-09 21:31:50"
},
{
  "map": "c11m2_offices",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "substitution": null,
  "server": "[CSS] Nanjing 1",
  "time": "91:15.83",
  "siMin": 9.379393,
  "date": "2026-12-09",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "小龙虾",
      "steam": "76561199802535334",
      "si": 22,
      "ci": 31,
      "tank": 21,
      "acc": 47.54,
      "hs": 3.4,
      "ffGiven": 25,
      "ffTaken": 19,
      "alive": "89:02.87",
      "deaths": 1,
      "kills": {
        "hunter": 54,
        "smoker": 35,
        "boomer": 20,
        "charger": 22,
        "jockey": 39,
        "spitter": 19,
        "si": 189,
        "common": 2502,
        "tank": 62,
        "total": 2753
      },
      "tankDmg": 213168
    },
    {
      "name": "鲨鱼搅拌机",
      "steam": "76561199442123532",
      "si": 55,
      "ci": 25,
      "tank": 33,
      "acc": 48.76,
      "hs": 2.77,
      "ffGiven": 21,
      "ffTaken": 9,
      "alive": "91:15.83",
      "deaths": 0,
      "kills": {
        "hunter": 52,
        "smoker": 177,
        "boomer": 32,
        "charger": 34,
        "jockey": 77,
        "spitter": 100,
        "si": 472,
        "common": 2061,
        "tank": 78,
        "total": 2611
      },
      "tankDmg": 334909
    },
    {
      "name": "No_Name_NoNa",
      "steam": "76561198411370935",
      "si": 15,
      "ci": 16,
      "tank": 13,
      "acc": 35.95,
      "hs": 1.89,
      "ffGiven": 26,
      "ffTaken": 13,
      "alive": "89:29.07",
      "deaths": 1,
      "kills": {
        "hunter": 22,
        "smoker": 30,
        "boomer": 14,
        "charger": 21,
        "jockey": 22,
        "spitter": 17,
        "si": 126,
        "common": 1336,
        "tank": 37,
        "total": 1499
      },
      "tankDmg": 127561
    },
    {
      "name": "Vanilla",
      "steam": "76561199208744812",
      "si": 8,
      "ci": 28,
      "tank": 32,
      "acc": 52.22,
      "hs": 2.37,
      "ffGiven": 7,
      "ffTaken": 38,
      "alive": "90:51.73",
      "deaths": 1,
      "kills": {
        "hunter": 20,
        "smoker": 16,
        "boomer": 6,
        "charger": 9,
        "jockey": 12,
        "spitter": 6,
        "si": 69,
        "common": 2274,
        "tank": 73,
        "total": 2416
      },
      "tankDmg": 325270
    }
  ],
  "stats": {
    "si": [
      22,
      55,
      15,
      8
    ],
    "ci": [
      31,
      25,
      16,
      28
    ],
    "tank": [
      21,
      33,
      13,
      32
    ],
    "acc": [
      47.54,
      48.76,
      35.95,
      52.22
    ],
    "hs": [
      3.4,
      2.77,
      1.89,
      2.37
    ],
    "ffGiven": [
      25,
      21,
      26,
      7
    ],
    "ffTaken": [
      19,
      9,
      13,
      38
    ],
    "med": [
      {
        "kits": 1,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 1
      },
      {
        "kits": 1,
        "pills": 5,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 1
      },
      {
        "kits": 1,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 3,
        "pills": 3,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 1,
        "p": 1,
        "b": 1
      },
      {
        "m": 3,
        "p": 4,
        "b": 0
      },
      {
        "m": 1,
        "p": 0,
        "b": 0
      },
      {
        "m": 2,
        "p": 1,
        "b": 1
      }
    ],
    "teamKills": {
      "boomers": 72,
      "smokers": 258,
      "hunters": 148,
      "jockeys": 150,
      "chargers": 86,
      "spitters": 142,
      "totalSI": 856,
      "siMin": 9.379393,
      "tanks": 250,
      "tankMin": 2.739309,
      "commons": 8173,
      "ciMin": 89.553489
    },
    "timeAlive": {
      "full": "91:15.83",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 10,
      "reconnects": 2,
      "joins": 8,
      "teamSwitches": 4,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "0:10.73",
          "steam": "U:1:747968228",
          "name": "Celester",
          "action": "leave"
        },
        {
          "time": "18:14.37",
          "steam": "U:1:747968228",
          "name": "Celester",
          "action": "join"
        },
        {
          "time": "21:00.43",
          "steam": "U:1:747968228",
          "name": "Celester",
          "action": "leave"
        },
        {
          "time": "21:41.30",
          "steam": "U:1:1834936217",
          "name": "Rosexi",
          "action": "join"
        },
        {
          "time": "28:11.40",
          "steam": "U:1:747968228",
          "name": "Celester",
          "action": "join"
        },
        {
          "time": "34:07.33",
          "steam": "U:1:382068217",
          "name": "Hollis",
          "action": "join"
        },
        {
          "time": "36:15.53",
          "steam": "U:1:382068217",
          "name": "Hollis",
          "action": "leave"
        },
        {
          "time": "37:08.33",
          "steam": "U:1:1797391676",
          "name": "符炫",
          "action": "join"
        },
        {
          "time": "40:20.20",
          "steam": "U:1:152998314",
          "name": "21 SKAVAGE",
          "action": "join"
        },
        {
          "time": "43:43.23",
          "steam": "U:1:747968228",
          "name": "Celester",
          "action": "leave"
        },
        {
          "time": "44:58.63",
          "steam": "U:1:152998314",
          "name": "21 SKAVAGE",
          "action": "leave"
        },
        {
          "time": "52:38.63",
          "steam": "U:1:1834936217",
          "name": "Rosexi",
          "action": "leave"
        },
        {
          "time": "53:08.80",
          "steam": "U:1:1797391676",
          "name": "符炫",
          "action": "leave"
        },
        {
          "time": "55:30.20",
          "steam": "U:1:747968228",
          "name": "Celester",
          "action": "join"
        },
        {
          "time": "61:05.60",
          "steam": "U:1:747968228",
          "name": "Celester",
          "action": "leave"
        },
        {
          "time": "66:00.17",
          "steam": "U:1:1248479084",
          "name": "Vanilla",
          "action": "switch"
        },
        {
          "time": "66:11.73",
          "steam": "U:1:1248479084",
          "name": "Vanilla",
          "action": "switch"
        },
        {
          "time": "75:18.33",
          "steam": "U:1:1133650991",
          "name": "命运中的男人",
          "action": "leave"
        },
        {
          "time": "83:27.73",
          "steam": "U:1:1116659390",
          "name": "ヰ世界情緒",
          "action": "leave"
        },
        {
          "time": "88:12.77",
          "steam": "U:1:1116659390",
          "name": "ヰ世界情緒",
          "action": "join"
        },
        {
          "time": "91:15.83",
          "steam": "U:1:1116659390",
          "name": "ヰ世界情緒",
          "action": "switch"
        },
        {
          "time": "91:17.93",
          "steam": "U:1:1116659390",
          "name": "ヰ世界情緒",
          "action": "switch"
        }
      ]
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261209-224607-c11m2_offices/auto-20261209-224607-c11m2_offices.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261209-224607-c11m2_offices/auto-20261209-224607-c11m2_offices.dem",
  "id": 219,
  "recorded": "2026-12-09 22:46:07"
},
{
  "map": "c6m3_port",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "substitution": null,
  "server": "[CSS] Nanjing 2",
  "time": "23:14.23",
  "siMin": 13.900112,
  "date": "2026-12-09",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Cxzstar",
      "steam": "76561198999242989",
      "si": 34,
      "ci": 38,
      "tank": 21,
      "acc": 44.22,
      "hs": 3.98,
      "ffGiven": 8,
      "ffTaken": 59,
      "alive": "22:26.27",
      "deaths": 1,
      "kills": {
        "hunter": 26,
        "smoker": 15,
        "boomer": 16,
        "charger": 20,
        "jockey": 15,
        "spitter": 17,
        "si": 109,
        "common": 631,
        "tank": 9,
        "total": 749
      },
      "tankDmg": 35368
    },
    {
      "name": "求生小小生",
      "steam": "76561199707535542",
      "si": 22,
      "ci": 26,
      "tank": 23,
      "acc": 42.33,
      "hs": 2.33,
      "ffGiven": 7,
      "ffTaken": 56,
      "alive": "22:42.67",
      "deaths": 1,
      "kills": {
        "hunter": 9,
        "smoker": 18,
        "boomer": 9,
        "charger": 11,
        "jockey": 17,
        "spitter": 8,
        "si": 72,
        "common": 439,
        "tank": 8,
        "total": 519
      },
      "tankDmg": 39253
    },
    {
      "name": "符炫",
      "steam": "76561199757657404",
      "si": 20,
      "ci": 14,
      "tank": 33,
      "acc": 47.98,
      "hs": 2.8,
      "ffGiven": 16,
      "ffTaken": 4,
      "alive": "23:00.77",
      "deaths": 1,
      "kills": {
        "hunter": 13,
        "smoker": 5,
        "boomer": 9,
        "charger": 20,
        "jockey": 8,
        "spitter": 9,
        "si": 64,
        "common": 236,
        "tank": 12,
        "total": 312
      },
      "tankDmg": 56399
    },
    {
      "name": "天蛙",
      "steam": "76561199082399836",
      "si": 24,
      "ci": 21,
      "tank": 24,
      "acc": 57.54,
      "hs": 4.34,
      "ffGiven": 97,
      "ffTaken": 9,
      "alive": "23:14.23",
      "deaths": 0,
      "kills": {
        "hunter": 9,
        "smoker": 25,
        "boomer": 10,
        "charger": 13,
        "jockey": 10,
        "spitter": 11,
        "si": 78,
        "common": 355,
        "tank": 14,
        "total": 447
      },
      "tankDmg": 40630
    }
  ],
  "stats": {
    "si": [
      34,
      22,
      20,
      24
    ],
    "ci": [
      38,
      26,
      14,
      21
    ],
    "tank": [
      21,
      23,
      33,
      24
    ],
    "acc": [
      44.22,
      42.33,
      47.98,
      57.54
    ],
    "hs": [
      3.98,
      2.33,
      2.8,
      4.34
    ],
    "ffGiven": [
      8,
      7,
      16,
      97
    ],
    "ffTaken": [
      59,
      56,
      4,
      9
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 3,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 3,
        "p": 0,
        "b": 0
      },
      {
        "m": 1,
        "p": 0,
        "b": 0
      },
      {
        "m": 1,
        "p": 1,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 44,
      "smokers": 63,
      "hunters": 57,
      "jockeys": 50,
      "chargers": 64,
      "spitters": 45,
      "totalSI": 323,
      "siMin": 13.900112,
      "tanks": 43,
      "tankMin": 1.850479,
      "commons": 1661,
      "ciMin": 71.48014
    },
    "timeAlive": {
      "full": "23:14.23",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 1,
      "reconnects": 0,
      "joins": 1,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "12:33.77",
          "steam": "U:1:382068217",
          "name": "Hollis",
          "action": "join"
        },
        {
          "time": "16:46.10",
          "steam": "U:1:382068217",
          "name": "Hollis",
          "action": "leave"
        }
      ]
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261209-220425-c6m3_port/auto-20261209-220425-c6m3_port.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261209-220425-c6m3_port/auto-20261209-220425-c6m3_port.dem",
  "id": 221,
  "recorded": "2026-12-09 22:04:25"
},
{
  "map": "c11m2_offices",
  "category": "full-team",
  "bots": [
    "Zoey",
    "Bill",
    "Louis"
  ],
  "botsAlive": [
    "Zoey"
  ],
  "substitution": {
    "left": [
      "小龙虾"
    ],
    "joined": []
  },
  "server": "[CSS] Nanjing 1",
  "time": "00:22.23",
  "siMin": 0,
  "date": "2026-12-10",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "小龙虾",
      "steam": "76561199802535334",
      "si": 0,
      "ci": 0,
      "tank": 0,
      "acc": 0,
      "hs": 0,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "00:22.23",
      "deaths": 0
    },
    {
      "name": "No_Name_NoNa",
      "steam": "76561198411370935",
      "si": 0,
      "ci": 55,
      "tank": 0,
      "acc": 0,
      "hs": 0,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "0:16.77",
      "deaths": 1
    }
  ],
  "stats": {
    "si": [
      0,
      0
    ],
    "ci": [
      0,
      55
    ],
    "tank": [
      0,
      0
    ],
    "acc": [
      0,
      0
    ],
    "hs": [
      0,
      0
    ],
    "ffGiven": [
      0,
      0
    ],
    "ffTaken": [
      0,
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 0,
      "smokers": 0,
      "hunters": 0,
      "jockeys": 0,
      "chargers": 0,
      "spitters": 0,
      "totalSI": 0,
      "siMin": 0,
      "tanks": 0,
      "tankMin": 0,
      "commons": 22,
      "ciMin": 59.37014
    },
    "timeAlive": {
      "full": "00:22.23",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 4,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 2,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "0:09.43",
          "steam": "U:1:1481857804",
          "name": "鲨鱼搅拌机",
          "action": "leave"
        },
        {
          "time": "0:18.40",
          "steam": "U:1:1248479084",
          "name": "Vanilla",
          "action": "leave"
        },
        {
          "time": "0:21.50",
          "steam": "U:1:1842269606",
          "name": "小龙虾",
          "action": "leave"
        },
        {
          "time": "0:22.23",
          "steam": "U:1:1116659390",
          "name": "ヰ世界情緒",
          "action": "switch"
        },
        {
          "time": "0:24.30",
          "steam": "U:1:1116659390",
          "name": "ヰ世界情緒",
          "action": "switch"
        },
        {
          "time": "0:26.97",
          "steam": "U:1:451105207",
          "name": "No_Name_NoNa",
          "action": "leave"
        }
      ]
    }
  },
  "id": 220,
  "recorded": "2026-12-10 00:18:52"
},
{
  "map": "c5m5_bridge",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "substitution": null,
  "server": "[CSS] Nanjing 1",
  "time": "26:06.89",
  "siMin": 7.811603,
  "date": "2026-12-10",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "No_Name_NoNa",
      "steam": "76561198411370935",
      "si": 23,
      "ci": 28,
      "tank": 27,
      "acc": 28.28,
      "hs": 1.73,
      "ffGiven": 2,
      "ffTaken": 14,
      "alive": "26:06.89",
      "deaths": 0,
      "kills": {
        "hunter": 11,
        "smoker": 6,
        "boomer": 6,
        "charger": 8,
        "jockey": 9,
        "spitter": 7,
        "si": 47,
        "common": 448,
        "tank": 15,
        "total": 510
      },
      "tankDmg": 49201
    },
    {
      "name": "爆刘继芬",
      "steam": "76561199805488324",
      "si": 24,
      "ci": 20,
      "tank": 17,
      "acc": 28.51,
      "hs": 2.08,
      "ffGiven": 8,
      "ffTaken": 3,
      "alive": "26:06.89",
      "deaths": 0,
      "kills": {
        "hunter": 13,
        "smoker": 10,
        "boomer": 1,
        "charger": 9,
        "jockey": 8,
        "spitter": 7,
        "si": 48,
        "common": 322,
        "tank": 10,
        "total": 380
      },
      "tankDmg": 31317
    },
    {
      "name": "Celester",
      "steam": "76561198708233956",
      "si": 25,
      "ci": 14,
      "tank": 29,
      "acc": 37.68,
      "hs": 2.87,
      "ffGiven": 11,
      "ffTaken": 7,
      "alive": "25:45.57",
      "deaths": 1,
      "kills": {
        "hunter": 8,
        "smoker": 13,
        "boomer": 12,
        "charger": 6,
        "jockey": 4,
        "spitter": 9,
        "si": 52,
        "common": 228,
        "tank": 6,
        "total": 286
      },
      "tankDmg": 52498
    },
    {
      "name": "符炫",
      "steam": "76561199757657404",
      "si": 27,
      "ci": 37,
      "tank": 26,
      "acc": 38.72,
      "hs": 2.7,
      "ffGiven": 6,
      "ffTaken": 3,
      "alive": "26:06.89",
      "deaths": 0,
      "kills": {
        "hunter": 10,
        "smoker": 6,
        "boomer": 7,
        "charger": 13,
        "jockey": 14,
        "spitter": 6,
        "si": 56,
        "common": 588,
        "tank": 14,
        "total": 658
      },
      "tankDmg": 47485
    }
  ],
  "stats": {
    "si": [
      23,
      24,
      25,
      27
    ],
    "ci": [
      28,
      20,
      14,
      37
    ],
    "tank": [
      27,
      17,
      29,
      26
    ],
    "acc": [
      28.28,
      28.51,
      37.68,
      38.72
    ],
    "hs": [
      1.73,
      2.08,
      2.87,
      2.7
    ],
    "ffGiven": [
      2,
      8,
      11,
      6
    ],
    "ffTaken": [
      14,
      3,
      7,
      3
    ],
    "med": [
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 1
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 26,
      "smokers": 35,
      "hunters": 42,
      "jockeys": 35,
      "chargers": 36,
      "spitters": 30,
      "totalSI": 204,
      "siMin": 7.811603,
      "tanks": 45,
      "tankMin": 1.723147,
      "commons": 1602,
      "ciMin": 61.344058
    },
    "timeAlive": {
      "full": "26:06.89",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 1,
      "reconnects": 1,
      "joins": 2,
      "teamSwitches": 5,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "1:02.73",
          "steam": "U:1:1797391676",
          "name": "符炫",
          "action": "switch"
        },
        {
          "time": "19:46.10",
          "steam": "U:1:333041428",
          "name": "調理農務系很有趣",
          "action": "join"
        },
        {
          "time": "21:03.87",
          "steam": "U:1:333041428",
          "name": "調理農務系很有趣",
          "action": "leave"
        },
        {
          "time": "25:39.93",
          "steam": "U:1:333041428",
          "name": "調理農務系很有趣",
          "action": "join"
        },
        {
          "time": "26:06.90",
          "steam": "U:1:409055257",
          "name": "Ada is tryin to be better",
          "action": "switch"
        },
        {
          "time": "26:06.90",
          "steam": "U:1:333041428",
          "name": "調理農務系很有趣",
          "action": "switch"
        },
        {
          "time": "26:08.97",
          "steam": "U:1:333041428",
          "name": "調理農務系很有趣",
          "action": "switch"
        },
        {
          "time": "26:08.97",
          "steam": "U:1:409055257",
          "name": "Ada is tryin to be better",
          "action": "switch"
        }
      ]
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261210-200307-c5m5_bridge/auto-20261210-200307-c5m5_bridge.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261210-200307-c5m5_bridge/auto-20261210-200307-c5m5_bridge.dem",
  "id": 222,
  "recorded": "2026-12-10 20:03:07"
},
{
  "map": "c3m3_shantytown",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "substitution": null,
  "server": "[CSS] Nanjing 1",
  "time": "17:16.90",
  "siMin": 10.068471,
  "date": "2026-12-10",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "No_Name_NoNa",
      "steam": "76561198411370935",
      "si": 32,
      "ci": 31,
      "tank": 34,
      "acc": 50.31,
      "hs": 4.03,
      "ffGiven": 5,
      "ffTaken": 1,
      "alive": "17:16.90",
      "deaths": 0
    },
    {
      "name": "爆刘继芬",
      "steam": "76561199805488324",
      "si": 28,
      "ci": 23,
      "tank": 20,
      "acc": 30.53,
      "hs": 2.32,
      "ffGiven": 0,
      "ffTaken": 5,
      "alive": "16:42.60",
      "deaths": 1
    },
    {
      "name": "Celester",
      "steam": "76561198708233956",
      "si": 14,
      "ci": 18,
      "tank": 19,
      "acc": 26.65,
      "hs": 2.62,
      "ffGiven": 3,
      "ffTaken": 3,
      "alive": "17:16.90",
      "deaths": 0
    },
    {
      "name": "符炫",
      "steam": "76561199757657404",
      "si": 26,
      "ci": 27,
      "tank": 27,
      "acc": 47.82,
      "hs": 3.62,
      "ffGiven": 1,
      "ffTaken": 0,
      "alive": "17:10.90",
      "deaths": 1
    }
  ],
  "stats": {
    "si": [
      32,
      28,
      14,
      26
    ],
    "ci": [
      31,
      23,
      18,
      27
    ],
    "tank": [
      34,
      20,
      19,
      27
    ],
    "acc": [
      50.31,
      30.53,
      26.65,
      47.82
    ],
    "hs": [
      4.03,
      2.32,
      2.62,
      3.62
    ],
    "ffGiven": [
      5,
      0,
      3,
      1
    ],
    "ffTaken": [
      1,
      5,
      3,
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 1
      },
      {
        "kits": 1,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 2,
        "p": 0,
        "b": 0
      },
      {
        "m": 1,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 1,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 23,
      "smokers": 29,
      "hunters": 34,
      "jockeys": 33,
      "chargers": 28,
      "spitters": 27,
      "totalSI": 174,
      "siMin": 10.068471,
      "tanks": 20,
      "tankMin": 1.157295,
      "commons": 976,
      "ciMin": 56.476024
    },
    "timeAlive": {
      "full": "17:16.90",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 5,
      "reconnects": 2,
      "joins": 4,
      "teamSwitches": 2,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "1:07.40",
          "steam": "U:1:409055257",
          "name": "Ada is tryin to be better",
          "action": "leave"
        },
        {
          "time": "1:23.00",
          "steam": "U:1:409055257",
          "name": "Ada is tryin to be better",
          "action": "join"
        },
        {
          "time": "1:51.67",
          "steam": "U:1:409055257",
          "name": "Ada is tryin to be better",
          "action": "leave"
        },
        {
          "time": "9:05.03",
          "steam": "U:1:409055257",
          "name": "Ada is tryin to be better",
          "action": "join"
        },
        {
          "time": "9:30.60",
          "steam": "U:1:409055257",
          "name": "Ada is tryin to be better",
          "action": "leave"
        },
        {
          "time": "11:19.87",
          "steam": "U:1:409055257",
          "name": "Ada is tryin to be better",
          "action": "join"
        },
        {
          "time": "13:54.10",
          "steam": "U:1:333041428",
          "name": "調理農務系很有趣",
          "action": "leave"
        },
        {
          "time": "14:16.43",
          "steam": "U:1:152998314",
          "name": "21 SKAVAGE",
          "action": "join"
        },
        {
          "time": "15:25.47",
          "steam": "U:1:152998314",
          "name": "21 SKAVAGE",
          "action": "leave"
        },
        {
          "time": "17:16.90",
          "steam": "U:1:409055257",
          "name": "Ada is tryin to be better",
          "action": "switch"
        },
        {
          "time": "17:18.97",
          "steam": "U:1:409055257",
          "name": "Ada is tryin to be better",
          "action": "switch"
        }
      ]
    }
  },
  "id": 223,
  "recorded": "2026-12-10 20:35:33"
},
{
  "map": "c2m1_highway",
  "category": "trio",
  "bots": [
    "Rochelle"
  ],
  "botsAlive": [],
  "substitution": null,
  "server": "[CSS] Nanjing 1",
  "time": "13:45.06",
  "siMin": 10.035551,
  "date": "2026-12-10",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "No_Name_NoNa",
      "steam": "76561198411370935",
      "si": 61,
      "ci": 35,
      "tank": 47,
      "acc": 56.38,
      "hs": 6.79,
      "ffGiven": 0,
      "ffTaken": 6,
      "alive": "13:45.06",
      "deaths": 1
    },
    {
      "name": "Celester",
      "steam": "76561198708233956",
      "si": 9,
      "ci": 22,
      "tank": 5,
      "acc": 36.82,
      "hs": 1.54,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "11:34.30",
      "deaths": 1
    },
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 30,
      "ci": 43,
      "tank": 48,
      "acc": 62.79,
      "hs": 5.56,
      "ffGiven": 6,
      "ffTaken": 0,
      "alive": "13:45.06",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      61,
      9,
      30
    ],
    "ci": [
      35,
      22,
      43
    ],
    "tank": [
      47,
      5,
      48
    ],
    "acc": [
      56.38,
      36.82,
      62.79
    ],
    "hs": [
      6.79,
      1.54,
      5.56
    ],
    "ffGiven": [
      0,
      0,
      6
    ],
    "ffTaken": [
      6,
      0,
      0
    ],
    "med": [
      {
        "kits": 1,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 2,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 1,
        "p": 0,
        "b": 0
      },
      {
        "m": 1,
        "p": 1,
        "b": 0
      },
      {
        "m": 0,
        "p": 1,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 15,
      "smokers": 30,
      "hunters": 27,
      "jockeys": 31,
      "chargers": 18,
      "spitters": 17,
      "totalSI": 138,
      "siMin": 10.035551,
      "tanks": 11,
      "tankMin": 0.799935,
      "commons": 725,
      "ciMin": 52.723003
    },
    "timeAlive": {
      "full": "-",
      "trio": "13:45.06",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 1,
      "reconnects": 0,
      "joins": 1,
      "teamSwitches": 5,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "6:04.77",
          "steam": "U:1:915114231",
          "name": "Ittōsai",
          "action": "join"
        },
        {
          "time": "6:04.77",
          "steam": "U:1:915114231",
          "name": "Ittōsai",
          "action": "switch"
        },
        {
          "time": "6:17.80",
          "steam": "U:1:915114231",
          "name": "Ittōsai",
          "action": "leave"
        },
        {
          "time": "13:45.07",
          "steam": "U:1:1845222596",
          "name": "爆刘继芬",
          "action": "switch"
        },
        {
          "time": "13:45.07",
          "steam": "U:1:1797391676",
          "name": "符炫",
          "action": "switch"
        },
        {
          "time": "13:47.10",
          "steam": "U:1:1797391676",
          "name": "符炫",
          "action": "switch"
        },
        {
          "time": "13:47.10",
          "steam": "U:1:1845222596",
          "name": "爆刘继芬",
          "action": "switch"
        }
      ]
    }
  },
  "id": 224,
  "recorded": "2026-12-10 21:03:28"
},
{
  "map": "c2m1_highway",
  "category": "trio",
  "bots": [
    "Rochelle"
  ],
  "botsAlive": [],
  "substitution": null,
  "server": "[CSS] Nanjing 1",
  "time": "12:09.40",
  "siMin": 10.200162,
  "date": "2026-12-10",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "No_Name_NoNa",
      "steam": "76561198411370935",
      "si": 56,
      "ci": 30,
      "tank": 51,
      "acc": 56.58,
      "hs": 5.88,
      "ffGiven": 3,
      "ffTaken": 6,
      "alive": "12:09.40",
      "deaths": 0
    },
    {
      "name": "Celester",
      "steam": "76561198708233956",
      "si": 9,
      "ci": 19,
      "tank": 1,
      "acc": 37.15,
      "hs": 1.53,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "8:27.67",
      "deaths": 1
    },
    {
      "name": "Ada is tryin to be better",
      "steam": "76561198369320985",
      "si": 35,
      "ci": 52,
      "tank": 48,
      "acc": 61.72,
      "hs": 6.46,
      "ffGiven": 6,
      "ffTaken": 3,
      "alive": "12:09.40",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      56,
      9,
      35
    ],
    "ci": [
      30,
      19,
      52
    ],
    "tank": [
      51,
      1,
      48
    ],
    "acc": [
      56.58,
      37.15,
      61.72
    ],
    "hs": [
      5.88,
      1.53,
      6.46
    ],
    "ffGiven": [
      3,
      0,
      6
    ],
    "ffTaken": [
      6,
      0,
      3
    ],
    "med": [
      {
        "kits": 1,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 2,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 1
      },
      {
        "m": 0,
        "p": 2,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 15,
      "smokers": 27,
      "hunters": 20,
      "jockeys": 26,
      "chargers": 19,
      "spitters": 17,
      "totalSI": 124,
      "siMin": 10.200162,
      "tanks": 9,
      "tankMin": 0.740334,
      "commons": 654,
      "ciMin": 53.797634
    },
    "timeAlive": {
      "full": "-",
      "trio": "12:09.40",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 1,
      "reconnects": 0,
      "joins": 1,
      "teamSwitches": 10,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "0:26.60",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "leave"
        },
        {
          "time": "9:07.73",
          "steam": "U:1:1133650991",
          "name": "命运中的男人",
          "action": "join"
        },
        {
          "time": "9:07.73",
          "steam": "U:1:1133650991",
          "name": "命运中的男人",
          "action": "switch"
        },
        {
          "time": "9:41.57",
          "steam": "U:1:1133650991",
          "name": "命运中的男人",
          "action": "switch"
        },
        {
          "time": "12:09.40",
          "steam": "U:1:1845222596",
          "name": "爆刘继芬",
          "action": "switch"
        },
        {
          "time": "12:09.40",
          "steam": "U:1:1797391676",
          "name": "符炫",
          "action": "switch"
        },
        {
          "time": "12:09.40",
          "steam": "U:1:1133650991",
          "name": "命运中的男人",
          "action": "switch"
        },
        {
          "time": "12:09.40",
          "steam": "U:1:844519371",
          "name": "Eternity",
          "action": "switch"
        },
        {
          "time": "12:11.40",
          "steam": "U:1:844519371",
          "name": "Eternity",
          "action": "switch"
        },
        {
          "time": "12:11.40",
          "steam": "U:1:1133650991",
          "name": "命运中的男人",
          "action": "switch"
        },
        {
          "time": "12:11.40",
          "steam": "U:1:1797391676",
          "name": "符炫",
          "action": "switch"
        },
        {
          "time": "12:11.40",
          "steam": "U:1:1845222596",
          "name": "爆刘继芬",
          "action": "switch"
        }
      ]
    }
  },
  "id": 225,
  "recorded": "2026-12-10 21:19:18"
},
{
  "map": "c10m3_ranchhouse",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "substitution": null,
  "server": "[CSS] Nanjing 1",
  "time": "20:27.86",
  "siMin": 12.509501,
  "date": "2026-12-11",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "爆刘继芬",
      "steam": "76561199805488324",
      "si": 39,
      "ci": 13,
      "tank": 21,
      "acc": 39.55,
      "hs": 4.93,
      "ffGiven": 3,
      "ffTaken": 4,
      "alive": "19:43.43",
      "deaths": 1,
      "kills": {
        "hunter": 21,
        "smoker": 25,
        "boomer": 9,
        "charger": 15,
        "jockey": 13,
        "spitter": 16,
        "si": 99,
        "common": 173,
        "tank": 6,
        "total": 278
      },
      "tankDmg": 25818
    },
    {
      "name": "BOOMER",
      "steam": "76561198349423029",
      "si": 16,
      "ci": 24,
      "tank": 27,
      "acc": 26.26,
      "hs": 1.64,
      "ffGiven": 6,
      "ffTaken": 3,
      "alive": "20:27.86",
      "deaths": 0,
      "kills": {
        "hunter": 5,
        "smoker": 9,
        "boomer": 7,
        "charger": 8,
        "jockey": 5,
        "spitter": 6,
        "si": 40,
        "common": 311,
        "tank": 3,
        "total": 354
      },
      "tankDmg": 32886
    },
    {
      "name": "符炫",
      "steam": "76561199757657404",
      "si": 32,
      "ci": 38,
      "tank": 26,
      "acc": 46.38,
      "hs": 3.33,
      "ffGiven": 17,
      "ffTaken": 3,
      "alive": "20:27.86",
      "deaths": 0,
      "kills": {
        "hunter": 13,
        "smoker": 16,
        "boomer": 6,
        "charger": 14,
        "jockey": 22,
        "spitter": 10,
        "si": 81,
        "common": 502,
        "tank": 15,
        "total": 598
      },
      "tankDmg": 31742
    },
    {
      "name": "Rosexi",
      "steam": "76561199795201945",
      "si": 14,
      "ci": 25,
      "tank": 26,
      "acc": 36.83,
      "hs": 1.71,
      "ffGiven": 3,
      "ffTaken": 19,
      "alive": "20:22.40",
      "deaths": 1,
      "kills": {
        "hunter": 6,
        "smoker": 8,
        "boomer": 7,
        "charger": 7,
        "jockey": 5,
        "spitter": 3,
        "si": 36,
        "common": 320,
        "tank": 5,
        "total": 361
      },
      "tankDmg": 31813
    }
  ],
  "stats": {
    "si": [
      39,
      16,
      32,
      14
    ],
    "ci": [
      13,
      24,
      38,
      25
    ],
    "tank": [
      21,
      27,
      26,
      26
    ],
    "acc": [
      39.55,
      26.26,
      46.38,
      36.83
    ],
    "hs": [
      4.93,
      1.64,
      3.33,
      1.71
    ],
    "ffGiven": [
      3,
      6,
      17,
      3
    ],
    "ffTaken": [
      4,
      3,
      3,
      19
    ],
    "med": [
      {
        "kits": 1,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 2,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 2,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 2,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 1
      },
      {
        "m": 1,
        "p": 0,
        "b": 0
      },
      {
        "m": 1,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 29,
      "smokers": 58,
      "hunters": 45,
      "jockeys": 45,
      "chargers": 44,
      "spitters": 35,
      "totalSI": 256,
      "siMin": 12.509501,
      "tanks": 29,
      "tankMin": 1.417091,
      "commons": 1306,
      "ciMin": 63.818
    },
    "timeAlive": {
      "full": "20:27.86",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 1,
      "teamSwitches": 4,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "6:55.37",
          "steam": "U:1:1253119561",
          "name": "与小猫为伴",
          "action": "join"
        },
        {
          "time": "20:27.87",
          "steam": "U:1:913377566",
          "name": "远洋 钻石湾",
          "action": "switch"
        },
        {
          "time": "20:27.87",
          "steam": "U:1:1253119561",
          "name": "与小猫为伴",
          "action": "switch"
        },
        {
          "time": "20:29.90",
          "steam": "U:1:1253119561",
          "name": "与小猫为伴",
          "action": "switch"
        },
        {
          "time": "20:29.90",
          "steam": "U:1:913377566",
          "name": "远洋 钻石湾",
          "action": "switch"
        }
      ]
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261211-193401-c10m3_ranchhouse/auto-20261211-193401-c10m3_ranchhouse.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261211-193401-c10m3_ranchhouse/auto-20261211-193401-c10m3_ranchhouse.dem",
  "id": 226,
  "recorded": "2026-12-11 19:34:01"
},
{
  "map": "c11m3_garage",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "substitution": null,
  "server": "[CSS] Nanjing 2",
  "time": "23:10.56",
  "siMin": 14.79972,
  "date": "2026-12-11",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "远洋 钻石湾",
      "steam": "76561198873643294",
      "si": 16,
      "ci": 25,
      "tank": 23,
      "acc": 41.17,
      "hs": 3.22,
      "ffGiven": 2,
      "ffTaken": 0,
      "alive": "23:10.56",
      "deaths": 0,
      "kills": {
        "hunter": 10,
        "smoker": 7,
        "boomer": 9,
        "charger": 11,
        "jockey": 12,
        "spitter": 5,
        "si": 54,
        "common": 378,
        "tank": 10,
        "total": 442
      },
      "tankDmg": 35337
    },
    {
      "name": "Eternity",
      "steam": "76561198804785099",
      "si": 15,
      "ci": 44,
      "tank": 23,
      "acc": 53.42,
      "hs": 7.46,
      "ffGiven": 0,
      "ffTaken": 11,
      "alive": "21:03.93",
      "deaths": 2,
      "aliveFinal": "22:50.03",
      "kills": {
        "hunter": 5,
        "smoker": 14,
        "boomer": 4,
        "charger": 9,
        "jockey": 14,
        "spitter": 4,
        "si": 50,
        "common": 671,
        "tank": 11,
        "total": 732
      },
      "tankDmg": 36172
    },
    {
      "name": "无云",
      "steam": "76561199472908675",
      "si": 29,
      "ci": 12,
      "tank": 27,
      "acc": 56.52,
      "hs": 3.24,
      "ffGiven": 11,
      "ffTaken": 2,
      "alive": "23:10.56",
      "deaths": 0,
      "kills": {
        "hunter": 27,
        "smoker": 15,
        "boomer": 19,
        "charger": 11,
        "jockey": 11,
        "spitter": 16,
        "si": 99,
        "common": 179,
        "tank": 8,
        "total": 286
      },
      "tankDmg": 42407
    },
    {
      "name": "ヰ世界情緒",
      "steam": "76561199076925118",
      "si": 40,
      "ci": 17,
      "tank": 25,
      "acc": 49.09,
      "hs": 5.87,
      "ffGiven": 2,
      "ffTaken": 2,
      "alive": "23:10.56",
      "deaths": 0,
      "kills": {
        "hunter": 33,
        "smoker": 23,
        "boomer": 15,
        "charger": 18,
        "jockey": 28,
        "spitter": 20,
        "si": 137,
        "common": 254,
        "tank": 9,
        "total": 400
      },
      "tankDmg": 37959
    }
  ],
  "stats": {
    "si": [
      16,
      15,
      29,
      40
    ],
    "ci": [
      25,
      44,
      12,
      17
    ],
    "tank": [
      23,
      23,
      27,
      25
    ],
    "acc": [
      41.17,
      53.42,
      56.52,
      49.09
    ],
    "hs": [
      3.22,
      7.46,
      3.24,
      5.87
    ],
    "ffGiven": [
      2,
      0,
      11,
      2
    ],
    "ffTaken": [
      0,
      11,
      2,
      2
    ],
    "med": [
      {
        "kits": 0,
        "pills": 2,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 1,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 1,
        "adr": 2
      },
      {
        "kits": 0,
        "pills": 2,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 1,
        "b": 0
      },
      {
        "m": 1,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 2,
        "b": 1
      },
      {
        "m": 1,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 47,
      "smokers": 60,
      "hunters": 77,
      "jockeys": 65,
      "chargers": 49,
      "spitters": 45,
      "totalSI": 343,
      "siMin": 14.79972,
      "tanks": 38,
      "tankMin": 1.639619,
      "commons": 1518,
      "ciMin": 65.498474
    },
    "timeAlive": {
      "full": "23:10.56",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 1,
      "teamSwitches": 4,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "3:33.47",
          "steam": "U:1:1116659390",
          "name": "ヰ世界情緒",
          "action": "switch"
        },
        {
          "time": "6:12.07",
          "steam": "U:1:1116659390",
          "name": "ヰ世界情緒",
          "action": "switch"
        },
        {
          "time": "16:55.33",
          "steam": "U:1:1253119561",
          "name": "与小猫为伴",
          "action": "join"
        },
        {
          "time": "23:10.57",
          "steam": "U:1:1253119561",
          "name": "与小猫为伴",
          "action": "switch"
        },
        {
          "time": "23:12.60",
          "steam": "U:1:1253119561",
          "name": "与小猫为伴",
          "action": "switch"
        }
      ]
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261211-200227-c11m3_garage/auto-20261211-200227-c11m3_garage.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261211-200227-c11m3_garage/auto-20261211-200227-c11m3_garage.dem",
  "id": 227,
  "recorded": "2026-12-11 20:02:27"
},
{
  "map": "c11m2_offices",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "substitution": null,
  "server": "[CSS] Nanjing 1",
  "time": "23:38.83",
  "siMin": 6.935274,
  "date": "2026-12-11",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "爆刘继芬",
      "steam": "76561199805488324",
      "si": 13,
      "ci": 33,
      "tank": 28,
      "acc": 34.05,
      "hs": 2,
      "ffGiven": 4,
      "ffTaken": 8,
      "alive": "23:38.83",
      "deaths": 0,
      "kills": {
        "hunter": 5,
        "smoker": 3,
        "boomer": 2,
        "charger": 2,
        "jockey": 5,
        "spitter": 4,
        "si": 21,
        "common": 526,
        "tank": 5,
        "total": 552
      },
      "tankDmg": 47337
    },
    {
      "name": "BOOMER",
      "steam": "76561198349423029",
      "si": 18,
      "ci": 20,
      "tank": 13,
      "acc": 29.56,
      "hs": 1.45,
      "ffGiven": 4,
      "ffTaken": 4,
      "alive": "22:53.03",
      "deaths": 1,
      "kills": {
        "hunter": 6,
        "smoker": 7,
        "boomer": 6,
        "charger": 3,
        "jockey": 4,
        "spitter": 3,
        "si": 29,
        "common": 320,
        "tank": 5,
        "total": 354
      },
      "tankDmg": 21637
    },
    {
      "name": "符炫",
      "steam": "76561199757657404",
      "si": 52,
      "ci": 26,
      "tank": 38,
      "acc": 50.04,
      "hs": 3.55,
      "ffGiven": 11,
      "ffTaken": 12,
      "alive": "23:38.83",
      "deaths": 0,
      "kills": {
        "hunter": 7,
        "smoker": 26,
        "boomer": 3,
        "charger": 7,
        "jockey": 21,
        "spitter": 22,
        "si": 86,
        "common": 408,
        "tank": 20,
        "total": 514
      },
      "tankDmg": 64838
    },
    {
      "name": "Rosexi",
      "steam": "76561199795201945",
      "si": 17,
      "ci": 20,
      "tank": 21,
      "acc": 38.37,
      "hs": 2.27,
      "ffGiven": 11,
      "ffTaken": 6,
      "alive": "23:13.97",
      "deaths": 1,
      "kills": {
        "hunter": 8,
        "smoker": 3,
        "boomer": 5,
        "charger": 3,
        "jockey": 7,
        "spitter": 2,
        "si": 28,
        "common": 321,
        "tank": 11,
        "total": 360
      },
      "tankDmg": 36190
    }
  ],
  "stats": {
    "si": [
      13,
      18,
      52,
      17
    ],
    "ci": [
      33,
      20,
      26,
      20
    ],
    "tank": [
      28,
      13,
      38,
      21
    ],
    "acc": [
      34.05,
      29.56,
      50.04,
      38.37
    ],
    "hs": [
      2,
      1.45,
      3.55,
      2.27
    ],
    "ffGiven": [
      4,
      4,
      11,
      11
    ],
    "ffTaken": [
      8,
      4,
      12,
      6
    ],
    "med": [
      {
        "kits": 2,
        "pills": 2,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 1
      },
      {
        "kits": 1,
        "pills": 3,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 1,
        "p": 0,
        "b": 1
      },
      {
        "m": 0,
        "p": 1,
        "b": 0
      },
      {
        "m": 1,
        "p": 2,
        "b": 1
      },
      {
        "m": 1,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 16,
      "smokers": 39,
      "hunters": 26,
      "jockeys": 37,
      "chargers": 15,
      "spitters": 31,
      "totalSI": 164,
      "siMin": 6.935274,
      "tanks": 41,
      "tankMin": 1.733818,
      "commons": 1575,
      "ciMin": 66.604011
    },
    "timeAlive": {
      "full": "23:38.83",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 2,
      "reconnects": 1,
      "joins": 5,
      "teamSwitches": 8,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "9:47.50",
          "steam": "U:1:1253119561",
          "name": "与小猫为伴",
          "action": "leave"
        },
        {
          "time": "9:59.67",
          "steam": "U:1:1253119561",
          "name": "与小猫为伴",
          "action": "join"
        },
        {
          "time": "10:18.23",
          "steam": "U:1:1253119561",
          "name": "与小猫为伴",
          "action": "leave"
        },
        {
          "time": "11:27.67",
          "steam": "U:1:747968228",
          "name": "Celester",
          "action": "join"
        },
        {
          "time": "17:52.40",
          "steam": "U:1:1253119561",
          "name": "与小猫为伴",
          "action": "join"
        },
        {
          "time": "21:50.17",
          "steam": "U:1:913377566",
          "name": "远洋 钻石湾",
          "action": "join"
        },
        {
          "time": "22:32.90",
          "steam": "U:1:1528920060",
          "name": "RAY",
          "action": "join"
        },
        {
          "time": "23:38.83",
          "steam": "U:1:747968228",
          "name": "Celester",
          "action": "switch"
        },
        {
          "time": "23:38.83",
          "steam": "U:1:1528920060",
          "name": "RAY",
          "action": "switch"
        },
        {
          "time": "23:38.83",
          "steam": "U:1:1253119561",
          "name": "与小猫为伴",
          "action": "switch"
        },
        {
          "time": "23:38.83",
          "steam": "U:1:913377566",
          "name": "远洋 钻石湾",
          "action": "switch"
        },
        {
          "time": "23:40.90",
          "steam": "U:1:913377566",
          "name": "远洋 钻石湾",
          "action": "switch"
        },
        {
          "time": "23:40.90",
          "steam": "U:1:1253119561",
          "name": "与小猫为伴",
          "action": "switch"
        },
        {
          "time": "23:40.90",
          "steam": "U:1:1528920060",
          "name": "RAY",
          "action": "switch"
        },
        {
          "time": "23:40.90",
          "steam": "U:1:747968228",
          "name": "Celester",
          "action": "switch"
        }
      ]
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261211-200858-c11m2_offices/auto-20261211-200858-c11m2_offices.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261211-200858-c11m2_offices/auto-20261211-200858-c11m2_offices.dem",
  "id": 228,
  "recorded": "2026-12-11 20:08:58"
},
{
  "map": "c10m5_houseboat",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "substitution": null,
  "server": "[CSS] Nanjing 2",
  "time": "17:01.46",
  "siMin": 13.157549,
  "date": "2026-12-11",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "远洋 钻石湾",
      "steam": "76561198873643294",
      "si": 18,
      "ci": 30,
      "tank": 19,
      "acc": 27.67,
      "hs": 1.52,
      "ffGiven": 4,
      "ffTaken": 0,
      "alive": "14:41.57",
      "deaths": 1
    },
    {
      "name": "Cxzstar",
      "steam": "76561198999242989",
      "si": 38,
      "ci": 32,
      "tank": 28,
      "acc": 44.94,
      "hs": 2.79,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "16:18.63",
      "deaths": 1
    },
    {
      "name": "No_Name_NoNa",
      "steam": "76561198411370935",
      "si": 20,
      "ci": 27,
      "tank": 27,
      "acc": 33.8,
      "hs": 2.89,
      "ffGiven": 0,
      "ffTaken": 4,
      "alive": "17:01.46",
      "deaths": 0
    },
    {
      "name": "符炫",
      "steam": "76561199757657404",
      "si": 25,
      "ci": 11,
      "tank": 26,
      "acc": 37.2,
      "hs": 2.4,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "15:06.23",
      "deaths": 1
    }
  ],
  "stats": {
    "si": [
      18,
      38,
      20,
      25
    ],
    "ci": [
      30,
      32,
      27,
      11
    ],
    "tank": [
      19,
      28,
      27,
      26
    ],
    "acc": [
      27.67,
      44.94,
      33.8,
      37.2
    ],
    "hs": [
      1.52,
      2.79,
      2.89,
      2.4
    ],
    "ffGiven": [
      4,
      0,
      0,
      0
    ],
    "ffTaken": [
      0,
      0,
      4,
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 1
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 29,
      "smokers": 47,
      "hunters": 39,
      "jockeys": 48,
      "chargers": 35,
      "spitters": 26,
      "totalSI": 224,
      "siMin": 13.157549,
      "tanks": 19,
      "tankMin": 1.116042,
      "commons": 972,
      "ciMin": 57.094367
    },
    "timeAlive": {
      "full": "17:01.46",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 2,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "6:07.10",
          "steam": "U:1:451105207",
          "name": "No_Name_NoNa",
          "action": "switch"
        },
        {
          "time": "6:07.90",
          "steam": "U:1:451105207",
          "name": "No_Name_NoNa",
          "action": "switch"
        }
      ]
    }
  },
  "id": 229,
  "recorded": "2026-12-11 20:47:31"
},
{
  "map": "c5m1_waterfront",
  "category": "full-team",
  "bots": [
    "Coach",
    "Ellis"
  ],
  "botsAlive": [
    "Coach"
  ],
  "substitution": {
    "left": [
      "Celester"
    ],
    "joined": []
  },
  "server": "[CSS] Nanjing 1",
  "time": "07:26.56",
  "siMin": 5.643054,
  "date": "2026-12-11",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "爆刘继芬",
      "steam": "76561199805488324",
      "si": 31,
      "ci": 29,
      "tank": 54,
      "acc": 31.36,
      "hs": 3.03,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "07:26.56",
      "deaths": 1
    },
    {
      "name": "BOOMER",
      "steam": "76561198349423029",
      "si": 45,
      "ci": 24,
      "tank": 6,
      "acc": 26.52,
      "hs": 1.3,
      "ffGiven": 3,
      "ffTaken": 0,
      "alive": "7:08.40",
      "deaths": 1
    },
    {
      "name": "Celester",
      "steam": "76561198708233956",
      "si": 0,
      "ci": 0,
      "tank": 0,
      "acc": 0,
      "hs": 0,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "07:26.56",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      31,
      45,
      0
    ],
    "ci": [
      29,
      24,
      0
    ],
    "tank": [
      54,
      6,
      0
    ],
    "acc": [
      31.36,
      26.52,
      0
    ],
    "hs": [
      3.03,
      1.3,
      0
    ],
    "ffGiven": [
      0,
      3,
      0
    ],
    "ffTaken": [
      0,
      0,
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 1
      },
      {
        "m": 0,
        "p": 1,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 5,
      "smokers": 7,
      "hunters": 9,
      "jockeys": 8,
      "chargers": 8,
      "spitters": 5,
      "totalSI": 42,
      "siMin": 5.643054,
      "tanks": 6,
      "tankMin": 0.80615,
      "commons": 374,
      "ciMin": 50.250049
    },
    "timeAlive": {
      "full": "07:26.56",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 2,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "5:38.00",
          "steam": "U:1:1834936217",
          "name": "Rosexi",
          "action": "leave"
        },
        {
          "time": "7:25.20",
          "steam": "U:1:747968228",
          "name": "Celester",
          "action": "leave"
        }
      ]
    }
  },
  "id": 230,
  "recorded": "2026-12-11 20:51:22"
},
{
  "map": "c5m1_waterfront",
  "category": "full-team",
  "bots": [
    "Coach"
  ],
  "botsAlive": [
    "Coach"
  ],
  "substitution": null,
  "server": "[CSS] Nanjing 1",
  "time": "07:08.40",
  "siMin": 5.742296,
  "date": "2026-12-11",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "爆刘继芬",
      "steam": "76561199805488324",
      "si": 27,
      "ci": 23,
      "tank": 59,
      "acc": 32.19,
      "hs": 3.42,
      "ffGiven": 2,
      "ffTaken": 0,
      "alive": "07:08.40",
      "deaths": 1
    },
    {
      "name": "BOOMER",
      "steam": "76561198349423029",
      "si": 39,
      "ci": 38,
      "tank": 5,
      "acc": 26.57,
      "hs": 2.09,
      "ffGiven": 2,
      "ffTaken": 0,
      "alive": "07:08.40",
      "deaths": 1
    },
    {
      "name": "Celester",
      "steam": "76561198708233956",
      "si": 22,
      "ci": 16,
      "tank": 27,
      "acc": 40,
      "hs": 3.78,
      "ffGiven": 3,
      "ffTaken": 0,
      "alive": "07:08.40",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      27,
      39,
      22
    ],
    "ci": [
      23,
      38,
      16
    ],
    "tank": [
      59,
      5,
      27
    ],
    "acc": [
      32.19,
      26.57,
      40
    ],
    "hs": [
      3.42,
      2.09,
      3.78
    ],
    "ffGiven": [
      2,
      2,
      3
    ],
    "ffTaken": [
      0,
      0,
      0
    ],
    "med": [
      {
        "kits": 1,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 1,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 4,
      "smokers": 11,
      "hunters": 8,
      "jockeys": 7,
      "chargers": 5,
      "spitters": 6,
      "totalSI": 41,
      "siMin": 5.742296,
      "tanks": 6,
      "tankMin": 0.840336,
      "commons": 380,
      "ciMin": 53.221286
    },
    "timeAlive": {
      "full": "07:08.40",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 2,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "7:08.40",
          "steam": "U:1:1834936217",
          "name": "Rosexi",
          "action": "switch"
        },
        {
          "time": "7:10.47",
          "steam": "U:1:1834936217",
          "name": "Rosexi",
          "action": "switch"
        }
      ]
    }
  },
  "id": 231,
  "recorded": "2026-12-11 20:42:08"
},
{
  "map": "c10m5_houseboat",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "substitution": null,
  "server": "[CSS] Nanjing 2",
  "time": "46:54.10",
  "siMin": 14.306527,
  "date": "2026-12-11",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "远洋 钻石湾",
      "steam": "76561198873643294",
      "si": 15,
      "ci": 31,
      "tank": 18,
      "acc": 31.09,
      "hs": 1.49,
      "ffGiven": 10,
      "ffTaken": 25,
      "alive": "46:37.23",
      "deaths": 1,
      "kills": {
        "hunter": 10,
        "smoker": 8,
        "boomer": 19,
        "charger": 14,
        "jockey": 38,
        "spitter": 13,
        "si": 102,
        "common": 1245,
        "tank": 27,
        "total": 1374
      },
      "tankDmg": 87938
    },
    {
      "name": "Cxzstar",
      "steam": "76561198999242989",
      "si": 43,
      "ci": 26,
      "tank": 26,
      "acc": 46.98,
      "hs": 3.36,
      "ffGiven": 3,
      "ffTaken": 12,
      "alive": "46:54.10",
      "deaths": 0,
      "kills": {
        "hunter": 48,
        "smoker": 71,
        "boomer": 39,
        "charger": 50,
        "jockey": 40,
        "spitter": 40,
        "si": 288,
        "common": 1051,
        "tank": 24,
        "total": 1363
      },
      "tankDmg": 125978
    },
    {
      "name": "No_Name_NoNa",
      "steam": "76561198411370935",
      "si": 21,
      "ci": 26,
      "tank": 29,
      "acc": 47.74,
      "hs": 3.27,
      "ffGiven": 7,
      "ffTaken": 9,
      "alive": "46:23.83",
      "deaths": 1,
      "kills": {
        "hunter": 33,
        "smoker": 29,
        "boomer": 15,
        "charger": 18,
        "jockey": 28,
        "spitter": 16,
        "si": 139,
        "common": 1073,
        "tank": 36,
        "total": 1248
      },
      "tankDmg": 137015
    },
    {
      "name": "符炫",
      "steam": "76561199757657404",
      "si": 21,
      "ci": 17,
      "tank": 27,
      "acc": 45.05,
      "hs": 2.53,
      "ffGiven": 33,
      "ffTaken": 7,
      "alive": "46:15.23",
      "deaths": 1,
      "kills": {
        "hunter": 25,
        "smoker": 30,
        "boomer": 15,
        "charger": 9,
        "jockey": 28,
        "spitter": 35,
        "si": 142,
        "common": 694,
        "tank": 32,
        "total": 868
      },
      "tankDmg": 129396
    }
  ],
  "stats": {
    "si": [
      15,
      43,
      21,
      21
    ],
    "ci": [
      31,
      26,
      26,
      17
    ],
    "tank": [
      18,
      26,
      29,
      27
    ],
    "acc": [
      31.09,
      46.98,
      47.74,
      45.05
    ],
    "hs": [
      1.49,
      3.36,
      3.27,
      2.53
    ],
    "ffGiven": [
      10,
      3,
      7,
      33
    ],
    "ffTaken": [
      25,
      12,
      9,
      7
    ],
    "med": [
      {
        "kits": 2,
        "pills": 2,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 2,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 1
      },
      {
        "kits": 2,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 2,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 1
      }
    ],
    "throwables": [
      {
        "m": 1,
        "p": 3,
        "b": 0
      },
      {
        "m": 1,
        "p": 0,
        "b": 0
      },
      {
        "m": 2,
        "p": 0,
        "b": 0
      },
      {
        "m": 2,
        "p": 1,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 88,
      "smokers": 138,
      "hunters": 116,
      "jockeys": 134,
      "chargers": 91,
      "spitters": 104,
      "totalSI": 671,
      "siMin": 14.306527,
      "tanks": 119,
      "tankMin": 2.537223,
      "commons": 4063,
      "ciMin": 86.628051
    },
    "timeAlive": {
      "full": "46:54.10",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 2,
      "reconnects": 0,
      "joins": 4,
      "teamSwitches": 4,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "21:20.87",
          "steam": "U:1:1047727086",
          "name": "圆蛤镇突击手皮特",
          "action": "join"
        },
        {
          "time": "22:03.33",
          "steam": "U:1:1047727086",
          "name": "圆蛤镇突击手皮特",
          "action": "leave"
        },
        {
          "time": "22:25.10",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "join"
        },
        {
          "time": "26:58.93",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "leave"
        },
        {
          "time": "32:10.03",
          "steam": "U:1:1747269814",
          "name": "求生小小生",
          "action": "join"
        },
        {
          "time": "32:16.53",
          "steam": "U:1:1845222596",
          "name": "爆刘继芬",
          "action": "join"
        },
        {
          "time": "46:54.10",
          "steam": "U:1:1747269814",
          "name": "求生小小生",
          "action": "switch"
        },
        {
          "time": "46:54.10",
          "steam": "U:1:1845222596",
          "name": "爆刘继芬",
          "action": "switch"
        },
        {
          "time": "46:56.10",
          "steam": "U:1:1845222596",
          "name": "爆刘继芬",
          "action": "switch"
        },
        {
          "time": "46:56.10",
          "steam": "U:1:1747269814",
          "name": "求生小小生",
          "action": "switch"
        }
      ]
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261211-210711-c10m5_houseboat/auto-20261211-210711-c10m5_houseboat.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261211-210711-c10m5_houseboat/auto-20261211-210711-c10m5_houseboat.dem",
  "id": 232,
  "recorded": "2026-12-11 21:07:11"
},
{
  "map": "c9m2_lots",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "substitution": null,
  "server": "[CSS] Nanjing 2",
  "time": "24:45.56",
  "siMin": 15.993895,
  "date": "2026-12-11",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Cxzstar",
      "steam": "76561198999242989",
      "si": 17,
      "ci": 41,
      "tank": 29,
      "acc": 53.57,
      "hs": 4.28,
      "ffGiven": 0,
      "ffTaken": 5,
      "alive": "24:37.37",
      "deaths": 1,
      "kills": {
        "hunter": 14,
        "smoker": 13,
        "boomer": 9,
        "charger": 12,
        "jockey": 8,
        "spitter": 13,
        "si": 69,
        "common": 819,
        "tank": 15,
        "total": 903
      },
      "tankDmg": 57724
    },
    {
      "name": "No_Name_NoNa",
      "steam": "76561198411370935",
      "si": 24,
      "ci": 19,
      "tank": 31,
      "acc": 30.58,
      "hs": 3.77,
      "ffGiven": 15,
      "ffTaken": 4,
      "alive": "24:45.56",
      "deaths": 0,
      "kills": {
        "hunter": 13,
        "smoker": 30,
        "boomer": 10,
        "charger": 22,
        "jockey": 15,
        "spitter": 4,
        "si": 94,
        "common": 380,
        "tank": 21,
        "total": 495
      },
      "tankDmg": 61052
    },
    {
      "name": "符炫",
      "steam": "76561199757657404",
      "si": 31,
      "ci": 19,
      "tank": 23,
      "acc": 46.12,
      "hs": 4.67,
      "ffGiven": 12,
      "ffTaken": 9,
      "alive": "24:43.43",
      "deaths": 1,
      "kills": {
        "hunter": 22,
        "smoker": 8,
        "boomer": 23,
        "charger": 16,
        "jockey": 34,
        "spitter": 20,
        "si": 123,
        "common": 387,
        "tank": 4,
        "total": 514
      },
      "tankDmg": 46246
    },
    {
      "name": "求生小小生",
      "steam": "76561199707535542",
      "si": 28,
      "ci": 21,
      "tank": 17,
      "acc": 36.24,
      "hs": 3.11,
      "ffGiven": 4,
      "ffTaken": 13,
      "alive": "24:45.56",
      "deaths": 0,
      "kills": {
        "hunter": 16,
        "smoker": 32,
        "boomer": 11,
        "charger": 11,
        "jockey": 21,
        "spitter": 19,
        "si": 110,
        "common": 411,
        "tank": 9,
        "total": 530
      },
      "tankDmg": 33986
    }
  ],
  "stats": {
    "si": [
      17,
      24,
      31,
      28
    ],
    "ci": [
      41,
      19,
      19,
      21
    ],
    "tank": [
      29,
      31,
      23,
      17
    ],
    "acc": [
      53.57,
      30.58,
      46.12,
      36.24
    ],
    "hs": [
      4.28,
      3.77,
      4.67,
      3.11
    ],
    "ffGiven": [
      0,
      15,
      12,
      4
    ],
    "ffTaken": [
      5,
      4,
      9,
      13
    ],
    "med": [
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 1,
        "p": 0,
        "b": 0
      },
      {
        "m": 2,
        "p": 0,
        "b": 0
      },
      {
        "m": 3,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 53,
      "smokers": 83,
      "hunters": 65,
      "jockeys": 78,
      "chargers": 61,
      "spitters": 56,
      "totalSI": 396,
      "siMin": 15.993895,
      "tanks": 49,
      "tankMin": 1.979042,
      "commons": 1997,
      "ciMin": 80.656082
    },
    "timeAlive": {
      "full": "24:45.56",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261211-222104-c9m2_lots/auto-20261211-222104-c9m2_lots.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261211-222104-c9m2_lots/auto-20261211-222104-c9m2_lots.dem",
  "id": 233,
  "recorded": "2026-12-11 22:21:04"
},
{
  "map": "c11m3_garage",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "substitution": null,
  "server": "[CSS] Nanjing 1",
  "time": "18:31.83",
  "siMin": 11.548494,
  "date": "2026-12-11",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "与小猫为伴",
      "steam": "76561199213385289",
      "si": 26,
      "ci": 9,
      "tank": 24,
      "acc": 56.62,
      "hs": 4.8,
      "ffGiven": 10,
      "ffTaken": 4,
      "alive": "18:17.20",
      "deaths": 1
    },
    {
      "name": "Vanilla",
      "steam": "76561199208744812",
      "si": 25,
      "ci": 35,
      "tank": 18,
      "acc": 41.18,
      "hs": 2.47,
      "ffGiven": 6,
      "ffTaken": 12,
      "alive": "17:18.87",
      "deaths": 1
    },
    {
      "name": "小龙虾",
      "steam": "76561199802535334",
      "si": 26,
      "ci": 34,
      "tank": 26,
      "acc": 46.69,
      "hs": 4.01,
      "ffGiven": 0,
      "ffTaken": 12,
      "alive": "18:31.83",
      "deaths": 1
    },
    {
      "name": "ヰ世界情緒",
      "steam": "76561199076925118",
      "si": 23,
      "ci": 22,
      "tank": 32,
      "acc": 48.62,
      "hs": 2.55,
      "ffGiven": 20,
      "ffTaken": 8,
      "alive": "18:31.83",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      26,
      25,
      26,
      23
    ],
    "ci": [
      9,
      35,
      34,
      22
    ],
    "tank": [
      24,
      18,
      26,
      32
    ],
    "acc": [
      56.62,
      41.18,
      46.69,
      48.62
    ],
    "hs": [
      4.8,
      2.47,
      4.01,
      2.55
    ],
    "ffGiven": [
      10,
      6,
      0,
      20
    ],
    "ffTaken": [
      4,
      12,
      12,
      8
    ],
    "med": [
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 2,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 1,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 1,
        "p": 0,
        "b": 0
      },
      {
        "m": 1,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 29,
      "smokers": 36,
      "hunters": 43,
      "jockeys": 34,
      "chargers": 40,
      "spitters": 32,
      "totalSI": 214,
      "siMin": 11.548494,
      "tanks": 27,
      "tankMin": 1.457053,
      "commons": 1280,
      "ciMin": 69.075111
    },
    "timeAlive": {
      "full": "18:31.83",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 6,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "18:31.83",
          "steam": "U:1:409055257",
          "name": "Ada is tryin to be better",
          "action": "switch"
        },
        {
          "time": "18:31.83",
          "steam": "U:1:1133650991",
          "name": "命运中的男人",
          "action": "switch"
        },
        {
          "time": "18:31.83",
          "steam": "U:1:844519371",
          "name": "Eternity",
          "action": "switch"
        },
        {
          "time": "18:33.83",
          "steam": "U:1:844519371",
          "name": "Eternity",
          "action": "switch"
        },
        {
          "time": "18:33.83",
          "steam": "U:1:1133650991",
          "name": "命运中的男人",
          "action": "switch"
        },
        {
          "time": "18:33.83",
          "steam": "U:1:409055257",
          "name": "Ada is tryin to be better",
          "action": "switch"
        }
      ]
    }
  },
  "id": 234,
  "recorded": "2026-12-11 22:32:20"
},
{
  "map": "c6m3_port",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "substitution": null,
  "server": "[CSS] Nanjing 2",
  "time": "18:03.10",
  "siMin": 13.793739,
  "date": "2026-12-11",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Cxzstar",
      "steam": "76561198999242989",
      "si": 35,
      "ci": 38,
      "tank": 29,
      "acc": 47.55,
      "hs": 3.23,
      "ffGiven": 1,
      "ffTaken": 2,
      "alive": "18:03.10",
      "deaths": 0
    },
    {
      "name": "No_Name_NoNa",
      "steam": "76561198411370935",
      "si": 30,
      "ci": 23,
      "tank": 14,
      "acc": 52.11,
      "hs": 6.03,
      "ffGiven": 9,
      "ffTaken": 2,
      "alive": "17:56.03",
      "deaths": 1
    },
    {
      "name": "符炫",
      "steam": "76561199757657404",
      "si": 12,
      "ci": 13,
      "tank": 32,
      "acc": 46.58,
      "hs": 2.47,
      "ffGiven": 2,
      "ffTaken": 1,
      "alive": "17:44.33",
      "deaths": 1
    },
    {
      "name": "求生小小生",
      "steam": "76561199707535542",
      "si": 22,
      "ci": 27,
      "tank": 25,
      "acc": 40.33,
      "hs": 2.12,
      "ffGiven": 2,
      "ffTaken": 9,
      "alive": "17:00.07",
      "deaths": 1
    }
  ],
  "stats": {
    "si": [
      35,
      30,
      12,
      22
    ],
    "ci": [
      38,
      23,
      13,
      27
    ],
    "tank": [
      29,
      14,
      32,
      25
    ],
    "acc": [
      47.55,
      52.11,
      46.58,
      40.33
    ],
    "hs": [
      3.23,
      6.03,
      2.47,
      2.12
    ],
    "ffGiven": [
      1,
      9,
      2,
      2
    ],
    "ffTaken": [
      2,
      2,
      1,
      9
    ],
    "med": [
      {
        "kits": 0,
        "pills": 2,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 1,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 28,
      "smokers": 41,
      "hunters": 52,
      "jockeys": 52,
      "chargers": 42,
      "spitters": 34,
      "totalSI": 249,
      "siMin": 13.793739,
      "tanks": 24,
      "tankMin": 1.329517,
      "commons": 1093,
      "ciMin": 60.548419
    },
    "timeAlive": {
      "full": "18:03.10",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 235,
  "recorded": "2026-12-11 22:50:19"
},
{
  "map": "c6m3_port",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "substitution": null,
  "server": "[CSS] Nanjing 2",
  "time": "25:46.06",
  "siMin": 12.767883,
  "date": "2026-12-11",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Cxzstar",
      "steam": "76561198999242989",
      "si": 37,
      "ci": 33,
      "tank": 28,
      "acc": 49.61,
      "hs": 3.91,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "22:25.83",
      "deaths": 1,
      "kills": {
        "hunter": 31,
        "smoker": 25,
        "boomer": 15,
        "charger": 16,
        "jockey": 19,
        "spitter": 15,
        "si": 121,
        "common": 589,
        "tank": 6,
        "total": 716
      },
      "tankDmg": 45897
    },
    {
      "name": "No_Name_NoNa",
      "steam": "76561198411370935",
      "si": 25,
      "ci": 26,
      "tank": 19,
      "acc": 53.88,
      "hs": 5.59,
      "ffGiven": 41,
      "ffTaken": 15,
      "alive": "25:46.06",
      "deaths": 0,
      "kills": {
        "hunter": 23,
        "smoker": 14,
        "boomer": 5,
        "charger": 11,
        "jockey": 16,
        "spitter": 13,
        "si": 82,
        "common": 463,
        "tank": 8,
        "total": 553
      },
      "tankDmg": 30587
    },
    {
      "name": "符炫",
      "steam": "76561199757657404",
      "si": 13,
      "ci": 12,
      "tank": 29,
      "acc": 47.74,
      "hs": 2.8,
      "ffGiven": 1,
      "ffTaken": 13,
      "alive": "21:29.03",
      "deaths": 2,
      "aliveFinal": "25:28.60",
      "kills": {
        "hunter": 12,
        "smoker": 2,
        "boomer": 9,
        "charger": 10,
        "jockey": 5,
        "spitter": 5,
        "si": 43,
        "common": 220,
        "tank": 17,
        "total": 280
      },
      "tankDmg": 47325
    },
    {
      "name": "求生小小生",
      "steam": "76561199707535542",
      "si": 25,
      "ci": 29,
      "tank": 25,
      "acc": 41.12,
      "hs": 2.85,
      "ffGiven": 15,
      "ffTaken": 29,
      "alive": "25:46.06",
      "deaths": 1,
      "kills": {
        "hunter": 21,
        "smoker": 16,
        "boomer": 14,
        "charger": 6,
        "jockey": 14,
        "spitter": 12,
        "si": 83,
        "common": 531,
        "tank": 9,
        "total": 623
      },
      "tankDmg": 41452
    }
  ],
  "stats": {
    "si": [
      37,
      25,
      13,
      25
    ],
    "ci": [
      33,
      26,
      12,
      29
    ],
    "tank": [
      28,
      19,
      29,
      25
    ],
    "acc": [
      49.61,
      53.88,
      47.74,
      41.12
    ],
    "hs": [
      3.91,
      5.59,
      2.8,
      2.85
    ],
    "ffGiven": [
      0,
      41,
      1,
      15
    ],
    "ffTaken": [
      0,
      15,
      13,
      29
    ],
    "med": [
      {
        "kits": 1,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 0,
        "defibs": 1,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 2,
        "defibs": 0,
        "defibUsed": 1,
        "adr": 1
      }
    ],
    "throwables": [
      {
        "m": 1,
        "p": 0,
        "b": 0
      },
      {
        "m": 3,
        "p": 1,
        "b": 0
      },
      {
        "m": 1,
        "p": 0,
        "b": 0
      },
      {
        "m": 3,
        "p": 3,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 43,
      "smokers": 57,
      "hunters": 87,
      "jockeys": 54,
      "chargers": 43,
      "spitters": 45,
      "totalSI": 329,
      "siMin": 12.767883,
      "tanks": 41,
      "tankMin": 1.591134,
      "commons": 1804,
      "ciMin": 70.00991
    },
    "timeAlive": {
      "full": "25:46.06",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 2,
      "reconnects": 0,
      "joins": 4,
      "teamSwitches": 5,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "1:17.30",
          "steam": "U:1:409055257",
          "name": "Ada is tryin to be better",
          "action": "join"
        },
        {
          "time": "5:05.57",
          "steam": "U:1:844519371",
          "name": "Eternity",
          "action": "join"
        },
        {
          "time": "6:29.20",
          "steam": "U:1:333041428",
          "name": "調理農務系很有趣",
          "action": "join"
        },
        {
          "time": "7:49.00",
          "steam": "U:1:333041428",
          "name": "調理農務系很有趣",
          "action": "leave"
        },
        {
          "time": "11:47.47",
          "steam": "U:1:1747269814",
          "name": "求生小小生",
          "action": "leave"
        },
        {
          "time": "12:11.67",
          "steam": "U:1:1747269814",
          "name": "求生小小生",
          "action": "join"
        },
        {
          "time": "12:12.20",
          "steam": "U:1:1747269814",
          "name": "求生小小生",
          "action": "switch"
        },
        {
          "time": "25:46.07",
          "steam": "U:1:409055257",
          "name": "Ada is tryin to be better",
          "action": "switch"
        },
        {
          "time": "25:46.07",
          "steam": "U:1:844519371",
          "name": "Eternity",
          "action": "switch"
        },
        {
          "time": "25:48.10",
          "steam": "U:1:409055257",
          "name": "Ada is tryin to be better",
          "action": "switch"
        },
        {
          "time": "25:48.10",
          "steam": "U:1:844519371",
          "name": "Eternity",
          "action": "switch"
        }
      ]
    }
  },
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261211-231205-c6m3_port/auto-20261211-231205-c6m3_port.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261211-231205-c6m3_port/auto-20261211-231205-c6m3_port.dem",
  "id": 236,
  "recorded": "2026-12-11 23:12:05"
},
{
  "map": "c9m2_lots",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "substitution": null,
  "server": "[CSS] Nanjing 2",
  "time": "19:52.20",
  "siMin": 15.802717,
  "date": "2026-12-11",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "Cxzstar",
      "steam": "76561198999242989",
      "si": 16,
      "ci": 45,
      "tank": 29,
      "acc": 51.1,
      "hs": 4.62,
      "ffGiven": 2,
      "ffTaken": 0,
      "alive": "19:52.20",
      "deaths": 0
    },
    {
      "name": "No_Name_NoNa",
      "steam": "76561198411370935",
      "si": 20,
      "ci": 23,
      "tank": 36,
      "acc": 31.54,
      "hs": 3.22,
      "ffGiven": 17,
      "ffTaken": 0,
      "alive": "19:52.20",
      "deaths": 0
    },
    {
      "name": "符炫",
      "steam": "76561199757657404",
      "si": 34,
      "ci": 15,
      "tank": 17,
      "acc": 41.73,
      "hs": 3.52,
      "ffGiven": 3,
      "ffTaken": 0,
      "alive": "19:52.20",
      "deaths": 0
    },
    {
      "name": "求生小小生",
      "steam": "76561199707535542",
      "si": 30,
      "ci": 17,
      "tank": 19,
      "acc": 36.0,
      "hs": 2.94,
      "ffGiven": 0,
      "ffTaken": 22,
      "alive": "19:52.20",
      "deaths": 1
    }
  ],
  "stats": {
    "si": [
      16,
      20,
      34,
      30
    ],
    "ci": [
      45,
      23,
      15,
      17
    ],
    "tank": [
      29,
      36,
      17,
      19
    ],
    "acc": [
      51.1,
      31.54,
      41.73,
      36.0
    ],
    "hs": [
      4.62,
      3.22,
      3.52,
      2.94
    ],
    "ffGiven": [
      2,
      17,
      3,
      0
    ],
    "ffTaken": [
      0,
      0,
      0,
      22
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 1,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 40,
      "smokers": 68,
      "hunters": 59,
      "jockeys": 57,
      "chargers": 52,
      "spitters": 38,
      "totalSI": 314,
      "siMin": 15.802717,
      "tanks": 33,
      "tankMin": 1.660795,
      "commons": 1486,
      "ciMin": 74.786109
    },
    "timeAlive": {
      "full": "19:52.20",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 2,
      "reconnects": 0,
      "joins": 1,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "0:34.27",
          "steam": "U:1:913377566",
          "name": "远洋 钻石湾",
          "action": "leave"
        },
        {
          "time": "3:44.33",
          "steam": "U:1:333041428",
          "name": "調理農務系很有趣",
          "action": "join"
        },
        {
          "time": "5:07.57",
          "steam": "U:1:333041428",
          "name": "調理農務系很有趣",
          "action": "leave"
        }
      ]
    }
  },
  "recorded": "2026-12-11 21:59:20",
  "id": 247
},
{
  "map": "c11m2_offices",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "substitution": null,
  "server": "[CSS] Nanjing 1",
  "time": "06:38.66",
  "siMin": 6.772574,
  "date": "2026-12-11",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "爆刘继芬",
      "steam": "76561199805488324",
      "si": 20,
      "ci": 37,
      "tank": 24,
      "acc": 29.28,
      "hs": 1.72,
      "ffGiven": 2,
      "ffTaken": 0,
      "alive": "06:38.66",
      "deaths": 0
    },
    {
      "name": "BOOMER",
      "steam": "76561198349423029",
      "si": 13,
      "ci": 16,
      "tank": 19,
      "acc": 28.12,
      "hs": 1.17,
      "ffGiven": 4,
      "ffTaken": 5,
      "alive": "0:00.00",
      "deaths": 1
    },
    {
      "name": "符炫",
      "steam": "76561199757657404",
      "si": 53,
      "ci": 33,
      "tank": 42,
      "acc": 37.24,
      "hs": 3.16,
      "ffGiven": 5,
      "ffTaken": 4,
      "alive": "0:00.00",
      "deaths": 1
    },
    {
      "name": "Rosexi",
      "steam": "76561199795201945",
      "si": 13,
      "ci": 15,
      "tank": 15,
      "acc": 30.99,
      "hs": 2.14,
      "ffGiven": 2,
      "ffTaken": 4,
      "alive": "06:38.66",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      20,
      13,
      53,
      13
    ],
    "ci": [
      37,
      16,
      33,
      15
    ],
    "tank": [
      24,
      19,
      42,
      15
    ],
    "acc": [
      29.28,
      28.12,
      37.24,
      30.99
    ],
    "hs": [
      1.72,
      1.17,
      3.16,
      2.14
    ],
    "ffGiven": [
      2,
      4,
      5,
      2
    ],
    "ffTaken": [
      0,
      5,
      4,
      4
    ],
    "med": [
      {
        "kits": 1,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 1,
        "b": 0
      },
      {
        "m": 0,
        "p": 1,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 5,
      "smokers": 12,
      "hunters": 9,
      "jockeys": 5,
      "chargers": 6,
      "spitters": 8,
      "totalSI": 45,
      "siMin": 6.772574,
      "tanks": 5,
      "tankMin": 0.752508,
      "commons": 326,
      "ciMin": 49.063541
    },
    "timeAlive": {
      "full": "06:38.66",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 1,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 2,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "0:00.00",
          "steam": "U:1:747968228",
          "name": "Celester",
          "action": "leave"
        },
        {
          "time": "0:00.00",
          "steam": "U:1:1253119561",
          "name": "与小猫为伴",
          "action": "switch"
        },
        {
          "time": "0:01.03",
          "steam": "U:1:1253119561",
          "name": "与小猫为伴",
          "action": "switch"
        }
      ]
    }
  },
  "recorded": "2026-12-11 20:01:22",
  "id": 249
},
{
  "map": "c11m3_garage",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "substitution": null,
  "server": "[CSS] Nanjing 1",
  "time": "52:31.83",
  "siMin": 15.990692,
  "date": "2026-12-11",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "与小猫为伴",
      "steam": "76561199213385289",
      "si": 19,
      "ci": 25,
      "tank": 30,
      "acc": 52.75,
      "hs": 3.21,
      "ffGiven": 8,
      "ffTaken": 3,
      "alive": "52:30.30",
      "deaths": 1,
      "kills": {
        "hunter": 34,
        "smoker": 7,
        "boomer": 19,
        "charger": 38,
        "jockey": 44,
        "spitter": 19,
        "si": 161,
        "common": 960,
        "tank": 33,
        "total": 1154
      },
      "tankDmg": 158437
    },
    {
      "name": "Vanilla",
      "steam": "76561199208744812",
      "si": 9,
      "ci": 46,
      "tank": 25,
      "acc": 46.54,
      "hs": 6.17,
      "ffGiven": 4,
      "ffTaken": 9,
      "alive": "52:31.83",
      "deaths": 0,
      "kills": {
        "hunter": 8,
        "smoker": 10,
        "boomer": 4,
        "charger": 29,
        "jockey": 17,
        "spitter": 6,
        "si": 74,
        "common": 1784,
        "tank": 35,
        "total": 1893
      },
      "tankDmg": 133174
    },
    {
      "name": "小龙虾",
      "steam": "76561199802535334",
      "si": 28,
      "ci": 15,
      "tank": 19,
      "acc": 47.11,
      "hs": 4.14,
      "ffGiven": 8,
      "ffTaken": 5,
      "alive": "52:31.83",
      "deaths": 1,
      "kills": {
        "hunter": 38,
        "smoker": 50,
        "boomer": 43,
        "charger": 32,
        "jockey": 27,
        "spitter": 41,
        "si": 231,
        "common": 579,
        "tank": 29,
        "total": 839
      },
      "tankDmg": 98139
    },
    {
      "name": "ヰ世界情緒",
      "steam": "76561199076925118",
      "si": 45,
      "ci": 15,
      "tank": 26,
      "acc": 47.99,
      "hs": 5.63,
      "ffGiven": 6,
      "ffTaken": 9,
      "alive": "52:00.37",
      "deaths": 1,
      "kills": {
        "hunter": 79,
        "smoker": 106,
        "boomer": 41,
        "charger": 37,
        "jockey": 59,
        "spitter": 52,
        "si": 374,
        "common": 587,
        "tank": 34,
        "total": 995
      },
      "tankDmg": 135822
    }
  ],
  "stats": {
    "si": [
      19,
      9,
      28,
      45
    ],
    "ci": [
      25,
      46,
      15,
      15
    ],
    "tank": [
      30,
      25,
      19,
      26
    ],
    "acc": [
      52.75,
      46.54,
      47.11,
      47.99
    ],
    "hs": [
      3.21,
      6.17,
      4.14,
      5.63
    ],
    "ffGiven": [
      8,
      4,
      8,
      6
    ],
    "ffTaken": [
      3,
      9,
      5,
      9
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 1
      },
      {
        "kits": 2,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 1
      },
      {
        "kits": 1,
        "pills": 2,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 4,
        "p": 2,
        "b": 0
      },
      {
        "m": 1,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 2,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 1
      }
    ],
    "teamKills": {
      "boomers": 107,
      "smokers": 173,
      "hunters": 159,
      "jockeys": 147,
      "chargers": 136,
      "spitters": 118,
      "totalSI": 840,
      "siMin": 15.990692,
      "tanks": 131,
      "tankMin": 2.493786,
      "commons": 3910,
      "ciMin": 74.432861
    },
    "timeAlive": {
      "full": "52:31.83",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 9,
      "reconnects": 5,
      "joins": 12,
      "teamSwitches": 6,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "2:36.20",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "join"
        },
        {
          "time": "9:58.67",
          "steam": "U:1:844519371",
          "name": "Eternity",
          "action": "join"
        },
        {
          "time": "11:21.80",
          "steam": "U:1:409055257",
          "name": "Ada is tryin to be better",
          "action": "join"
        },
        {
          "time": "15:40.27",
          "steam": "U:1:333041428",
          "name": "調理農務系很有趣",
          "action": "join"
        },
        {
          "time": "16:29.40",
          "steam": "U:1:333041428",
          "name": "調理農務系很有趣",
          "action": "leave"
        },
        {
          "time": "16:37.73",
          "steam": "U:1:333041428",
          "name": "調理農務系很有趣",
          "action": "join"
        },
        {
          "time": "16:54.63",
          "steam": "U:1:747968228",
          "name": "Celester",
          "action": "join"
        },
        {
          "time": "18:42.70",
          "steam": "U:1:333041428",
          "name": "調理農務系很有趣",
          "action": "leave"
        },
        {
          "time": "18:54.83",
          "steam": "U:1:333041428",
          "name": "調理農務系很有趣",
          "action": "join"
        },
        {
          "time": "21:21.33",
          "steam": "U:1:747968228",
          "name": "Celester",
          "action": "leave"
        },
        {
          "time": "26:37.10",
          "steam": "U:1:382068217",
          "name": "Hollis",
          "action": "join"
        },
        {
          "time": "28:19.93",
          "steam": "U:1:333041428",
          "name": "調理農務系很有趣",
          "action": "leave"
        },
        {
          "time": "28:38.93",
          "steam": "U:1:333041428",
          "name": "調理農務系很有趣",
          "action": "join"
        },
        {
          "time": "28:48.40",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "leave"
        },
        {
          "time": "28:53.93",
          "steam": "U:1:382068217",
          "name": "Hollis",
          "action": "leave"
        },
        {
          "time": "29:56.87",
          "steam": "U:1:747968228",
          "name": "Celester",
          "action": "join"
        },
        {
          "time": "30:01.63",
          "steam": "U:1:333041428",
          "name": "調理農務系很有趣",
          "action": "leave"
        },
        {
          "time": "30:54.37",
          "steam": "U:1:333041428",
          "name": "調理農務系很有趣",
          "action": "join"
        },
        {
          "time": "31:11.23",
          "steam": "U:1:333041428",
          "name": "調理農務系很有趣",
          "action": "leave"
        },
        {
          "time": "38:40.80",
          "steam": "U:1:1133650991",
          "name": "命运中的男人",
          "action": "join"
        },
        {
          "time": "39:04.97",
          "steam": "U:1:747968228",
          "name": "Celester",
          "action": "leave"
        },
        {
          "time": "52:31.83",
          "steam": "U:1:409055257",
          "name": "Ada is tryin to be better",
          "action": "switch"
        },
        {
          "time": "52:31.83",
          "steam": "U:1:1133650991",
          "name": "命运中的男人",
          "action": "switch"
        },
        {
          "time": "52:31.83",
          "steam": "U:1:844519371",
          "name": "Eternity",
          "action": "switch"
        },
        {
          "time": "52:33.87",
          "steam": "U:1:844519371",
          "name": "Eternity",
          "action": "switch"
        },
        {
          "time": "52:33.87",
          "steam": "U:1:1133650991",
          "name": "命运中的男人",
          "action": "switch"
        },
        {
          "time": "52:33.87",
          "steam": "U:1:409055257",
          "name": "Ada is tryin to be better",
          "action": "switch"
        }
      ]
    }
  },
  "recorded": "2026-12-11 21:31:48",
  "demoUrl": "https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261211-213148-c11m3_garage/auto-20261211-213148-c11m3_garage.dem",
  "demoMirror": "https://ghfast.top/https://github.com/fukantXK/demo-archive/releases/download/demo-auto-20261211-213148-c11m3_garage/auto-20261211-213148-c11m3_garage.dem",
  "id": 250
},
{
  "map": "c1m4_atrium",
  "category": "trio",
  "bots": [
    "Nick"
  ],
  "botsAlive": [],
  "substitution": null,
  "server": "[CSS] Nanjing 1",
  "time": "06:45.70",
  "siMin": 5.472023,
  "date": "2026-12-12",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "y星程",
      "steam": "76561199822355417",
      "si": 32,
      "ci": 53,
      "tank": 89,
      "acc": 54.68,
      "hs": 8.87,
      "ffGiven": 15,
      "ffTaken": 6,
      "alive": "06:45.70",
      "deaths": 0
    },
    {
      "name": "Eternity",
      "steam": "76561198804785099",
      "si": 57,
      "ci": 30,
      "tank": 4,
      "acc": 70.18,
      "hs": 12.28,
      "ffGiven": 0,
      "ffTaken": 7,
      "alive": "5:41.63",
      "deaths": 1
    },
    {
      "name": "ZeYan:D",
      "steam": "76561199556829954",
      "si": 11,
      "ci": 16,
      "tank": 7,
      "acc": 34.53,
      "hs": 3.6,
      "ffGiven": 6,
      "ffTaken": 8,
      "alive": "1:39.67",
      "deaths": 2,
      "aliveFinal": "2:44.60"
    }
  ],
  "stats": {
    "si": [
      32,
      57,
      11
    ],
    "ci": [
      53,
      30,
      16
    ],
    "tank": [
      89,
      4,
      7
    ],
    "acc": [
      54.68,
      70.18,
      34.53
    ],
    "hs": [
      8.87,
      12.28,
      3.6
    ],
    "ffGiven": [
      15,
      0,
      6
    ],
    "ffTaken": [
      6,
      7,
      8
    ],
    "med": [
      {
        "kits": 0,
        "pills": 2,
        "defibs": 0,
        "defibUsed": 2,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 1,
        "defibs": 2,
        "defibUsed": 0,
        "adr": 1
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 2,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 5,
      "smokers": 7,
      "hunters": 7,
      "jockeys": 4,
      "chargers": 9,
      "spitters": 5,
      "totalSI": 37,
      "siMin": 5.472023,
      "tanks": 2,
      "tankMin": 0.295785,
      "commons": 148,
      "ciMin": 21.888092
    },
    "timeAlive": {
      "full": "-",
      "trio": "06:45.70",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 237,
  "recorded": "2026-12-12 01:15:46"
},
{
  "map": "c1m4_atrium",
  "category": "trio",
  "bots": [
    "Nick"
  ],
  "botsAlive": [],
  "substitution": null,
  "server": "[CSS] Nanjing 1",
  "time": "06:30.73",
  "siMin": 5.681624,
  "date": "2026-12-12",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "y星程",
      "steam": "76561199822355417",
      "si": 41,
      "ci": 34,
      "tank": 12,
      "acc": 43.98,
      "hs": 2.09,
      "ffGiven": 2,
      "ffTaken": 4,
      "alive": "06:30.73",
      "deaths": 0
    },
    {
      "name": "Eternity",
      "steam": "76561198804785099",
      "si": 38,
      "ci": 33,
      "tank": 48,
      "acc": 61,
      "hs": 13,
      "ffGiven": 0,
      "ffTaken": 5,
      "alive": "2:09.93",
      "deaths": 2,
      "aliveFinal": "6:28.00"
    },
    {
      "name": "ZeYan:D",
      "steam": "76561199556829954",
      "si": 22,
      "ci": 33,
      "tank": 40,
      "acc": 20.91,
      "hs": 1.33,
      "ffGiven": 7,
      "ffTaken": 0,
      "alive": "06:30.73",
      "deaths": 1
    }
  ],
  "stats": {
    "si": [
      41,
      38,
      22
    ],
    "ci": [
      34,
      33,
      33
    ],
    "tank": [
      12,
      48,
      40
    ],
    "acc": [
      43.98,
      61,
      20.91
    ],
    "hs": [
      2.09,
      13,
      1.33
    ],
    "ffGiven": [
      2,
      0,
      7
    ],
    "ffTaken": [
      4,
      5,
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 1,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 1,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 6,
      "smokers": 4,
      "hunters": 5,
      "jockeys": 11,
      "chargers": 5,
      "spitters": 6,
      "totalSI": 37,
      "siMin": 5.681624,
      "tanks": 0,
      "tankMin": 0,
      "commons": 128,
      "ciMin": 19.655347
    },
    "timeAlive": {
      "full": "-",
      "trio": "06:30.73",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 1,
      "reconnects": 0,
      "joins": 1,
      "teamSwitches": 1,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "1:25.80",
          "steam": "U:1:862364412",
          "name": "宝哥1980",
          "action": "join"
        },
        {
          "time": "1:25.80",
          "steam": "U:1:862364412",
          "name": "宝哥1980",
          "action": "switch"
        },
        {
          "time": "3:34.30",
          "steam": "U:1:862364412",
          "name": "宝哥1980",
          "action": "leave"
        }
      ]
    }
  },
  "id": 238,
  "recorded": "2026-12-12 01:24:08"
},
{
  "map": "c2m5_concert",
  "category": "trio",
  "bots": [
    "Coach",
    "Ellis"
  ],
  "botsAlive": [
    "Ellis"
  ],
  "substitution": {
    "left": [
      "ZeYan:D"
    ],
    "joined": []
  },
  "server": "[CSS] Nanjing 1",
  "time": "02:37.16",
  "siMin": 4.581125,
  "date": "2026-12-12",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "y星程",
      "steam": "76561199822355417",
      "si": 67,
      "ci": 51,
      "tank": 10,
      "acc": 41.67,
      "hs": 5.77,
      "ffGiven": 12,
      "ffTaken": 6,
      "alive": "02:37.16",
      "deaths": 0
    },
    {
      "name": "没睡醒",
      "steam": "76561199657798865",
      "si": 17,
      "ci": 22,
      "tank": 61,
      "acc": 58.5,
      "hs": 7.48,
      "ffGiven": 15,
      "ffTaken": 6,
      "alive": "2:35.03",
      "deaths": 1
    },
    {
      "name": "ZeYan:D",
      "steam": "76561199556829954",
      "si": 0,
      "ci": 0,
      "tank": 0,
      "acc": 0,
      "hs": 0,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "02:37.16",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      67,
      17,
      0
    ],
    "ci": [
      51,
      22,
      0
    ],
    "tank": [
      10,
      61,
      0
    ],
    "acc": [
      41.67,
      58.5,
      0
    ],
    "hs": [
      5.77,
      7.48,
      0
    ],
    "ffGiven": [
      12,
      15,
      0
    ],
    "ffTaken": [
      6,
      6,
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 1,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 2,
      "smokers": 3,
      "hunters": 2,
      "jockeys": 1,
      "chargers": 2,
      "spitters": 2,
      "totalSI": 12,
      "siMin": 4.581125,
      "tanks": 1,
      "tankMin": 0.38176,
      "commons": 94,
      "ciMin": 35.885482
    },
    "timeAlive": {
      "full": "-",
      "trio": "02:37.16",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 1,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 3,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "2:22.97",
          "steam": "U:1:1596564226",
          "name": "ZeYan:D",
          "action": "switch"
        },
        {
          "time": "2:37.17",
          "steam": "U:1:1596564226",
          "name": "ZeYan:D",
          "action": "switch"
        },
        {
          "time": "2:39.23",
          "steam": "U:1:1596564226",
          "name": "ZeYan:D",
          "action": "switch"
        },
        {
          "time": "2:41.90",
          "steam": "U:1:1596564226",
          "name": "ZeYan:D",
          "action": "leave"
        }
      ]
    }
  },
  "id": 239,
  "recorded": "2026-12-12 01:02:10"
},
{
  "map": "c2m5_concert",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "substitution": null,
  "server": "[CSS] Nanjing 1",
  "time": "05:42.09",
  "siMin": 7.541655,
  "date": "2026-12-12",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "y星程",
      "steam": "76561199822355417",
      "si": 37,
      "ci": 25,
      "tank": 44,
      "acc": 42.96,
      "hs": 3.95,
      "ffGiven": 5,
      "ffTaken": 18,
      "alive": "05:42.09",
      "deaths": 0
    },
    {
      "name": "没睡醒",
      "steam": "76561199657798865",
      "si": 14,
      "ci": 10,
      "tank": 23,
      "acc": 34.93,
      "hs": 4.37,
      "ffGiven": 3,
      "ffTaken": 2,
      "alive": "5:21.90",
      "deaths": 1
    },
    {
      "name": "ZeYan:D",
      "steam": "76561199556829954",
      "si": 14,
      "ci": 3,
      "tank": 10,
      "acc": 31.79,
      "hs": 1.99,
      "ffGiven": 6,
      "ffTaken": 0,
      "alive": "05:42.09",
      "deaths": 1
    }
  ],
  "stats": {
    "si": [
      37,
      14,
      14
    ],
    "ci": [
      25,
      10,
      3
    ],
    "tank": [
      44,
      23,
      10
    ],
    "acc": [
      42.96,
      34.93,
      31.79
    ],
    "hs": [
      3.95,
      4.37,
      1.99
    ],
    "ffGiven": [
      5,
      3,
      6
    ],
    "ffTaken": [
      18,
      2,
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 5,
      "smokers": 10,
      "hunters": 4,
      "jockeys": 7,
      "chargers": 9,
      "spitters": 8,
      "totalSI": 43,
      "siMin": 7.541655,
      "tanks": 4,
      "tankMin": 0.701549,
      "commons": 298,
      "ciMin": 52.265422
    },
    "timeAlive": {
      "full": "05:42.09",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 1,
      "reconnects": 0,
      "joins": 2,
      "teamSwitches": 2,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "0:51.13",
          "steam": "U:1:1596564226",
          "name": "ZeYan:D",
          "action": "leave"
        },
        {
          "time": "1:27.43",
          "steam": "U:1:844519371",
          "name": "Eternity",
          "action": "join"
        },
        {
          "time": "1:49.77",
          "steam": "U:1:844519371",
          "name": "Eternity",
          "action": "switch"
        },
        {
          "time": "2:39.13",
          "steam": "U:1:1596564226",
          "name": "ZeYan:D",
          "action": "join"
        },
        {
          "time": "2:40.70",
          "steam": "U:1:1596564226",
          "name": "ZeYan:D",
          "action": "switch"
        }
      ]
    }
  },
  "id": 240,
  "recorded": "2026-12-12 01:07:32"
},
{
  "map": "c2m5_concert",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "substitution": null,
  "server": "[CSS] Nanjing 1",
  "time": "02:39.19",
  "siMin": 6.783919,
  "date": "2026-12-12",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "y星程",
      "steam": "76561199822355417",
      "si": 28,
      "ci": 23,
      "tank": 26,
      "acc": 38,
      "hs": 8,
      "ffGiven": 9,
      "ffTaken": 11,
      "alive": "02:39.19",
      "deaths": 1
    },
    {
      "name": "没睡醒",
      "steam": "76561199657798865",
      "si": 28,
      "ci": 15,
      "tank": 41,
      "acc": 42.95,
      "hs": 3.85,
      "ffGiven": 1,
      "ffTaken": 2,
      "alive": "02:39.19",
      "deaths": 0
    },
    {
      "name": "ZeYan:D",
      "steam": "76561199556829954",
      "si": 22,
      "ci": 9,
      "tank": 28,
      "acc": 39.86,
      "hs": 3.62,
      "ffGiven": 9,
      "ffTaken": 10,
      "alive": "02:39.19",
      "deaths": 0
    },
    {
      "name": "宝哥1980",
      "steam": "76561198822630140",
      "si": 22,
      "ci": 53,
      "tank": 5,
      "acc": 53.85,
      "hs": 6.41,
      "ffGiven": 4,
      "ffTaken": 0,
      "alive": "02:39.19",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      28,
      28,
      22,
      22
    ],
    "ci": [
      23,
      15,
      9,
      53
    ],
    "tank": [
      26,
      41,
      28,
      5
    ],
    "acc": [
      38,
      42.95,
      39.86,
      53.85
    ],
    "hs": [
      8,
      3.85,
      3.62,
      6.41
    ],
    "ffGiven": [
      9,
      1,
      9,
      4
    ],
    "ffTaken": [
      11,
      2,
      10,
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 1,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 1,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 2,
      "smokers": 3,
      "hunters": 4,
      "jockeys": 3,
      "chargers": 3,
      "spitters": 3,
      "totalSI": 18,
      "siMin": 6.783919,
      "tanks": 2,
      "tankMin": 0.753768,
      "commons": 117,
      "ciMin": 44.095478
    },
    "timeAlive": {
      "full": "02:39.19",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 241,
  "recorded": "2026-12-12 00:52:14"
},
{
  "map": "c2m5_concert",
  "category": "trio",
  "bots": [
    "Coach"
  ],
  "botsAlive": [],
  "substitution": null,
  "server": "[CSS] Nanjing 1",
  "time": "02:01.20",
  "siMin": 2.970296,
  "date": "2026-12-12",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "y星程",
      "steam": "76561199822355417",
      "si": 33,
      "ci": 61,
      "tank": 29,
      "acc": 59.26,
      "hs": 3.7,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "1:44.20",
      "deaths": 1
    },
    {
      "name": "没睡醒",
      "steam": "76561199657798865",
      "si": 33,
      "ci": 26,
      "tank": 43,
      "acc": 35.63,
      "hs": 2.3,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "02:01.20",
      "deaths": 0
    },
    {
      "name": "ZeYan:D",
      "steam": "76561199556829954",
      "si": 33,
      "ci": 12,
      "tank": 29,
      "acc": 43.53,
      "hs": 3.53,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "02:01.20",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      33,
      33,
      33
    ],
    "ci": [
      61,
      26,
      12
    ],
    "tank": [
      29,
      43,
      29
    ],
    "acc": [
      59.26,
      35.63,
      43.53
    ],
    "hs": [
      3.7,
      2.3,
      3.53
    ],
    "ffGiven": [
      0,
      0,
      0
    ],
    "ffTaken": [
      0,
      0,
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 1,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 1,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 1,
      "smokers": 2,
      "hunters": 0,
      "jockeys": 1,
      "chargers": 1,
      "spitters": 1,
      "totalSI": 6,
      "siMin": 2.970296,
      "tanks": 1,
      "tankMin": 0.495049,
      "commons": 88,
      "ciMin": 43.56435
    },
    "timeAlive": {
      "full": "-",
      "trio": "02:01.20",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 242,
  "recorded": "2026-12-12 00:58:23"
},
{
  "map": "c2m4_barns",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "substitution": null,
  "server": "[CSS] Nanjing 1",
  "time": "06:06.46",
  "siMin": 5.566672,
  "date": "2026-12-12",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "y星程",
      "steam": "76561199822355417",
      "si": 44,
      "ci": 26,
      "tank": 18,
      "acc": 31.14,
      "hs": 2.31,
      "ffGiven": 18,
      "ffTaken": 10,
      "alive": "06:06.46",
      "deaths": 1
    },
    {
      "name": "没睡醒",
      "steam": "76561199657798865",
      "si": 21,
      "ci": 26,
      "tank": 36,
      "acc": 26.66,
      "hs": 1.47,
      "ffGiven": 1,
      "ffTaken": 17,
      "alive": "06:06.46",
      "deaths": 1
    },
    {
      "name": "ZeYan:D",
      "steam": "76561199556829954",
      "si": 21,
      "ci": 29,
      "tank": 31,
      "acc": 25.32,
      "hs": 2.53,
      "ffGiven": 18,
      "ffTaken": 10,
      "alive": "5:26.30",
      "deaths": 1
    },
    {
      "name": "宝哥1980",
      "steam": "76561198822630140",
      "si": 15,
      "ci": 18,
      "tank": 15,
      "acc": 37.78,
      "hs": 2.22,
      "ffGiven": 17,
      "ffTaken": 17,
      "alive": "06:06.46",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      44,
      21,
      21,
      15
    ],
    "ci": [
      26,
      26,
      29,
      18
    ],
    "tank": [
      18,
      36,
      31,
      15
    ],
    "acc": [
      31.14,
      26.66,
      25.32,
      37.78
    ],
    "hs": [
      2.31,
      1.47,
      2.53,
      2.22
    ],
    "ffGiven": [
      18,
      1,
      18,
      17
    ],
    "ffTaken": [
      10,
      17,
      10,
      17
    ],
    "med": [
      {
        "kits": 1,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 1
      },
      {
        "kits": 1,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 2,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 1,
        "p": 0,
        "b": 0
      },
      {
        "m": 1,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 6,
      "smokers": 3,
      "hunters": 6,
      "jockeys": 8,
      "chargers": 5,
      "spitters": 6,
      "totalSI": 34,
      "siMin": 5.566672,
      "tanks": 4,
      "tankMin": 0.654902,
      "commons": 295,
      "ciMin": 48.299068
    },
    "timeAlive": {
      "full": "06:06.46",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 243,
  "recorded": "2026-12-12 00:42:02"
},
{
  "map": "c2m5_concert",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "substitution": null,
  "server": "[CSS] Nanjing 1",
  "time": "00:17.40",
  "siMin": 3.448275,
  "date": "2026-12-12",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "y星程",
      "steam": "76561199822355417",
      "si": 0,
      "ci": 0,
      "tank": 0,
      "acc": 0,
      "hs": 0,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "00:17.40",
      "deaths": 0
    },
    {
      "name": "没睡醒",
      "steam": "76561199657798865",
      "si": 0,
      "ci": 40,
      "tank": 0,
      "acc": 25,
      "hs": 0,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "00:17.40",
      "deaths": 0
    },
    {
      "name": "ZeYan:D",
      "steam": "76561199556829954",
      "si": 100,
      "ci": 60,
      "tank": 0,
      "acc": 30.43,
      "hs": 0,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "00:17.40",
      "deaths": 0
    },
    {
      "name": "宝哥1980",
      "steam": "76561198822630140",
      "si": 0,
      "ci": 0,
      "tank": 0,
      "acc": 0,
      "hs": 0,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "00:17.40",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      0,
      0,
      100,
      0
    ],
    "ci": [
      0,
      40,
      60,
      0
    ],
    "tank": [
      0,
      0,
      0,
      0
    ],
    "acc": [
      0,
      25,
      30.43,
      0
    ],
    "hs": [
      0,
      0,
      0,
      0
    ],
    "ffGiven": [
      0,
      0,
      0,
      0
    ],
    "ffTaken": [
      0,
      0,
      0,
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 0,
      "smokers": 0,
      "hunters": 0,
      "jockeys": 1,
      "chargers": 0,
      "spitters": 0,
      "totalSI": 1,
      "siMin": 3.448275,
      "tanks": 0,
      "tankMin": 0,
      "commons": 5,
      "ciMin": 17.241378
    },
    "timeAlive": {
      "full": "00:17.40",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "id": 244,
  "recorded": "2026-12-12 00:50:26"
},
{
  "map": "c2m1_highway",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "substitution": null,
  "server": "[CSS] Nanjing 1",
  "time": "05:49.76",
  "siMin": 5.31783,
  "date": "2026-12-12",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "y星程",
      "steam": "76561199822355417",
      "si": 39,
      "ci": 23,
      "tank": 39,
      "acc": 40.95,
      "hs": 1.78,
      "ffGiven": 4,
      "ffTaken": 3,
      "alive": "05:49.76",
      "deaths": 0
    },
    {
      "name": "没睡醒",
      "steam": "76561199657798865",
      "si": 19,
      "ci": 30,
      "tank": 16,
      "acc": 27.92,
      "hs": 1.68,
      "ffGiven": 7,
      "ffTaken": 18,
      "alive": "5:27.63",
      "deaths": 1
    },
    {
      "name": "ZeYan:D",
      "steam": "76561199556829954",
      "si": 23,
      "ci": 26,
      "tank": 29,
      "acc": 26.47,
      "hs": 1.61,
      "ffGiven": 7,
      "ffTaken": 6,
      "alive": "05:49.76",
      "deaths": 0
    },
    {
      "name": "宝哥1980",
      "steam": "76561198822630140",
      "si": 19,
      "ci": 21,
      "tank": 17,
      "acc": 39.88,
      "hs": 1.16,
      "ffGiven": 16,
      "ffTaken": 7,
      "alive": "5:41.83",
      "deaths": 1
    }
  ],
  "stats": {
    "si": [
      39,
      19,
      23,
      19
    ],
    "ci": [
      23,
      30,
      26,
      21
    ],
    "tank": [
      39,
      16,
      29,
      17
    ],
    "acc": [
      40.95,
      27.92,
      26.47,
      39.88
    ],
    "hs": [
      1.78,
      1.68,
      1.61,
      1.16
    ],
    "ffGiven": [
      4,
      7,
      7,
      16
    ],
    "ffTaken": [
      3,
      18,
      6,
      7
    ],
    "med": [
      {
        "kits": 1,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 2,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 1,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 6,
      "smokers": 5,
      "hunters": 5,
      "jockeys": 5,
      "chargers": 6,
      "spitters": 4,
      "totalSI": 31,
      "siMin": 5.31783,
      "tanks": 3,
      "tankMin": 0.514628,
      "commons": 306,
      "ciMin": 52.492134
    },
    "timeAlive": {
      "full": "05:49.76",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "recorded": "2026-12-12 00:27:33",
  "id": 245
},
{
  "map": "c2m4_barns",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "substitution": null,
  "server": "[CSS] Nanjing 1",
  "time": "03:40.40",
  "siMin": 4.355716,
  "date": "2026-12-12",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "y星程",
      "steam": "76561199822355417",
      "si": 31,
      "ci": 27,
      "tank": 38,
      "acc": 31.72,
      "hs": 1.51,
      "ffGiven": 14,
      "ffTaken": 9,
      "alive": "03:40.40",
      "deaths": 0
    },
    {
      "name": "没睡醒",
      "steam": "76561199657798865",
      "si": 6,
      "ci": 5,
      "tank": 9,
      "acc": 32.02,
      "hs": 2.96,
      "ffGiven": 0,
      "ffTaken": 1,
      "alive": "1:03.30",
      "deaths": 1
    },
    {
      "name": "ZeYan:D",
      "steam": "76561199556829954",
      "si": 31,
      "ci": 28,
      "tank": 32,
      "acc": 26.45,
      "hs": 1.37,
      "ffGiven": 0,
      "ffTaken": 16,
      "alive": "3:38.13",
      "deaths": 1
    },
    {
      "name": "宝哥1980",
      "steam": "76561198822630140",
      "si": 31,
      "ci": 40,
      "tank": 21,
      "acc": 73.33,
      "hs": 2.22,
      "ffGiven": 18,
      "ffTaken": 6,
      "alive": "03:40.40",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      31,
      6,
      31,
      31
    ],
    "ci": [
      27,
      5,
      28,
      40
    ],
    "tank": [
      38,
      9,
      32,
      21
    ],
    "acc": [
      31.72,
      32.02,
      26.45,
      73.33
    ],
    "hs": [
      1.51,
      2.96,
      1.37,
      2.22
    ],
    "ffGiven": [
      14,
      0,
      0,
      18
    ],
    "ffTaken": [
      9,
      1,
      16,
      6
    ],
    "med": [
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 1,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 1,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 1,
      "smokers": 4,
      "hunters": 2,
      "jockeys": 5,
      "chargers": 3,
      "spitters": 1,
      "totalSI": 16,
      "siMin": 4.355716,
      "tanks": 2,
      "tankMin": 0.544464,
      "commons": 176,
      "ciMin": 47.912883
    },
    "timeAlive": {
      "full": "03:40.40",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "recorded": "2026-12-12 00:36:27",
  "id": 246
},
{
  "map": "c2m1_highway",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "substitution": {
    "left": [
      "NNTBN"
    ],
    "joined": [
      "宝哥1980"
    ]
  },
  "server": "[CSS] Nanjing 1",
  "time": "03:53.83",
  "siMin": 5.13186,
  "date": "2026-12-12",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "y星程",
      "steam": "76561199822355417",
      "si": 50,
      "ci": 27,
      "tank": 19,
      "acc": 46.93,
      "hs": 4.47,
      "ffGiven": 6,
      "ffTaken": 2,
      "alive": "03:53.83",
      "deaths": 0
    },
    {
      "name": "没睡醒",
      "steam": "76561199657798865",
      "si": 0,
      "ci": 33,
      "tank": 16,
      "acc": 29.52,
      "hs": 2.15,
      "ffGiven": 3,
      "ffTaken": 2,
      "alive": "2:58.33",
      "deaths": 1
    },
    {
      "name": "ZeYan:D",
      "steam": "76561199556829954",
      "si": 35,
      "ci": 21,
      "tank": 29,
      "acc": 28.29,
      "hs": 1.75,
      "ffGiven": 0,
      "ffTaken": 5,
      "alive": "03:53.83",
      "deaths": 1
    },
    {
      "name": "NNTBN",
      "steam": "76561199387600147",
      "si": 0,
      "ci": 0,
      "tank": 0,
      "acc": 0,
      "hs": 0,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "03:53.83",
      "deaths": 0
    }
  ],
  "stats": {
    "si": [
      50,
      0,
      35,
      0
    ],
    "ci": [
      27,
      33,
      21,
      0
    ],
    "tank": [
      19,
      16,
      29,
      0
    ],
    "acc": [
      46.93,
      29.52,
      28.29,
      0
    ],
    "hs": [
      4.47,
      2.15,
      1.75,
      0
    ],
    "ffGiven": [
      6,
      3,
      0,
      0
    ],
    "ffTaken": [
      2,
      2,
      5,
      0
    ],
    "med": [
      {
        "kits": 1,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 1,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 1,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 3,
      "smokers": 3,
      "hunters": 3,
      "jockeys": 2,
      "chargers": 5,
      "spitters": 4,
      "totalSI": 20,
      "siMin": 5.13186,
      "tanks": 2,
      "tankMin": 0.513186,
      "commons": 190,
      "ciMin": 48.75267
    },
    "timeAlive": {
      "full": "03:53.83",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 1,
      "reconnects": 0,
      "joins": 1,
      "teamSwitches": 1,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "1:59.57",
          "steam": "U:1:1427334419",
          "name": "NNTBN",
          "action": "leave"
        },
        {
          "time": "2:07.03",
          "steam": "U:1:862364412",
          "name": "宝哥1980",
          "action": "join"
        },
        {
          "time": "2:08.63",
          "steam": "U:1:862364412",
          "name": "宝哥1980",
          "action": "switch"
        }
      ]
    }
  },
  "recorded": "2026-12-12 00:22:10",
  "id": 248
},
{
  "map": "c1m4_atrium",
  "category": "solo",
  "bots": [
    "Ellis",
    "Coach"
  ],
  "botsAlive": [],
  "substitution": null,
  "server": "[CSS] Nanjing 1",
  "time": "03:00.66",
  "siMin": 3.321009,
  "date": "2026-12-12",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "y星程",
      "steam": "76561199822355417",
      "si": 100,
      "ci": 100,
      "tank": 100,
      "acc": 60.87,
      "hs": 10.14,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "03:00.66",
      "deaths": 0,
      "tankDmg": 4000,
      "kills": {
        "hunter": 2,
        "smoker": 1,
        "boomer": 2,
        "charger": 1,
        "jockey": 2,
        "spitter": 2,
        "si": 10,
        "common": 50,
        "tank": 1,
        "total": 61
      }
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      100
    ],
    "acc": [
      60.87
    ],
    "hs": [
      10.14
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 2,
        "p": 1,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 2,
      "smokers": 1,
      "hunters": 2,
      "jockeys": 2,
      "chargers": 1,
      "spitters": 2,
      "totalSI": 10,
      "siMin": 3.321009,
      "tanks": 1,
      "tankMin": 0.3321,
      "commons": 50,
      "ciMin": 16.605047
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "03:00.66"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 1,
      "teamSwitches": 3,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "1:13.77",
          "steam": "U:1:1596564226",
          "name": "ZeYan:D",
          "action": "join"
        },
        {
          "time": "1:13.77",
          "steam": "U:1:1596564226",
          "name": "ZeYan:D",
          "action": "switch"
        },
        {
          "time": "3:00.67",
          "steam": "U:1:1697533137",
          "name": "没睡醒",
          "action": "switch"
        },
        {
          "time": "3:02.70",
          "steam": "U:1:1697533137",
          "name": "没睡醒",
          "action": "switch"
        }
      ]
    }
  },
  "recorded": "2026-12-12 12:40:43",
  "id": 251
},
{
  "map": "c3m1_plankcountry",
  "category": "full-team",
  "bots": [
    "Coach"
  ],
  "botsAlive": [
    "Coach"
  ],
  "substitution": null,
  "server": "[CSS] Nanjing 1",
  "time": "02:29.03",
  "siMin": 4.428538,
  "date": "2026-12-12",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "y星程",
      "steam": "76561199822355417",
      "si": 55,
      "ci": 32,
      "tank": 29,
      "acc": 32.65,
      "hs": 2.3,
      "ffGiven": 1,
      "ffTaken": 4,
      "alive": "02:29.03",
      "deaths": 0,
      "tankDmg": 2090,
      "kills": {
        "hunter": 1,
        "smoker": 2,
        "boomer": 1,
        "charger": 0,
        "jockey": 1,
        "spitter": 1,
        "si": 6,
        "common": 39,
        "tank": 1,
        "total": 46
      }
    },
    {
      "name": "没睡醒",
      "steam": "76561199657798865",
      "si": 0,
      "ci": 13,
      "tank": 14,
      "acc": 70.21,
      "hs": 6.38,
      "ffGiven": 0,
      "ffTaken": 1,
      "alive": "1:53.27",
      "deaths": 1,
      "tankDmg": 1000,
      "kills": {
        "hunter": 0,
        "smoker": 0,
        "boomer": 0,
        "charger": 0,
        "jockey": 0,
        "spitter": 0,
        "si": 0,
        "common": 16,
        "tank": 0,
        "total": 16
      }
    },
    {
      "name": "ZeYan:D",
      "steam": "76561199556829954",
      "si": 9,
      "ci": 38,
      "tank": 47,
      "acc": 32.25,
      "hs": 2.03,
      "ffGiven": 7,
      "ffTaken": 0,
      "alive": "02:29.03",
      "deaths": 0,
      "tankDmg": 3398,
      "kills": {
        "hunter": 0,
        "smoker": 0,
        "boomer": 0,
        "charger": 0,
        "jockey": 1,
        "spitter": 0,
        "si": 1,
        "common": 47,
        "tank": 0,
        "total": 48
      }
    }
  ],
  "stats": {
    "si": [
      55,
      0,
      9
    ],
    "ci": [
      32,
      13,
      38
    ],
    "tank": [
      29,
      14,
      47
    ],
    "acc": [
      32.65,
      70.21,
      32.25
    ],
    "hs": [
      2.3,
      6.38,
      2.03
    ],
    "ffGiven": [
      1,
      0,
      7
    ],
    "ffTaken": [
      4,
      1,
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 1,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 1,
      "smokers": 2,
      "hunters": 3,
      "jockeys": 3,
      "chargers": 1,
      "spitters": 1,
      "totalSI": 11,
      "siMin": 4.428538,
      "tanks": 1,
      "tankMin": 0.402594,
      "commons": 123,
      "ciMin": 49.519115
    },
    "timeAlive": {
      "full": "02:29.03",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "recorded": "2026-12-12 12:46:18",
  "id": 252
},
{
  "map": "c3m1_plankcountry",
  "category": "full-team",
  "bots": [
    "Coach"
  ],
  "botsAlive": [
    "Coach"
  ],
  "substitution": null,
  "server": "[CSS] Nanjing 1",
  "time": "07:57.26",
  "siMin": 7.542952,
  "date": "2026-12-12",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "y星程",
      "steam": "76561199822355417",
      "si": 47,
      "ci": 42,
      "tank": 42,
      "acc": 32.23,
      "hs": 2.73,
      "ffGiven": 51,
      "ffTaken": 6,
      "alive": "07:57.26",
      "deaths": 0,
      "tankDmg": 11627,
      "kills": {
        "hunter": 4,
        "smoker": 7,
        "boomer": 7,
        "charger": 1,
        "jockey": 4,
        "spitter": 5,
        "si": 28,
        "common": 194,
        "tank": 3,
        "total": 225
      }
    },
    {
      "name": "没睡醒",
      "steam": "76561199657798865",
      "si": 15,
      "ci": 19,
      "tank": 18,
      "acc": 38.95,
      "hs": 3.68,
      "ffGiven": 8,
      "ffTaken": 48,
      "alive": "6:48.33",
      "deaths": 1,
      "tankDmg": 5140,
      "kills": {
        "hunter": 2,
        "smoker": 1,
        "boomer": 0,
        "charger": 2,
        "jockey": 1,
        "spitter": 3,
        "si": 9,
        "common": 90,
        "tank": 1,
        "total": 100
      }
    },
    {
      "name": "ZeYan:D",
      "steam": "76561199556829954",
      "si": 25,
      "ci": 19,
      "tank": 31,
      "acc": 34.25,
      "hs": 0.69,
      "ffGiven": 38,
      "ffTaken": 38,
      "alive": "07:57.26",
      "deaths": 0,
      "tankDmg": 8521,
      "kills": {
        "hunter": 3,
        "smoker": 1,
        "boomer": 2,
        "charger": 4,
        "jockey": 5,
        "spitter": 0,
        "si": 15,
        "common": 86,
        "tank": 2,
        "total": 103
      }
    }
  ],
  "stats": {
    "si": [
      47,
      15,
      25
    ],
    "ci": [
      42,
      19,
      19
    ],
    "tank": [
      42,
      18,
      31
    ],
    "acc": [
      32.23,
      38.95,
      34.25
    ],
    "hs": [
      2.73,
      3.68,
      0.69
    ],
    "ffGiven": [
      51,
      8,
      38
    ],
    "ffTaken": [
      6,
      48,
      38
    ],
    "med": [
      {
        "kits": 1,
        "pills": 2,
        "defibs": 0,
        "defibUsed": 1,
        "adr": 0
      },
      {
        "kits": 2,
        "pills": 2,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 1
      },
      {
        "kits": 1,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 6,
        "p": 1,
        "b": 1
      },
      {
        "m": 1,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 1,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 9,
      "smokers": 9,
      "hunters": 13,
      "jockeys": 10,
      "chargers": 8,
      "spitters": 11,
      "totalSI": 60,
      "siMin": 7.542952,
      "tanks": 6,
      "tankMin": 0.754295,
      "commons": 464,
      "ciMin": 58.332164
    },
    "timeAlive": {
      "full": "07:57.26",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "recorded": "2026-12-12 12:50:33",
  "id": 253
},
{
  "map": "c3m3_shantytown",
  "category": "full-team",
  "bots": [
    "Coach"
  ],
  "botsAlive": [
    "Coach"
  ],
  "substitution": null,
  "server": "[CSS] Nanjing 1",
  "time": "06:56.70",
  "siMin": 5.471561,
  "date": "2026-12-12",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "y星程",
      "steam": "76561199822355417",
      "si": 29,
      "ci": 26,
      "tank": 32,
      "acc": 36.43,
      "hs": 2.33,
      "ffGiven": 3,
      "ffTaken": 64,
      "alive": "06:56.70",
      "deaths": 0,
      "tankDmg": 7478,
      "kills": {
        "hunter": 1,
        "smoker": 2,
        "boomer": 2,
        "charger": 1,
        "jockey": 1,
        "spitter": 4,
        "si": 11,
        "common": 101,
        "tank": 2,
        "total": 114
      }
    },
    {
      "name": "没睡醒",
      "steam": "76561199657798865",
      "si": 16,
      "ci": 27,
      "tank": 28,
      "acc": 30.57,
      "hs": 1.01,
      "ffGiven": 155,
      "ffTaken": 3,
      "alive": "6:40.47",
      "deaths": 1,
      "tankDmg": 6635,
      "kills": {
        "hunter": 2,
        "smoker": 0,
        "boomer": 1,
        "charger": 3,
        "jockey": 0,
        "spitter": 0,
        "si": 6,
        "common": 108,
        "tank": 2,
        "total": 116
      }
    },
    {
      "name": "ZeYan:D",
      "steam": "76561199556829954",
      "si": 37,
      "ci": 18,
      "tank": 33,
      "acc": 48.4,
      "hs": 2.95,
      "ffGiven": 0,
      "ffTaken": 34,
      "alive": "06:56.70",
      "deaths": 0,
      "tankDmg": 7741,
      "kills": {
        "hunter": 1,
        "smoker": 5,
        "boomer": 2,
        "charger": 2,
        "jockey": 3,
        "spitter": 1,
        "si": 14,
        "common": 69,
        "tank": 1,
        "total": 84
      }
    }
  ],
  "stats": {
    "si": [
      29,
      16,
      37
    ],
    "ci": [
      26,
      27,
      18
    ],
    "tank": [
      32,
      28,
      33
    ],
    "acc": [
      36.43,
      30.57,
      48.4
    ],
    "hs": [
      2.33,
      1.01,
      2.95
    ],
    "ffGiven": [
      3,
      155,
      0
    ],
    "ffTaken": [
      64,
      3,
      34
    ],
    "med": [
      {
        "kits": 1,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 2,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 1
      },
      {
        "kits": 1,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 3,
        "p": 2,
        "b": 0
      },
      {
        "m": 1,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 1,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 5,
      "smokers": 8,
      "hunters": 6,
      "jockeys": 6,
      "chargers": 8,
      "spitters": 5,
      "totalSI": 38,
      "siMin": 5.471561,
      "tanks": 5,
      "tankMin": 0.719942,
      "commons": 393,
      "ciMin": 56.587467
    },
    "timeAlive": {
      "full": "06:56.70",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "recorded": "2026-12-12 13:04:23",
  "id": 254
},
{
  "map": "c3m3_shantytown",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "substitution": null,
  "server": "[CSS] Nanjing 1",
  "time": "02:37.83",
  "siMin": 4.941924,
  "date": "2026-12-12",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "y星程",
      "steam": "76561199822355417",
      "si": 31,
      "ci": 34,
      "tank": 11,
      "acc": 27.81,
      "hs": 3.55,
      "ffGiven": 3,
      "ffTaken": 122,
      "alive": "02:37.83",
      "deaths": 0,
      "tankDmg": 822,
      "kills": {
        "hunter": 0,
        "smoker": 1,
        "boomer": 1,
        "charger": 1,
        "jockey": 0,
        "spitter": 1,
        "si": 4,
        "common": 50,
        "tank": 0,
        "total": 54
      }
    },
    {
      "name": "NNTBN",
      "steam": "76561199387600147",
      "si": 8,
      "ci": 21,
      "tank": 1,
      "acc": 25.43,
      "hs": 2.75,
      "ffGiven": 0,
      "ffTaken": 40,
      "alive": "02:37.83",
      "deaths": 0,
      "tankDmg": 40,
      "kills": {
        "hunter": 0,
        "smoker": 0,
        "boomer": 0,
        "charger": 1,
        "jockey": 0,
        "spitter": 0,
        "si": 1,
        "common": 30,
        "tank": 0,
        "total": 31
      }
    },
    {
      "name": "没睡醒",
      "steam": "76561199657798865",
      "si": 15,
      "ci": 31,
      "tank": 38,
      "acc": 26.55,
      "hs": 3.39,
      "ffGiven": 226,
      "ffTaken": 3,
      "alive": "02:37.83",
      "deaths": 0,
      "tankDmg": 2824,
      "kills": {
        "hunter": 0,
        "smoker": 0,
        "boomer": 0,
        "charger": 1,
        "jockey": 1,
        "spitter": 0,
        "si": 2,
        "common": 45,
        "tank": 0,
        "total": 47
      }
    },
    {
      "name": "ZeYan:D",
      "steam": "76561199556829954",
      "si": 46,
      "ci": 14,
      "tank": 50,
      "acc": 43.68,
      "hs": 4.02,
      "ffGiven": 0,
      "ffTaken": 64,
      "alive": "02:37.83",
      "deaths": 0,
      "tankDmg": 3676,
      "kills": {
        "hunter": 1,
        "smoker": 1,
        "boomer": 1,
        "charger": 0,
        "jockey": 2,
        "spitter": 1,
        "si": 6,
        "common": 20,
        "tank": 1,
        "total": 27
      }
    }
  ],
  "stats": {
    "si": [
      31,
      8,
      15,
      46
    ],
    "ci": [
      34,
      21,
      31,
      14
    ],
    "tank": [
      11,
      1,
      38,
      50
    ],
    "acc": [
      27.81,
      25.43,
      26.55,
      43.68
    ],
    "hs": [
      3.55,
      2.75,
      3.39,
      4.02
    ],
    "ffGiven": [
      3,
      0,
      226,
      0
    ],
    "ffTaken": [
      122,
      40,
      3,
      64
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 1,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 2,
      "smokers": 2,
      "hunters": 1,
      "jockeys": 3,
      "chargers": 3,
      "spitters": 2,
      "totalSI": 13,
      "siMin": 4.941924,
      "tanks": 1,
      "tankMin": 0.380148,
      "commons": 145,
      "ciMin": 55.121463
    },
    "timeAlive": {
      "full": "02:37.83",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 1,
      "reconnects": 0,
      "joins": 1,
      "teamSwitches": 2,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "0:00.00",
          "steam": "U:1:1924550185",
          "name": "ele walker",
          "action": "leave"
        },
        {
          "time": "0:00.00",
          "steam": "U:1:1924550185",
          "name": "ele walker",
          "action": "join"
        },
        {
          "time": "0:00.00",
          "steam": "U:1:1924550185",
          "name": "ele walker",
          "action": "switch"
        },
        {
          "time": "0:01.00",
          "steam": "U:1:1924550185",
          "name": "ele walker",
          "action": "switch"
        }
      ]
    }
  },
  "recorded": "2026-12-12 13:47:49",
  "id": 255
},
{
  "map": "c3m3_shantytown",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "substitution": null,
  "server": "[CSS] Nanjing 1",
  "time": "06:37.23",
  "siMin": 5.286564,
  "date": "2026-12-12",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "y星程",
      "steam": "76561199822355417",
      "si": 34,
      "ci": 34,
      "tank": 28,
      "acc": 28.03,
      "hs": 2.91,
      "ffGiven": 6,
      "ffTaken": 3,
      "alive": "6:27.73",
      "deaths": 1,
      "tankDmg": 5715,
      "kills": {
        "hunter": 1,
        "smoker": 3,
        "boomer": 0,
        "charger": 4,
        "jockey": 1,
        "spitter": 3,
        "si": 12,
        "common": 120,
        "tank": 1,
        "total": 133
      }
    },
    {
      "name": "NNTBN",
      "steam": "76561199387600147",
      "si": 9,
      "ci": 18,
      "tank": 19,
      "acc": 27.21,
      "hs": 3.51,
      "ffGiven": 18,
      "ffTaken": 13,
      "alive": "06:37.23",
      "deaths": 0,
      "tankDmg": 3958,
      "kills": {
        "hunter": 1,
        "smoker": 0,
        "boomer": 1,
        "charger": 0,
        "jockey": 0,
        "spitter": 1,
        "si": 3,
        "common": 64,
        "tank": 1,
        "total": 68
      }
    },
    {
      "name": "没睡醒",
      "steam": "76561199657798865",
      "si": 23,
      "ci": 27,
      "tank": 27,
      "acc": 28.53,
      "hs": 2.38,
      "ffGiven": 6,
      "ffTaken": 4,
      "alive": "06:37.23",
      "deaths": 0,
      "tankDmg": 5596,
      "kills": {
        "hunter": 4,
        "smoker": 0,
        "boomer": 2,
        "charger": 1,
        "jockey": 1,
        "spitter": 0,
        "si": 8,
        "common": 96,
        "tank": 3,
        "total": 107
      }
    },
    {
      "name": "ZeYan:D",
      "steam": "76561199556829954",
      "si": 34,
      "ci": 20,
      "tank": 26,
      "acc": 33.57,
      "hs": 2.35,
      "ffGiven": 10,
      "ffTaken": 20,
      "alive": "06:37.23",
      "deaths": 0,
      "tankDmg": 5351,
      "kills": {
        "hunter": 3,
        "smoker": 2,
        "boomer": 3,
        "charger": 0,
        "jockey": 2,
        "spitter": 2,
        "si": 12,
        "common": 71,
        "tank": 0,
        "total": 83
      }
    }
  ],
  "stats": {
    "si": [
      34,
      9,
      23,
      34
    ],
    "ci": [
      34,
      18,
      27,
      20
    ],
    "tank": [
      28,
      19,
      27,
      26
    ],
    "acc": [
      28.03,
      27.21,
      28.53,
      33.57
    ],
    "hs": [
      2.91,
      3.51,
      2.38,
      2.35
    ],
    "ffGiven": [
      6,
      18,
      6,
      10
    ],
    "ffTaken": [
      3,
      13,
      4,
      20
    ],
    "med": [
      {
        "kits": 1,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 1,
        "p": 0,
        "b": 0
      },
      {
        "m": 1,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 6,
      "smokers": 5,
      "hunters": 9,
      "jockeys": 4,
      "chargers": 5,
      "spitters": 6,
      "totalSI": 35,
      "siMin": 5.286564,
      "tanks": 5,
      "tankMin": 0.755223,
      "commons": 351,
      "ciMin": 53.016689
    },
    "timeAlive": {
      "full": "06:37.23",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 2,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "6:37.23",
          "steam": "U:1:1924550185",
          "name": "ele walker",
          "action": "switch"
        },
        {
          "time": "6:39.30",
          "steam": "U:1:1924550185",
          "name": "ele walker",
          "action": "switch"
        }
      ]
    }
  },
  "recorded": "2026-12-12 13:51:58",
  "id": 256
},
{
  "map": "c3m3_shantytown",
  "category": "full-team",
  "bots": [
    "Coach"
  ],
  "botsAlive": [
    "Coach"
  ],
  "substitution": null,
  "server": "[CSS] Nanjing 1",
  "time": "04:17.50",
  "siMin": 5.592233,
  "date": "2026-12-12",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "y星程",
      "steam": "76561199822355417",
      "si": 25,
      "ci": 23,
      "tank": 21,
      "acc": 28.15,
      "hs": 2.1,
      "ffGiven": 3,
      "ffTaken": 4,
      "alive": "04:17.50",
      "deaths": 0,
      "tankDmg": 2404,
      "kills": {
        "hunter": 1,
        "smoker": 1,
        "boomer": 0,
        "charger": 3,
        "jockey": 0,
        "spitter": 1,
        "si": 6,
        "common": 53,
        "tank": 1,
        "total": 60
      }
    },
    {
      "name": "没睡醒",
      "steam": "76561199657798865",
      "si": 29,
      "ci": 38,
      "tank": 23,
      "acc": 25.42,
      "hs": 2.71,
      "ffGiven": 41,
      "ffTaken": 0,
      "alive": "04:17.50",
      "deaths": 0,
      "tankDmg": 2610,
      "kills": {
        "hunter": 1,
        "smoker": 1,
        "boomer": 1,
        "charger": 1,
        "jockey": 2,
        "spitter": 1,
        "si": 7,
        "common": 88,
        "tank": 0,
        "total": 95
      }
    },
    {
      "name": "ZeYan:D",
      "steam": "76561199556829954",
      "si": 25,
      "ci": 18,
      "tank": 41,
      "acc": 41.56,
      "hs": 2.47,
      "ffGiven": 1,
      "ffTaken": 9,
      "alive": "04:17.50",
      "deaths": 0,
      "tankDmg": 4737,
      "kills": {
        "hunter": 1,
        "smoker": 2,
        "boomer": 1,
        "charger": 0,
        "jockey": 2,
        "spitter": 0,
        "si": 6,
        "common": 41,
        "tank": 0,
        "total": 47
      }
    }
  ],
  "stats": {
    "si": [
      25,
      29,
      25
    ],
    "ci": [
      23,
      38,
      18
    ],
    "tank": [
      21,
      23,
      41
    ],
    "acc": [
      28.15,
      25.42,
      41.56
    ],
    "hs": [
      2.1,
      2.71,
      2.47
    ],
    "ffGiven": [
      3,
      41,
      1
    ],
    "ffTaken": [
      4,
      0,
      9
    ],
    "med": [
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 2,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 1,
        "b": 0
      },
      {
        "m": 0,
        "p": 1,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 2,
      "smokers": 4,
      "hunters": 4,
      "jockeys": 5,
      "chargers": 5,
      "spitters": 4,
      "totalSI": 24,
      "siMin": 5.592233,
      "tanks": 2,
      "tankMin": 0.466019,
      "commons": 232,
      "ciMin": 54.058254
    },
    "timeAlive": {
      "full": "04:17.50",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "recorded": "2026-12-12 13:37:39",
  "id": 257
},
{
  "map": "c3m3_shantytown",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "substitution": null,
  "server": "[CSS] Nanjing 1",
  "time": "00:37.59",
  "siMin": 3.191501,
  "date": "2026-12-12",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "y星程",
      "steam": "76561199822355417",
      "si": 50,
      "ci": 30,
      "tank": 0,
      "acc": 44.44,
      "hs": 0.0,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "00:37.59",
      "deaths": 0,
      "tankDmg": 0,
      "kills": {
        "hunter": 0,
        "smoker": 0,
        "boomer": 1,
        "charger": 0,
        "jockey": 0,
        "spitter": 0,
        "si": 1,
        "common": 10,
        "tank": 0,
        "total": 11
      }
    },
    {
      "name": "NNTBN",
      "steam": "76561199387600147",
      "si": 0,
      "ci": 15,
      "tank": 0,
      "acc": 45.45,
      "hs": 0.0,
      "ffGiven": 5,
      "ffTaken": 0,
      "alive": "00:37.59",
      "deaths": 0,
      "tankDmg": 0,
      "kills": {
        "hunter": 0,
        "smoker": 0,
        "boomer": 0,
        "charger": 0,
        "jockey": 0,
        "spitter": 0,
        "si": 0,
        "common": 5,
        "tank": 0,
        "total": 5
      }
    },
    {
      "name": "没睡醒",
      "steam": "76561199657798865",
      "si": 50,
      "ci": 15,
      "tank": 0,
      "acc": 25.93,
      "hs": 0.0,
      "ffGiven": 0,
      "ffTaken": 5,
      "alive": "00:37.59",
      "deaths": 0,
      "tankDmg": 0,
      "kills": {
        "hunter": 1,
        "smoker": 0,
        "boomer": 0,
        "charger": 0,
        "jockey": 0,
        "spitter": 0,
        "si": 1,
        "common": 5,
        "tank": 0,
        "total": 6
      }
    },
    {
      "name": "ZeYan:D",
      "steam": "76561199556829954",
      "si": 0,
      "ci": 39,
      "tank": 0,
      "acc": 39.39,
      "hs": 0.0,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "00:37.59",
      "deaths": 0,
      "tankDmg": 0,
      "kills": {
        "hunter": 0,
        "smoker": 0,
        "boomer": 0,
        "charger": 0,
        "jockey": 0,
        "spitter": 0,
        "si": 0,
        "common": 13,
        "tank": 0,
        "total": 13
      }
    }
  ],
  "stats": {
    "si": [
      50,
      0,
      50,
      0
    ],
    "ci": [
      30,
      15,
      15,
      39
    ],
    "tank": [
      0,
      0,
      0,
      0
    ],
    "acc": [
      44.44,
      45.45,
      25.93,
      39.39
    ],
    "hs": [
      0.0,
      0.0,
      0.0,
      0.0
    ],
    "ffGiven": [
      0,
      5,
      0,
      0
    ],
    "ffTaken": [
      0,
      0,
      5,
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 1,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 1,
      "smokers": 0,
      "hunters": 1,
      "jockeys": 0,
      "chargers": 0,
      "spitters": 0,
      "totalSI": 2,
      "siMin": 3.191501,
      "tanks": 0,
      "tankMin": 0.0,
      "commons": 33,
      "ciMin": 52.659778
    },
    "timeAlive": {
      "full": "00:37.59",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "recorded": "2026-12-12 13:44:58",
  "id": 258
},
{
  "map": "c1m4_atrium",
  "category": "solo",
  "bots": [
    "Coach"
  ],
  "botsAlive": [],
  "substitution": null,
  "server": "[CSS] Nanjing 2",
  "time": "02:29.06",
  "siMin": 3.220041,
  "date": "2026-12-12",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "y星程",
      "steam": "76561199822355417",
      "si": 100,
      "ci": 100,
      "tank": 0,
      "acc": 40.43,
      "hs": 1.06,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "02:29.06",
      "deaths": 0,
      "tankDmg": 0,
      "kills": {
        "hunter": 2,
        "smoker": 1,
        "boomer": 2,
        "charger": 1,
        "jockey": 1,
        "spitter": 1,
        "si": 8,
        "common": 39,
        "tank": 0,
        "total": 47
      }
    }
  ],
  "stats": {
    "si": [
      100
    ],
    "ci": [
      100
    ],
    "tank": [
      0
    ],
    "acc": [
      40.43
    ],
    "hs": [
      1.06
    ],
    "ffGiven": [
      0
    ],
    "ffTaken": [
      0
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 1,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 2,
      "smokers": 1,
      "hunters": 2,
      "jockeys": 1,
      "chargers": 1,
      "spitters": 1,
      "totalSI": 8,
      "siMin": 3.220041,
      "tanks": 0,
      "tankMin": 0.0,
      "commons": 39,
      "ciMin": 15.697702
    },
    "timeAlive": {
      "full": "-",
      "trio": "-",
      "duo": "-",
      "solo": "02:29.06"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 2,
      "teamSwitches": 2,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "2:07.97",
          "steam": "U:1:1596564226",
          "name": "ZeYan:D",
          "action": "join"
        },
        {
          "time": "2:07.97",
          "steam": "U:1:1596564226",
          "name": "ZeYan:D",
          "action": "switch"
        },
        {
          "time": "2:25.70",
          "steam": "U:1:1697533137",
          "name": "没睡醒",
          "action": "join"
        },
        {
          "time": "2:25.70",
          "steam": "U:1:1697533137",
          "name": "没睡醒",
          "action": "switch"
        }
      ]
    }
  },
  "recorded": "2026-12-12 14:49:29",
  "id": 259
},
{
  "map": "c3m4_plantation",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "substitution": null,
  "server": "[CSS] Nanjing 2",
  "time": "05:29.10",
  "siMin": 4.922515,
  "date": "2026-12-12",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "y星程",
      "steam": "76561199822355417",
      "si": 59,
      "ci": 40,
      "tank": 32,
      "acc": 56.9,
      "hs": 6.9,
      "ffGiven": 14,
      "ffTaken": 31,
      "alive": "05:29.10",
      "deaths": 0,
      "tankDmg": 4384,
      "kills": {
        "hunter": 5,
        "smoker": 2,
        "boomer": 1,
        "charger": 1,
        "jockey": 5,
        "spitter": 2,
        "si": 16,
        "common": 117,
        "tank": 2,
        "total": 135
      }
    },
    {
      "name": "NNTBN",
      "steam": "76561199387600147",
      "si": 11,
      "ci": 11,
      "tank": 15,
      "acc": 43.2,
      "hs": 7.2,
      "ffGiven": 0,
      "ffTaken": 22,
      "alive": "4:33.93",
      "deaths": 1,
      "tankDmg": 2087,
      "kills": {
        "hunter": 1,
        "smoker": 1,
        "boomer": 0,
        "charger": 0,
        "jockey": 0,
        "spitter": 1,
        "si": 3,
        "common": 33,
        "tank": 0,
        "total": 36
      }
    },
    {
      "name": "ZeYan:D",
      "steam": "76561199556829954",
      "si": 19,
      "ci": 22,
      "tank": 31,
      "acc": 54.32,
      "hs": 4.53,
      "ffGiven": 58,
      "ffTaken": 15,
      "alive": "4:46.23",
      "deaths": 1,
      "tankDmg": 4264,
      "kills": {
        "hunter": 1,
        "smoker": 1,
        "boomer": 0,
        "charger": 2,
        "jockey": 0,
        "spitter": 1,
        "si": 5,
        "common": 64,
        "tank": 0,
        "total": 69
      }
    },
    {
      "name": "没睡醒",
      "steam": "76561199657798865",
      "si": 7,
      "ci": 18,
      "tank": 22,
      "acc": 64.03,
      "hs": 4.32,
      "ffGiven": 16,
      "ffTaken": 20,
      "alive": "3:59.60",
      "deaths": 1,
      "tankDmg": 2979,
      "kills": {
        "hunter": 0,
        "smoker": 1,
        "boomer": 1,
        "charger": 0,
        "jockey": 0,
        "spitter": 0,
        "si": 2,
        "common": 51,
        "tank": 1,
        "total": 54
      }
    }
  ],
  "stats": {
    "si": [
      59,
      11,
      19,
      7
    ],
    "ci": [
      40,
      11,
      22,
      18
    ],
    "tank": [
      32,
      15,
      31,
      22
    ],
    "acc": [
      56.9,
      43.2,
      54.32,
      64.03
    ],
    "hs": [
      6.9,
      7.2,
      4.53,
      4.32
    ],
    "ffGiven": [
      14,
      0,
      58,
      16
    ],
    "ffTaken": [
      31,
      22,
      15,
      20
    ],
    "med": [
      {
        "kits": 1,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 2,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 2,
      "smokers": 5,
      "hunters": 7,
      "jockeys": 5,
      "chargers": 4,
      "spitters": 4,
      "totalSI": 27,
      "siMin": 4.922515,
      "tanks": 3,
      "tankMin": 0.546946,
      "commons": 290,
      "ciMin": 52.871459
    },
    "timeAlive": {
      "full": "05:29.10",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 1,
      "reconnects": 0,
      "joins": 1,
      "teamSwitches": 1,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "1:07.80",
          "steam": "U:1:1427334419",
          "name": "NNTBN",
          "action": "leave"
        },
        {
          "time": "2:14.20",
          "steam": "U:1:1427334419",
          "name": "NNTBN",
          "action": "join"
        },
        {
          "time": "2:15.93",
          "steam": "U:1:1427334419",
          "name": "NNTBN",
          "action": "switch"
        }
      ]
    }
  },
  "recorded": "2026-12-12 14:59:27",
  "id": 260
},
{
  "map": "c4m3_sugarmill_b",
  "category": "full-team",
  "bots": [
    "Coach"
  ],
  "botsAlive": [
    "Coach"
  ],
  "substitution": null,
  "server": "[CSS] Nanjing 2",
  "time": "03:55.23",
  "siMin": 4.081053,
  "date": "2026-12-12",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "y星程",
      "steam": "76561199822355417",
      "si": 31,
      "ci": 33,
      "tank": 15,
      "acc": 23.39,
      "hs": 2.92,
      "ffGiven": 0,
      "ffTaken": 11,
      "alive": "03:55.23",
      "deaths": 1,
      "tankDmg": 1440,
      "kills": {
        "hunter": 0,
        "smoker": 2,
        "boomer": 0,
        "charger": 0,
        "jockey": 1,
        "spitter": 2,
        "si": 5,
        "common": 70,
        "tank": 0,
        "total": 75
      }
    },
    {
      "name": "ZeYan:D",
      "steam": "76561199556829954",
      "si": 19,
      "ci": 23,
      "tank": 42,
      "acc": 48.98,
      "hs": 4.08,
      "ffGiven": 17,
      "ffTaken": 0,
      "alive": "03:55.23",
      "deaths": 0,
      "tankDmg": 4109,
      "kills": {
        "hunter": 1,
        "smoker": 0,
        "boomer": 2,
        "charger": 0,
        "jockey": 0,
        "spitter": 0,
        "si": 3,
        "common": 48,
        "tank": 1,
        "total": 52
      }
    },
    {
      "name": "没睡醒",
      "steam": "76561199657798865",
      "si": 31,
      "ci": 17,
      "tank": 14,
      "acc": 37.85,
      "hs": 1.69,
      "ffGiven": 0,
      "ffTaken": 3,
      "alive": "2:56.07",
      "deaths": 1,
      "tankDmg": 1360,
      "kills": {
        "hunter": 1,
        "smoker": 0,
        "boomer": 1,
        "charger": 2,
        "jockey": 1,
        "spitter": 0,
        "si": 5,
        "common": 37,
        "tank": 0,
        "total": 42
      }
    }
  ],
  "stats": {
    "si": [
      31,
      19,
      31
    ],
    "ci": [
      33,
      23,
      17
    ],
    "tank": [
      15,
      42,
      14
    ],
    "acc": [
      23.39,
      48.98,
      37.85
    ],
    "hs": [
      2.92,
      4.08,
      1.69
    ],
    "ffGiven": [
      0,
      17,
      0
    ],
    "ffTaken": [
      11,
      0,
      3
    ],
    "med": [
      {
        "kits": 2,
        "pills": 3,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 2,
        "p": 0,
        "b": 1
      },
      {
        "m": 0,
        "p": 1,
        "b": 0
      },
      {
        "m": 1,
        "p": 0,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 3,
      "smokers": 2,
      "hunters": 3,
      "jockeys": 2,
      "chargers": 3,
      "spitters": 3,
      "totalSI": 16,
      "siMin": 4.081053,
      "tanks": 2,
      "tankMin": 0.510131,
      "commons": 212,
      "ciMin": 54.073963
    },
    "timeAlive": {
      "full": "03:55.23",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 0,
      "subs": null,
      "charSwitches": null,
      "timeline": []
    }
  },
  "recorded": "2026-12-12 15:31:30",
  "id": 261
},
{
  "map": "c4m3_sugarmill_b",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "substitution": null,
  "server": "[CSS] Nanjing 2",
  "time": "03:40.03",
  "siMin": 4.635661,
  "date": "2026-12-12",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "y星程",
      "steam": "76561199822355417",
      "si": 47,
      "ci": 40,
      "tank": 40,
      "acc": 36.41,
      "hs": 3.59,
      "ffGiven": 3,
      "ffTaken": 1,
      "alive": "3:23.10",
      "deaths": 1,
      "tankDmg": 4856,
      "kills": {
        "hunter": 1,
        "smoker": 1,
        "boomer": 2,
        "charger": 1,
        "jockey": 2,
        "spitter": 1,
        "si": 8,
        "common": 80,
        "tank": 2,
        "total": 90
      }
    },
    {
      "name": "符炫",
      "steam": "76561199757657404",
      "si": 29,
      "ci": 27,
      "tank": 25,
      "acc": 52.2,
      "hs": 5.66,
      "ffGiven": 1,
      "ffTaken": 4,
      "alive": "03:40.03",
      "deaths": 0,
      "tankDmg": 3041,
      "kills": {
        "hunter": 2,
        "smoker": 0,
        "boomer": 0,
        "charger": 1,
        "jockey": 1,
        "spitter": 1,
        "si": 5,
        "common": 54,
        "tank": 1,
        "total": 60
      }
    },
    {
      "name": "ZeYan:D",
      "steam": "76561199556829954",
      "si": 0,
      "ci": 10,
      "tank": 10,
      "acc": 38.56,
      "hs": 2.61,
      "ffGiven": 0,
      "ffTaken": 0,
      "alive": "2:22.27",
      "deaths": 1,
      "tankDmg": 1168,
      "kills": {
        "hunter": 0,
        "smoker": 0,
        "boomer": 0,
        "charger": 0,
        "jockey": 0,
        "spitter": 0,
        "si": 0,
        "common": 21,
        "tank": 0,
        "total": 21
      }
    },
    {
      "name": "没睡醒",
      "steam": "76561199657798865",
      "si": 24,
      "ci": 23,
      "tank": 24,
      "acc": 28.51,
      "hs": 1.81,
      "ffGiven": 5,
      "ffTaken": 4,
      "alive": "03:40.03",
      "deaths": 0,
      "tankDmg": 2935,
      "kills": {
        "hunter": 0,
        "smoker": 0,
        "boomer": 1,
        "charger": 2,
        "jockey": 1,
        "spitter": 0,
        "si": 4,
        "common": 46,
        "tank": 0,
        "total": 50
      }
    }
  ],
  "stats": {
    "si": [
      47,
      29,
      0,
      24
    ],
    "ci": [
      40,
      27,
      10,
      23
    ],
    "tank": [
      40,
      25,
      10,
      24
    ],
    "acc": [
      36.41,
      52.2,
      38.56,
      28.51
    ],
    "hs": [
      3.59,
      5.66,
      2.61,
      1.81
    ],
    "ffGiven": [
      3,
      1,
      0,
      5
    ],
    "ffTaken": [
      1,
      4,
      0,
      4
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 2,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 1,
        "p": 0,
        "b": 1
      },
      {
        "m": 1,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 2,
        "b": 1
      }
    ],
    "teamKills": {
      "boomers": 3,
      "smokers": 1,
      "hunters": 3,
      "jockeys": 4,
      "chargers": 4,
      "spitters": 2,
      "totalSI": 17,
      "siMin": 4.635661,
      "tanks": 2,
      "tankMin": 0.545371,
      "commons": 201,
      "ciMin": 54.809879
    },
    "timeAlive": {
      "full": "03:40.03",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 2,
      "teamSwitches": 6,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "1:11.73",
          "steam": "U:1:1253119561",
          "name": "与小猫为伴",
          "action": "join"
        },
        {
          "time": "1:26.53",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "join"
        },
        {
          "time": "3:40.03",
          "steam": "U:1:844519371",
          "name": "Eternity",
          "action": "switch"
        },
        {
          "time": "3:40.03",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "switch"
        },
        {
          "time": "3:40.03",
          "steam": "U:1:1253119561",
          "name": "与小猫为伴",
          "action": "switch"
        },
        {
          "time": "3:42.10",
          "steam": "U:1:1253119561",
          "name": "与小猫为伴",
          "action": "switch"
        },
        {
          "time": "3:42.10",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "switch"
        },
        {
          "time": "3:42.10",
          "steam": "U:1:844519371",
          "name": "Eternity",
          "action": "switch"
        }
      ]
    }
  },
  "recorded": "2026-12-12 15:37:47",
  "id": 262
},
{
  "map": "c4m3_sugarmill_b",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "substitution": null,
  "server": "[CSS] Nanjing 2",
  "time": "08:48.70",
  "siMin": 7.944013,
  "date": "2026-12-12",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "y星程",
      "steam": "76561199822355417",
      "si": 30,
      "ci": 16,
      "tank": 29,
      "acc": 31.73,
      "hs": 1.56,
      "ffGiven": 3,
      "ffTaken": 24,
      "alive": "08:48.70",
      "deaths": 0,
      "tankDmg": 8471,
      "kills": {
        "hunter": 4,
        "smoker": 4,
        "boomer": 5,
        "charger": 4,
        "jockey": 2,
        "spitter": 2,
        "si": 21,
        "common": 94,
        "tank": 2,
        "total": 117
      }
    },
    {
      "name": "符炫",
      "steam": "76561199757657404",
      "si": 34,
      "ci": 62,
      "tank": 40,
      "acc": 68.09,
      "hs": 14.44,
      "ffGiven": 68,
      "ffTaken": 0,
      "alive": "08:48.70",
      "deaths": 0,
      "tankDmg": 11848,
      "kills": {
        "hunter": 5,
        "smoker": 5,
        "boomer": 2,
        "charger": 4,
        "jockey": 5,
        "spitter": 3,
        "si": 24,
        "common": 360,
        "tank": 5,
        "total": 389
      }
    },
    {
      "name": "ZeYan:D",
      "steam": "76561199556829954",
      "si": 17,
      "ci": 10,
      "tank": 23,
      "acc": 33.76,
      "hs": 2.57,
      "ffGiven": 1,
      "ffTaken": 8,
      "alive": "6:42.53",
      "deaths": 1,
      "tankDmg": 6790,
      "kills": {
        "hunter": 2,
        "smoker": 2,
        "boomer": 2,
        "charger": 2,
        "jockey": 3,
        "spitter": 1,
        "si": 12,
        "common": 59,
        "tank": 0,
        "total": 71
      }
    },
    {
      "name": "没睡醒",
      "steam": "76561199657798865",
      "si": 19,
      "ci": 11,
      "tank": 8,
      "acc": 26.26,
      "hs": 2.19,
      "ffGiven": 6,
      "ffTaken": 46,
      "alive": "7:30.93",
      "deaths": 1,
      "tankDmg": 2345,
      "kills": {
        "hunter": 3,
        "smoker": 4,
        "boomer": 1,
        "charger": 0,
        "jockey": 3,
        "spitter": 2,
        "si": 13,
        "common": 66,
        "tank": 0,
        "total": 79
      }
    }
  ],
  "stats": {
    "si": [
      30,
      34,
      17,
      19
    ],
    "ci": [
      16,
      62,
      10,
      11
    ],
    "tank": [
      29,
      40,
      23,
      8
    ],
    "acc": [
      31.73,
      68.09,
      33.76,
      26.26
    ],
    "hs": [
      1.56,
      14.44,
      2.57,
      2.19
    ],
    "ffGiven": [
      3,
      68,
      1,
      6
    ],
    "ffTaken": [
      24,
      0,
      8,
      46
    ],
    "med": [
      {
        "kits": 1,
        "pills": 3,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 3,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 3,
        "p": 1,
        "b": 1
      },
      {
        "m": 4,
        "p": 1,
        "b": 0
      },
      {
        "m": 0,
        "p": 1,
        "b": 0
      },
      {
        "m": 0,
        "p": 1,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 10,
      "smokers": 15,
      "hunters": 14,
      "jockeys": 13,
      "chargers": 10,
      "spitters": 8,
      "totalSI": 70,
      "siMin": 7.944013,
      "tanks": 7,
      "tankMin": 0.794401,
      "commons": 579,
      "ciMin": 65.708335
    },
    "timeAlive": {
      "full": "08:48.70",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 6,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "8:48.70",
          "steam": "U:1:844519371",
          "name": "Eternity",
          "action": "switch"
        },
        {
          "time": "8:48.70",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "switch"
        },
        {
          "time": "8:48.70",
          "steam": "U:1:1253119561",
          "name": "与小猫为伴",
          "action": "switch"
        },
        {
          "time": "8:50.73",
          "steam": "U:1:1253119561",
          "name": "与小猫为伴",
          "action": "switch"
        },
        {
          "time": "8:50.73",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "switch"
        },
        {
          "time": "8:50.73",
          "steam": "U:1:844519371",
          "name": "Eternity",
          "action": "switch"
        }
      ]
    }
  },
  "recorded": "2026-12-12 15:43:09",
  "id": 263
},
{
  "map": "c5m1_waterfront",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "substitution": null,
  "server": "[CSS] Nanjing 2",
  "time": "15:57.60",
  "siMin": 6.766916,
  "date": "2026-12-12",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "y星程",
      "steam": "76561199822355417",
      "si": 55,
      "ci": 16,
      "tank": 11,
      "acc": 31.12,
      "hs": 1.96,
      "ffGiven": 0,
      "ffTaken": 24,
      "alive": "15:50.63",
      "deaths": 1,
      "tankDmg": 8179,
      "kills": {
        "hunter": 7,
        "smoker": 14,
        "boomer": 10,
        "charger": 4,
        "jockey": 16,
        "spitter": 8,
        "si": 59,
        "common": 135,
        "tank": 3,
        "total": 197
      }
    },
    {
      "name": "符炫",
      "steam": "76561199757657404",
      "si": 25,
      "ci": 40,
      "tank": 46,
      "acc": 43.55,
      "hs": 4.34,
      "ffGiven": 12,
      "ffTaken": 4,
      "alive": "15:44.97",
      "deaths": 1,
      "tankDmg": 34997,
      "kills": {
        "hunter": 7,
        "smoker": 5,
        "boomer": 4,
        "charger": 7,
        "jockey": 1,
        "spitter": 3,
        "si": 27,
        "common": 331,
        "tank": 4,
        "total": 362
      }
    },
    {
      "name": "ZeYan:D",
      "steam": "76561199556829954",
      "si": 9,
      "ci": 17,
      "tank": 21,
      "acc": 27.52,
      "hs": 1.26,
      "ffGiven": 21,
      "ffTaken": 0,
      "alive": "15:57.60",
      "deaths": 0,
      "tankDmg": 16083,
      "kills": {
        "hunter": 2,
        "smoker": 2,
        "boomer": 0,
        "charger": 3,
        "jockey": 3,
        "spitter": 0,
        "si": 10,
        "common": 143,
        "tank": 4,
        "total": 157
      }
    },
    {
      "name": "没睡醒",
      "steam": "76561199657798865",
      "si": 11,
      "ci": 26,
      "tank": 22,
      "acc": 29.16,
      "hs": 1.96,
      "ffGiven": 4,
      "ffTaken": 9,
      "alive": "15:57.60",
      "deaths": 0,
      "tankDmg": 16502,
      "kills": {
        "hunter": 3,
        "smoker": 2,
        "boomer": 2,
        "charger": 1,
        "jockey": 2,
        "spitter": 2,
        "si": 12,
        "common": 219,
        "tank": 7,
        "total": 238
      }
    }
  ],
  "stats": {
    "si": [
      55,
      25,
      9,
      11
    ],
    "ci": [
      16,
      40,
      17,
      26
    ],
    "tank": [
      11,
      46,
      21,
      22
    ],
    "acc": [
      31.12,
      43.55,
      27.52,
      29.16
    ],
    "hs": [
      1.96,
      4.34,
      1.26,
      1.96
    ],
    "ffGiven": [
      0,
      12,
      21,
      4
    ],
    "ffTaken": [
      24,
      4,
      0,
      9
    ],
    "med": [
      {
        "kits": 2,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 2,
        "p": 0,
        "b": 0
      },
      {
        "m": 1,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 1
      },
      {
        "m": 0,
        "p": 1,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 16,
      "smokers": 23,
      "hunters": 19,
      "jockeys": 22,
      "chargers": 15,
      "spitters": 13,
      "totalSI": 108,
      "siMin": 6.766916,
      "tanks": 18,
      "tankMin": 1.127819,
      "commons": 828,
      "ciMin": 51.879692
    },
    "timeAlive": {
      "full": "15:57.60",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 1,
      "reconnects": 0,
      "joins": 1,
      "teamSwitches": 6,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "0:02.67",
          "steam": "U:1:1747269814",
          "name": "求生小小生",
          "action": "join"
        },
        {
          "time": "1:03.67",
          "steam": "U:1:1747269814",
          "name": "求生小小生",
          "action": "leave"
        },
        {
          "time": "15:57.60",
          "steam": "U:1:844519371",
          "name": "Eternity",
          "action": "switch"
        },
        {
          "time": "15:57.60",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "switch"
        },
        {
          "time": "15:57.60",
          "steam": "U:1:1253119561",
          "name": "与小猫为伴",
          "action": "switch"
        },
        {
          "time": "15:59.70",
          "steam": "U:1:1253119561",
          "name": "与小猫为伴",
          "action": "switch"
        },
        {
          "time": "15:59.70",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "switch"
        },
        {
          "time": "15:59.70",
          "steam": "U:1:844519371",
          "name": "Eternity",
          "action": "switch"
        }
      ]
    }
  },
  "recorded": "2026-12-12 15:56:22",
  "id": 264
},
{
  "map": "c5m2_park",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "substitution": null,
  "server": "[CSS] Nanjing 2",
  "time": "08:25.46",
  "siMin": 9.496174,
  "date": "2026-12-12",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "y星程",
      "steam": "76561199822355417",
      "si": 26,
      "ci": 25,
      "tank": 46,
      "acc": 39.64,
      "hs": 2.67,
      "ffGiven": 6,
      "ffTaken": 12,
      "alive": "08:25.46",
      "deaths": 0,
      "tankDmg": 12760,
      "kills": {
        "hunter": 3,
        "smoker": 6,
        "boomer": 2,
        "charger": 4,
        "jockey": 2,
        "spitter": 4,
        "si": 21,
        "common": 118,
        "tank": 4,
        "total": 143
      }
    },
    {
      "name": "符炫",
      "steam": "76561199757657404",
      "si": 42,
      "ci": 41,
      "tank": 31,
      "acc": 53.42,
      "hs": 5.28,
      "ffGiven": 0,
      "ffTaken": 3,
      "alive": "08:25.46",
      "deaths": 0,
      "tankDmg": 8810,
      "kills": {
        "hunter": 6,
        "smoker": 8,
        "boomer": 2,
        "charger": 4,
        "jockey": 10,
        "spitter": 4,
        "si": 34,
        "common": 190,
        "tank": 2,
        "total": 226
      }
    },
    {
      "name": "ZeYan:D",
      "steam": "76561199556829954",
      "si": 21,
      "ci": 12,
      "tank": 17,
      "acc": 32.4,
      "hs": 2.6,
      "ffGiven": 18,
      "ffTaken": 9,
      "alive": "08:25.46",
      "deaths": 0,
      "tankDmg": 4810,
      "kills": {
        "hunter": 2,
        "smoker": 4,
        "boomer": 3,
        "charger": 4,
        "jockey": 2,
        "spitter": 2,
        "si": 17,
        "common": 56,
        "tank": 1,
        "total": 74
      }
    },
    {
      "name": "没睡醒",
      "steam": "76561199657798865",
      "si": 10,
      "ci": 21,
      "tank": 6,
      "acc": 21.59,
      "hs": 1.03,
      "ffGiven": 3,
      "ffTaken": 3,
      "alive": "08:25.46",
      "deaths": 0,
      "tankDmg": 1620,
      "kills": {
        "hunter": 1,
        "smoker": 0,
        "boomer": 2,
        "charger": 3,
        "jockey": 1,
        "spitter": 1,
        "si": 8,
        "common": 99,
        "tank": 0,
        "total": 107
      }
    }
  ],
  "stats": {
    "si": [
      26,
      42,
      21,
      10
    ],
    "ci": [
      25,
      41,
      12,
      21
    ],
    "tank": [
      46,
      31,
      17,
      6
    ],
    "acc": [
      39.64,
      53.42,
      32.4,
      21.59
    ],
    "hs": [
      2.67,
      5.28,
      2.6,
      1.03
    ],
    "ffGiven": [
      6,
      0,
      18,
      3
    ],
    "ffTaken": [
      12,
      3,
      9,
      3
    ],
    "med": [
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 2,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 1,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 1
      },
      {
        "m": 0,
        "p": 1,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 9,
      "smokers": 18,
      "hunters": 12,
      "jockeys": 15,
      "chargers": 15,
      "spitters": 11,
      "totalSI": 80,
      "siMin": 9.496174,
      "tanks": 7,
      "tankMin": 0.830915,
      "commons": 463,
      "ciMin": 54.95911
    },
    "timeAlive": {
      "full": "08:25.46",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 6,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "8:25.47",
          "steam": "U:1:844519371",
          "name": "Eternity",
          "action": "switch"
        },
        {
          "time": "8:25.47",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "switch"
        },
        {
          "time": "8:25.47",
          "steam": "U:1:1253119561",
          "name": "与小猫为伴",
          "action": "switch"
        },
        {
          "time": "8:27.53",
          "steam": "U:1:1253119561",
          "name": "与小猫为伴",
          "action": "switch"
        },
        {
          "time": "8:27.53",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "switch"
        },
        {
          "time": "8:27.53",
          "steam": "U:1:844519371",
          "name": "Eternity",
          "action": "switch"
        }
      ]
    }
  },
  "recorded": "2026-12-12 16:15:26",
  "id": 265
},
{
  "map": "c5m3_cemetery",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "substitution": null,
  "server": "[CSS] Nanjing 2",
  "time": "12:19.36",
  "siMin": 8.277354,
  "date": "2026-12-12",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "y星程",
      "steam": "76561199822355417",
      "si": 22,
      "ci": 19,
      "tank": 21,
      "acc": 37.25,
      "hs": 1.87,
      "ffGiven": 6,
      "ffTaken": 21,
      "alive": "9:54.17",
      "deaths": 1,
      "tankDmg": 10317,
      "kills": {
        "hunter": 5,
        "smoker": 5,
        "boomer": 6,
        "charger": 2,
        "jockey": 2,
        "spitter": 2,
        "si": 22,
        "common": 124,
        "tank": 2,
        "total": 148
      }
    },
    {
      "name": "符炫",
      "steam": "76561199757657404",
      "si": 42,
      "ci": 31,
      "tank": 38,
      "acc": 53.37,
      "hs": 3.79,
      "ffGiven": 6,
      "ffTaken": 6,
      "alive": "12:19.36",
      "deaths": 0,
      "tankDmg": 18920,
      "kills": {
        "hunter": 12,
        "smoker": 6,
        "boomer": 6,
        "charger": 8,
        "jockey": 5,
        "spitter": 6,
        "si": 43,
        "common": 204,
        "tank": 5,
        "total": 252
      }
    },
    {
      "name": "ZeYan:D",
      "steam": "76561199556829954",
      "si": 20,
      "ci": 22,
      "tank": 24,
      "acc": 34.22,
      "hs": 1.82,
      "ffGiven": 21,
      "ffTaken": 19,
      "alive": "12:19.36",
      "deaths": 0,
      "tankDmg": 11796,
      "kills": {
        "hunter": 5,
        "smoker": 5,
        "boomer": 1,
        "charger": 1,
        "jockey": 6,
        "spitter": 2,
        "si": 20,
        "common": 144,
        "tank": 3,
        "total": 167
      }
    },
    {
      "name": "没睡醒",
      "steam": "76561199657798865",
      "si": 17,
      "ci": 29,
      "tank": 17,
      "acc": 29.55,
      "hs": 1.38,
      "ffGiven": 25,
      "ffTaken": 12,
      "alive": "12:19.36",
      "deaths": 0,
      "tankDmg": 8450,
      "kills": {
        "hunter": 0,
        "smoker": 3,
        "boomer": 1,
        "charger": 4,
        "jockey": 4,
        "spitter": 5,
        "si": 17,
        "common": 193,
        "tank": 1,
        "total": 211
      }
    }
  ],
  "stats": {
    "si": [
      22,
      42,
      20,
      17
    ],
    "ci": [
      19,
      31,
      22,
      29
    ],
    "tank": [
      21,
      38,
      24,
      17
    ],
    "acc": [
      37.25,
      53.37,
      34.22,
      29.55
    ],
    "hs": [
      1.87,
      3.79,
      1.82,
      1.38
    ],
    "ffGiven": [
      6,
      6,
      21,
      25
    ],
    "ffTaken": [
      21,
      6,
      19,
      12
    ],
    "med": [
      {
        "kits": 2,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 0,
        "p": 1,
        "b": 0
      },
      {
        "m": 2,
        "p": 1,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 1,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 14,
      "smokers": 19,
      "hunters": 22,
      "jockeys": 17,
      "chargers": 15,
      "spitters": 15,
      "totalSI": 102,
      "siMin": 8.277354,
      "tanks": 11,
      "tankMin": 0.892655,
      "commons": 665,
      "ciMin": 53.965099
    },
    "timeAlive": {
      "full": "12:19.36",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 0,
      "reconnects": 0,
      "joins": 0,
      "teamSwitches": 6,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "12:19.37",
          "steam": "U:1:844519371",
          "name": "Eternity",
          "action": "switch"
        },
        {
          "time": "12:19.37",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "switch"
        },
        {
          "time": "12:19.37",
          "steam": "U:1:1253119561",
          "name": "与小猫为伴",
          "action": "switch"
        },
        {
          "time": "12:21.40",
          "steam": "U:1:1253119561",
          "name": "与小猫为伴",
          "action": "switch"
        },
        {
          "time": "12:21.40",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "switch"
        },
        {
          "time": "12:21.40",
          "steam": "U:1:844519371",
          "name": "Eternity",
          "action": "switch"
        }
      ]
    }
  },
  "recorded": "2026-12-12 16:27:03",
  "id": 266
},
{
  "map": "c5m5_bridge",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "substitution": null,
  "server": "[CSS] Nanjing 2",
  "time": "10:45.13",
  "siMin": 7.812337,
  "date": "2026-12-12",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "y星程",
      "steam": "76561199822355417",
      "si": 11,
      "ci": 18,
      "tank": 14,
      "acc": 22.51,
      "hs": 0.92,
      "ffGiven": 1,
      "ffTaken": 4,
      "alive": "10:17.40",
      "deaths": 1,
      "tankDmg": 5008,
      "kills": {
        "hunter": 1,
        "smoker": 2,
        "boomer": 1,
        "charger": 2,
        "jockey": 1,
        "spitter": 2,
        "si": 9,
        "common": 107,
        "tank": 1,
        "total": 117
      }
    },
    {
      "name": "符炫",
      "steam": "76561199757657404",
      "si": 40,
      "ci": 29,
      "tank": 35,
      "acc": 38.77,
      "hs": 2.09,
      "ffGiven": 5,
      "ffTaken": 11,
      "alive": "9:57.90",
      "deaths": 1,
      "tankDmg": 12550,
      "kills": {
        "hunter": 4,
        "smoker": 11,
        "boomer": 4,
        "charger": 6,
        "jockey": 5,
        "spitter": 4,
        "si": 34,
        "common": 169,
        "tank": 3,
        "total": 206
      }
    },
    {
      "name": "ZeYan:D",
      "steam": "76561199556829954",
      "si": 24,
      "ci": 22,
      "tank": 24,
      "acc": 19.43,
      "hs": 0.91,
      "ffGiven": 13,
      "ffTaken": 10,
      "alive": "10:45.13",
      "deaths": 0,
      "tankDmg": 8786,
      "kills": {
        "hunter": 7,
        "smoker": 3,
        "boomer": 2,
        "charger": 1,
        "jockey": 6,
        "spitter": 1,
        "si": 20,
        "common": 131,
        "tank": 1,
        "total": 152
      }
    },
    {
      "name": "没睡醒",
      "steam": "76561199657798865",
      "si": 25,
      "ci": 31,
      "tank": 27,
      "acc": 26.97,
      "hs": 1.97,
      "ffGiven": 10,
      "ffTaken": 4,
      "alive": "10:45.13",
      "deaths": 0,
      "tankDmg": 9836,
      "kills": {
        "hunter": 4,
        "smoker": 1,
        "boomer": 4,
        "charger": 5,
        "jockey": 2,
        "spitter": 5,
        "si": 21,
        "common": 184,
        "tank": 4,
        "total": 209
      }
    }
  ],
  "stats": {
    "si": [
      11,
      40,
      24,
      25
    ],
    "ci": [
      18,
      29,
      22,
      31
    ],
    "tank": [
      14,
      35,
      24,
      27
    ],
    "acc": [
      22.51,
      38.77,
      19.43,
      26.97
    ],
    "hs": [
      0.92,
      2.09,
      0.91,
      1.97
    ],
    "ffGiven": [
      1,
      5,
      13,
      10
    ],
    "ffTaken": [
      4,
      11,
      10,
      4
    ],
    "med": [
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 0,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 1,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 1,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 11,
      "smokers": 17,
      "hunters": 16,
      "jockeys": 14,
      "chargers": 14,
      "spitters": 12,
      "totalSI": 84,
      "siMin": 7.812337,
      "tanks": 9,
      "tankMin": 0.837036,
      "commons": 591,
      "ciMin": 54.965377
    },
    "timeAlive": {
      "full": "10:45.13",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 1,
      "reconnects": 0,
      "joins": 2,
      "teamSwitches": 10,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "3:28.47",
          "steam": "U:1:1009724209",
          "name": "逆行",
          "action": "join"
        },
        {
          "time": "5:24.70",
          "steam": "U:1:1009724209",
          "name": "逆行",
          "action": "leave"
        },
        {
          "time": "8:03.20",
          "steam": "U:1:1924550185",
          "name": "ele walker",
          "action": "join"
        },
        {
          "time": "10:45.13",
          "steam": "U:1:844519371",
          "name": "Eternity",
          "action": "switch"
        },
        {
          "time": "10:45.13",
          "steam": "U:1:1924550185",
          "name": "ele walker",
          "action": "switch"
        },
        {
          "time": "10:45.13",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "switch"
        },
        {
          "time": "10:45.13",
          "steam": "U:1:1253119561",
          "name": "与小猫为伴",
          "action": "switch"
        },
        {
          "time": "10:45.13",
          "steam": "U:1:1842269606",
          "name": "小龙虾",
          "action": "switch"
        },
        {
          "time": "10:47.20",
          "steam": "U:1:1842269606",
          "name": "小龙虾",
          "action": "switch"
        },
        {
          "time": "10:47.20",
          "steam": "U:1:1253119561",
          "name": "与小猫为伴",
          "action": "switch"
        },
        {
          "time": "10:47.20",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "switch"
        },
        {
          "time": "10:47.20",
          "steam": "U:1:1924550185",
          "name": "ele walker",
          "action": "switch"
        },
        {
          "time": "10:47.20",
          "steam": "U:1:844519371",
          "name": "Eternity",
          "action": "switch"
        }
      ]
    }
  },
  "recorded": "2026-12-12 17:01:31",
  "id": 267
},
{
  "map": "c7m3_port",
  "category": "full-team",
  "bots": [],
  "botsAlive": [],
  "substitution": null,
  "server": "[CSS] Nanjing 2",
  "time": "11:36.66",
  "siMin": 7.234449,
  "date": "2026-12-12",
  "region": "Asia & Oceania",
  "verified": true,
  "players": [
    {
      "name": "y星程",
      "steam": "76561199822355417",
      "si": 32,
      "ci": 16,
      "tank": 21,
      "acc": 34.47,
      "hs": 2.66,
      "ffGiven": 4,
      "ffTaken": 24,
      "alive": "10:26.60",
      "deaths": 1,
      "tankDmg": 8328,
      "kills": {
        "hunter": 5,
        "smoker": 4,
        "boomer": 5,
        "charger": 2,
        "jockey": 5,
        "spitter": 6,
        "si": 27,
        "common": 109,
        "tank": 2,
        "total": 138
      }
    },
    {
      "name": "符炫",
      "steam": "76561199757657404",
      "si": 36,
      "ci": 45,
      "tank": 52,
      "acc": 44.55,
      "hs": 3.56,
      "ffGiven": 12,
      "ffTaken": 9,
      "alive": "11:31.60",
      "deaths": 1,
      "tankDmg": 20998,
      "kills": {
        "hunter": 6,
        "smoker": 6,
        "boomer": 7,
        "charger": 3,
        "jockey": 3,
        "spitter": 5,
        "si": 30,
        "common": 309,
        "tank": 3,
        "total": 342
      }
    },
    {
      "name": "ZeYan:D",
      "steam": "76561199556829954",
      "si": 19,
      "ci": 17,
      "tank": 15,
      "acc": 18.57,
      "hs": 1.43,
      "ffGiven": 38,
      "ffTaken": 12,
      "alive": "11:19.90",
      "deaths": 1,
      "tankDmg": 5898,
      "kills": {
        "hunter": 3,
        "smoker": 3,
        "boomer": 0,
        "charger": 3,
        "jockey": 3,
        "spitter": 4,
        "si": 16,
        "common": 120,
        "tank": 3,
        "total": 139
      }
    },
    {
      "name": "没睡醒",
      "steam": "76561199657798865",
      "si": 13,
      "ci": 22,
      "tank": 12,
      "acc": 29.94,
      "hs": 2.37,
      "ffGiven": 9,
      "ffTaken": 18,
      "alive": "11:36.66",
      "deaths": 0,
      "tankDmg": 4863,
      "kills": {
        "hunter": 2,
        "smoker": 2,
        "boomer": 2,
        "charger": 3,
        "jockey": 1,
        "spitter": 1,
        "si": 11,
        "common": 152,
        "tank": 2,
        "total": 165
      }
    }
  ],
  "stats": {
    "si": [
      32,
      36,
      19,
      13
    ],
    "ci": [
      16,
      45,
      17,
      22
    ],
    "tank": [
      21,
      52,
      15,
      12
    ],
    "acc": [
      34.47,
      44.55,
      18.57,
      29.94
    ],
    "hs": [
      2.66,
      3.56,
      1.43,
      2.37
    ],
    "ffGiven": [
      4,
      12,
      38,
      9
    ],
    "ffTaken": [
      24,
      9,
      12,
      18
    ],
    "med": [
      {
        "kits": 1,
        "pills": 2,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 2,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 0,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      },
      {
        "kits": 1,
        "pills": 1,
        "defibs": 0,
        "defibUsed": 0,
        "adr": 0
      }
    ],
    "throwables": [
      {
        "m": 1,
        "p": 0,
        "b": 0
      },
      {
        "m": 3,
        "p": 0,
        "b": 4
      },
      {
        "m": 0,
        "p": 0,
        "b": 0
      },
      {
        "m": 0,
        "p": 1,
        "b": 0
      }
    ],
    "teamKills": {
      "boomers": 14,
      "smokers": 15,
      "hunters": 16,
      "jockeys": 12,
      "chargers": 11,
      "spitters": 16,
      "totalSI": 84,
      "siMin": 7.234449,
      "tanks": 10,
      "tankMin": 0.861243,
      "commons": 690,
      "ciMin": 59.425834
    },
    "timeAlive": {
      "full": "11:36.66",
      "trio": "-",
      "duo": "-",
      "solo": "-"
    },
    "miscEvents": [],
    "clips": [],
    "connections": {
      "disconnects": 2,
      "reconnects": 0,
      "joins": 1,
      "teamSwitches": 8,
      "subs": null,
      "charSwitches": null,
      "timeline": [
        {
          "time": "2:24.20",
          "steam": "U:1:1924550185",
          "name": "ele walker",
          "action": "leave"
        },
        {
          "time": "3:26.90",
          "steam": "U:1:382068217",
          "name": "Hollis",
          "action": "join"
        },
        {
          "time": "4:03.63",
          "steam": "U:1:844519371",
          "name": "Eternity",
          "action": "leave"
        },
        {
          "time": "11:36.67",
          "steam": "U:1:382068217",
          "name": "Hollis",
          "action": "switch"
        },
        {
          "time": "11:36.67",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "switch"
        },
        {
          "time": "11:36.67",
          "steam": "U:1:1253119561",
          "name": "与小猫为伴",
          "action": "switch"
        },
        {
          "time": "11:36.67",
          "steam": "U:1:1842269606",
          "name": "小龙虾",
          "action": "switch"
        },
        {
          "time": "11:38.70",
          "steam": "U:1:1842269606",
          "name": "小龙虾",
          "action": "switch"
        },
        {
          "time": "11:38.70",
          "steam": "U:1:1253119561",
          "name": "与小猫为伴",
          "action": "switch"
        },
        {
          "time": "11:38.70",
          "steam": "U:1:1512642947",
          "name": "无云",
          "action": "switch"
        },
        {
          "time": "11:38.70",
          "steam": "U:1:382068217",
          "name": "Hollis",
          "action": "switch"
        }
      ]
    }
  },
  "recorded": "2026-12-12 17:16:59",
  "id": 268
}
];

// 排行榜区域
const REGIONS = ["North America", "South America", "Europe", "Asia & Oceania"];

// 站点统计
const SITE_STATS = {
  totalPlayers: 4,
  tanksKilled: 73,
  commonsKilled: 2100,
  siKilled: 618
};
