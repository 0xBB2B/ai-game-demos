import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { cpSync, mkdtempDisposableSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

test('新游戏放在清单开头时，可以构建，发布目录只包含网页和引用的图片', () => {
  using sandbox = mkdtempDisposableSync(join(tmpdir(), 'arcade-build-'))
  const root = sandbox.path
  const read = path => readFileSync(join(root, path), 'utf8')
  for (const path of ['media', 'scripts', 'site']) {
    cpSync(new URL('../' + path, import.meta.url), join(root, path), { recursive: true })
  }
  const games = JSON.parse(readFileSync(new URL('../games.json', import.meta.url), 'utf8'))
  const sample = games.find(g => g.cover !== g.shot)
  const extra = {
    ...sample, id: 'test-launch', date: '9999-01-01', title: '风 & 海', genre: '航海',
    intro: '出发，扬帆！', note: '抉择 "风" & "海"', banner: sample.shot,
    play: 'https://example.org/play?lang=zh&audio=off', source: 'https://example.org/src'
  }
  games.unshift(extra)
  writeFileSync(join(root, 'games.json'), JSON.stringify(games))
  writeFileSync(join(root, 'media/unlisted.txt'), '未列入清单的文件')
  execFileSync(process.execPath, ['scripts/build.mjs'], { cwd: root })
  const html = read('_site/index.html')
  assert.match(html, /<h2>风 &amp; 海<\/h2>/)
  assert.match(html, /抉择 &quot;风&quot; &amp; &quot;海&quot;/)
  assert.match(html, /href="https:\/\/example.org\/play\?lang=zh&amp;audio=off"/)
  assert.ok(html.includes('id="game-test-launch"'))
  assert.ok(html.includes('value="航海"'))
  assert.deepEqual(readdirSync(join(root, '_site')).sort(), ['app.js', 'index.html', 'mark.svg', 'media', 'style.css'])
  const expected = new Set(games.flatMap(g => [g.cover, g.shot, g.banner ?? g.cover]))
  assert.deepEqual(new Set(readdirSync(join(root, '_site/media'))), expected)
})
