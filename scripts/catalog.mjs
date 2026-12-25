import { lstatSync } from 'node:fs'

const fields = ['id', 'title', 'english', 'date', 'genre', 'players', 'intro', 'tip', 'note', 'play', 'source', 'cover', 'shot']
const media = new URL('../media/', import.meta.url)

export function readCatalog(text) {
  const games = JSON.parse(text)
  if (!Array.isArray(games) || !games.length) throw new Error('游戏清单至少需要一条记录')
  const ids = new Set()
  for (const [index, game] of games.entries()) {
    const fail = (key, reason) => {
      throw new Error(`games.json 第 ${index + 1} 条的 ${key} ${reason}`)
    }
    for (const key of fields) {
      if (typeof game?.[key] !== 'string' || !game[key].trim()) fail(key, '需要填写文字')
    }
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(game.id)) fail('id', '只能使用小写英文、数字和连接符')
    if (ids.has(game.id)) fail('id', '重复')
    ids.add(game.id)

    const date = new Date(game.date)
    if (!/^\d{4}-\d{2}-\d{2}$/.test(game.date) || isNaN(date) || date.toISOString().slice(0, 10) !== game.date) {
      fail('date', '需要真实日期，格式为 YYYY-MM-DD')
    }
    for (const key of ['play', 'source']) {
      const url = URL.parse(game[key])
      if (!url || !/^https:\/\/[^/]/i.test(game[key]) || url.username || url.password || /[\s\\]/.test(game[key])) {
        fail(key, '需要不含登录信息的 HTTPS 网址')
      }
    }
    game.banner ??= game.cover
    for (const key of ['cover', 'shot', 'banner']) {
      const name = game[key]
      if (typeof name !== 'string' || !/^[a-z0-9][a-z0-9_-]*\.(webp|png|jpe?g|avif)$/.test(name)) {
        fail(key, '需要 media 中的图片文件名')
      }
      const info = lstatSync(new URL(name, media), { throwIfNoEntry: false })
      if (!info?.isFile() || !info.size) fail(key, '找不到可用的图片 ' + name)
    }
  }
  return games.sort((a, b) => b.date.localeCompare(a.date))
}
