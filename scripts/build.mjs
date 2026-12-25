import { readFileSync, mkdirSync, writeFileSync, copyFileSync } from 'node:fs'
import { readCatalog } from './catalog.mjs'
import { render } from './render.mjs'

const root = new URL('../', import.meta.url)
const out = new URL('_site/', root)
const games = readCatalog(readFileSync(new URL('games.json', root), 'utf8'))
const media = new Set(games.flatMap(game => [game.banner, game.cover, game.shot]))

mkdirSync(new URL('media/', out), { recursive: true })
for (const name of ['style.css', 'app.js', 'mark.svg']) {
  copyFileSync(new URL('site/' + name, root), new URL(name, out))
}
for (const name of media) {
  copyFileSync(new URL('media/' + name, root), new URL('media/' + name, out))
}
writeFileSync(new URL('index.html', out), render(games))
console.log(`${games.length} 款游戏，${media.size} 张图片。打开 _site/index.html 预览。`)
