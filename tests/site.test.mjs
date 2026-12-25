import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { readCatalog } from '../scripts/catalog.mjs'
import { render } from '../scripts/render.mjs'

const games = readCatalog(readFileSync(new URL('../games.json', import.meta.url), 'utf8'))

const encoded = text => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll("'", '&#39;')
  .replaceAll('<', '&lt;').replaceAll('>', '&gt;')

test('无需网络请求或脚本也能看到全部游戏并打开试玩和源码', () => {
  const html = render(games)
  for (const game of games) {
    assert.ok(html.includes(`href="${encoded(game.play)}"`), game.title)
    assert.ok(html.includes(`href="${encoded(game.source)}"`), game.title)
    assert.ok(html.includes(`id="game-${game.id}"`))
    assert.ok(html.includes(`src="media/${game.shot}"`))
    assert.ok(html.includes(encoded(game.note)))
  }
  assert.doesNotMatch(html, /(?:src|href)="\/|<base |{{[a-z]+}}/)
})

test('第四款游戏会自动进入首页、游戏库、类型筛选、制作记录和档案', () => {
  const original = games.slice(0, 3).map((game, i) => ({
    ...game, id: 'demo-' + i, title: '初始游戏' + i, genre: '动作', date: '2026-01-01'
  }))
  const extra = { ...original[0], id: 'fourth', title: '第四款', genre: '卡牌', date: '2028-02-29' }
  const html = render(readCatalog(JSON.stringify([...original, extra])))
  for (const marker of ['data-slide', 'data-card', 'data-journal-entry', 'data-detail']) {
    assert.equal(html.split(' ' + marker + ' ').length - 1, 4, marker)
  }
  assert.ok(html.includes('value="卡牌"'))
  assert.ok(html.includes('id="game-fourth"'))
  assert.ok(html.indexOf('第四款') < html.indexOf(original[0].title))
})

test('标题中的引号和尖括号不会被解释成 HTML，单款无需翻页', () => {
  const html = render([{ ...games[0], title: '连招 "<i>" & 反击' }])
  assert.ok(html.includes('连招 &quot;&lt;i&gt;&quot; &amp; 反击'))
  assert.ok(!html.includes('data-step='))
  assert.doesNotMatch(html, /<i>/)
})
