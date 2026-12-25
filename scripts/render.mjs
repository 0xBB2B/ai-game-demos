import { readFileSync } from 'node:fs'

const layout = readFileSync(new URL('../site/layout.html', import.meta.url), 'utf8')
const escapes = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }
const escape = s => s.replace(/[&<>"']/g, ch => escapes[ch])
const pad = n => String(n).padStart(2, '0')
const icon = id => `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-${id}"/></svg>`
const external = 'target="_blank" rel="noopener noreferrer"'
const source = g => `<a class="source" ${external} href="${g.source}">${icon('github')}项目源码${icon('upRight')}</a>`
const play = g => `<a class="btn primary" ${external} href="${g.play}" aria-label="立即试玩${g.title}">${icon('play')}立即试玩</a>`
const preview = g => `<a class="btn secondary" href="#game-${g.id}">${icon('photo')}实机预览</a>`
const meta = g => `<span class="meta"><span>${icon('pad')}${g.genre}</span><span>${icon('user')}${g.players}</span></span>`

function slide(g, index) {
  return `<article data-slide aria-label="${g.title}"${index ? ' inert' : ''}>
    <img class="keyart" src="media/${g.banner}" alt="" ${index ? 'loading="lazy"' : 'fetchpriority="high"'}>
    <div class="intro">
      <p class="eyebrow">${icon('star')} 精选游戏</p>
      <h2>${g.title}</h2>
      <p class="english" lang="en">${g.english}</p>
      <p class="description">${g.intro}</p>
      <div class="actions">${play(g)}${preview(g)}</div>
    </div>
  </article>`
}

function controls(games) {
  if (games.length < 2) return ''
  return `<div class="slide-controls interactive">
    <div class="markers">${games.map((g, index) =>
      `<button type="button" data-position="${index}" aria-label="展示${g.title}" aria-pressed="${index === 0}"></button>`
    ).join('')}</div>
    <div class="steppers">
      <button type="button" data-step="-1" aria-label="上一款游戏">${icon('prev')}</button>
      <button type="button" data-step="1" aria-label="下一款游戏">${icon('next')}</button>
    </div>
  </div>`
}

function card(g) {
  return `<article data-card data-genre="${g.genre}" class="card">
    <a class="card-link" href="#game-${g.id}" aria-label="查看${g.title}的游戏档案">
      <div class="cover"><img loading="lazy" src="media/${g.cover}" alt=""></div>
      <div class="card-info">
        <h3>${g.title}</h3>
        ${meta(g)}
        <p>${g.intro}</p>
      </div>
    </a>
    <a ${external} class="quick" href="${g.play}" title="立即试玩${g.title}" aria-label="立即试玩${g.title}">${icon('play')}</a>
  </article>`
}

function journal(g) {
  return `<article data-journal-entry class="entry">
    <time datetime="${g.date}">${g.date.replaceAll('-', '.')}</time>
    <div>
      <h2><a href="#game-${g.id}">${g.title}${icon('upRight')}</a></h2>
      <p>${g.note}</p>
      ${source(g)}
    </div>
    <a href="#game-${g.id}" class="snapshot"><img loading="lazy" alt="${g.title}实机画面" src="media/${g.shot}"></a>
  </article>`
}

function detail(g) {
  return `<article data-detail id="game-${g.id}" class="detail">
    <a class="close" href="#library" aria-label="关闭游戏档案">${icon('close')}</a>
    <a class="capture" href="media/${g.shot}" ${external} aria-label="查看${g.title}实机原图">
      <img loading="lazy" src="media/${g.shot}" alt="${g.title}实机画面">
      <span>${icon('upRight')}</span>
    </a>
    <div class="detail-copy">
      <h2>${g.title}</h2>
      ${meta(g)}
      <h3>第一局怎么玩</h3>
      <p>${g.tip}</p>
      <div class="actions">${play(g)}${source(g)}
        <button class="share interactive" type="button" aria-label="复制${g.title}档案链接" title="复制档案链接">${icon('link')}</button>
      </div>
      <output aria-live="polite"></output>
    </div>
  </article>`
}

export function render(records) {
  const games = records.map(record => Object.fromEntries(
    Object.entries(record).map(([key, value]) => [key, escape(value)])
  ))
  const fragments = {
    poster: games[0].banner,
    count: pad(games.length),
    slides: games.map(slide).join(''),
    controls: controls(games),
    cards: games.map(card).join(''),
    journal: games.map(journal).join(''),
    details: games.map(detail).join(''),
    options: [...new Set(games.map(g => g.genre))].map(key =>
      `<option value="${key}">${key}</option>`).join('')
  }
  return layout.replace(/{{(icon:)?(\w+)}}/g, (_, glyph, id) => glyph ? icon(id) : fragments[id])
}
