import imgZhang from '@/assets/1.jpg'
import imgLi from '@/assets/2.jpg'
import imgWang from '@/assets/3.jpg'

export const merchants = [
  {
    id: 1,
    name: '张大爷',
    tag: '散养土鸡蛋',
    desc: '散养土鸡蛋，口感更香',
    price: '¥19.9 / 10枚',
    unitPrice: 19.9,
    unitLabel: '10枚装',
    baseRating: 4.8,
    baseRatingCount: 268,
    address: '湖北省孝感市 · 张湾村 12 号',
    farmStatus: '散养 + 林地放养，日常清洁消毒；饮水使用深井水净化。',
    intro:
      '张大爷家鸡场以散养为主，鸡群活动空间大、采食更自然。每批鸡蛋按日分拣，支持溯源与批次记录。',
    images: [imgZhang],
  },
  {
    id: 2,
    name: '李阿姨',
    tag: '农家新鲜蛋',
    desc: '农家新鲜蛋，每天现收',
    price: '¥18.8 / 10枚',
    unitPrice: 18.8,
    unitLabel: '10枚装',
    baseRating: 4.6,
    baseRatingCount: 193,
    address: '湖南省衡阳市 · 新桥镇 8 组',
    farmStatus: '半散养 + 谷物饲喂；鸡舍通风良好，定期更换垫料。',
    intro:
      '李阿姨坚持当天收蛋当天发货，主打新鲜。鸡场管理以通风、控湿、清洁为核心，减少应激，稳定产蛋。',
    images: [imgLi],
  },
  {
    id: 3,
    name: '王叔',
    tag: '生态饲养',
    desc: '生态饲养，品质可追溯',
    price: '¥22.0 / 10枚',
    unitPrice: 22.0,
    unitLabel: '10枚装',
    baseRating: 4.9,
    baseRatingCount: 321,
    address: '江西省赣州市 · 山里农场',
    farmStatus: '生态饲养；饲料配方透明，鸡场分区管理，批次留样抽检。',
    intro:
      '王叔的鸡场采用生态饲养理念，强调饲料配方与环境管理。每批次鸡蛋有留样记录，方便追溯与品控。',
    images: [imgWang],
  },
]

export function getMerchantById(id) {
  const n = Number(id)
  return merchants.find((m) => m.id === n) || null
}

