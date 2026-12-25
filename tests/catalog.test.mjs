import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { readCatalog } from '../scripts/catalog.mjs'

const data = readFileSync(new URL('../games.json', import.meta.url), 'utf8')
const games = JSON.parse(data)
const sample = { ...games.find(g => g.id === 'voxel-raid'), date: '2026-01-01' }
const load = (...rows) => readCatalog(JSON.stringify(rows))

test('每款游戏有单独的试玩、源码、封面和实机画面', () => {
  const entries = readCatalog(data)
  for (const id of ['voxel-raid', 'tideline', 'dusk-bell-garden']) {
    const entry = entries.find(game => game.id === id)
    assert.equal(entry.play, 'https://0xbb.me/' + id + '/')
    assert.equal(entry.source, 'https://github.com/0xBB2B/' + id)
    assert.notEqual(entry.cover, entry.shot)
  }
})

test('按日期倒序，允许新作品沿用封面，单款也能独立发布', () => {
  const fresh = { ...sample, id: 'new-game', date: '2027-01-01', title: '新作' }
  delete fresh.banner
  const entries = load(sample, fresh)
  assert.equal(entries[0].id, 'new-game')
  assert.equal(entries[0].banner, fresh.cover)
  assert.equal(load(fresh).length, 1)
})

test('空清单、缺字段、重复或无法分享的标识会指明错误', () => {
  assert.throws(() => load(), /清单/)
  assert.throws(() => load(sample, sample), /重复/)
  for (const [field, value] of [['title', ' '], ['id', 'bad#id'], ['note', false], ['players', null]]) {
    assert.throws(() => load({ ...sample, [field]: value }), new RegExp(field))
  }
})

test('日期、试玩地址和源码地址必须有效', () => {
  for (const [field, value] of [['date', '2026-02-30'], ['date', '2025-1-1'], ['play', 'javascript:alert(1)'], ['play', 'https:missing-slashes.org'], ['play', 'https:///incomplete.example'], ['play', 'https://name@demo.test/'], ['source', 'http://invalid.test/']]) {
    assert.throws(() => load({ ...sample, [field]: value }), new RegExp(field))
  }
})

test('只接受素材目录中存在的本地图片', () => {
  for (const bad of ['../games.json', '../media/' + sample.shot, 'https://invalid.test/x.png', 'not-in-gallery.png']) {
    assert.throws(() => load({ ...sample, shot: bad }), /shot/)
  }
})
