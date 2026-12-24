import { writeFileSync } from 'node:fs'
import * as zh from './profile.mjs'
import * as en from './profile.en.mjs'

const base = 'https://' + zh.profile.domain + '/'
const github = 'https://github.com/' + zh.profile.github
const more = '<span aria-hidden="true"> ↗</span>'
const locales = [
  {
    lang: 'zh-CN', label: '中文', data: zh, home: 'index.html', resume: 'resume.html', pdf: 'Bo-Yu.pdf',
    heading: '于博 Bo Yu | AI 智能体研究与工程', cvTitle: '于博 Bo Yu | 个人简历',
    description: '于博的个人主页，收录智能体研究、浙江大学 Blockchain 实验室实习经历和八个研发项目。',
    navigation: '页面导航', skip: '跳到正文', degree: '人工智能硕士', cv: '查看简历', fileLabel: '简历 PDF',
    education: '教育背景', internship: '实习经历', projects: '项目经验', tabs: '切换项目',
    copy: '复制网址', play: '复制到浏览器地址栏，打开《挥金如土》。',
    tools: '简历工具', back: '返回主页', focus: '专注模式', download: '下载 PDF', skills: '核心能力'
  },
  {
    lang: 'en', label: 'English', data: en, home: 'en.html', resume: 'resume-en.html', pdf: 'Bo-Yu-EN.pdf',
    heading: 'Bo Yu | AI agent research and engineering', cvTitle: 'Bo Yu | Résumé',
    description: 'Bo Yu’s research and engineering portfolio. Agent runtimes, interactive environments, evaluation and memory, including a fund tracing agent at Zhejiang University.',
    navigation: 'Sections', skip: 'Skip to content', degree: 'Master of Artificial Intelligence', cv: 'View résumé', fileLabel: 'CV (中文)',
    education: 'Education', internship: 'Research experience', projects: 'Projects', tabs: 'Choose a project',
    copy: 'Copy URL', play: 'Paste this URL into your address bar to play Word Auction.',
    tools: 'Résumé tools', back: 'Home', focus: 'Focus mode', download: 'Download PDF', skills: 'Core skills'
  }
]
const absolute = file => base + (file === 'index.html' ? '' : file)
const documentIcon = `<svg aria-hidden="true" width="14" height="16" viewBox="0 0 16 18" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round">
  <path d="M3 1.5h6.5L14 6v10.5H3zM9 1.5v5h5M5.5 10h6M5.5 13H11"/>
</svg>`

function language(current, style) {
  const other = locales.find(l => l !== current)
  return `<form class="language" action="${other[style]}">
    <button type="submit" lang="${other.lang}">
      <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
        <circle cx="10" cy="10" r="8"/><ellipse cx="10" cy="10" rx="3.5" ry="8"/><path d="M2 10h16"/>
      </svg>${other.label}
    </button>
  </form>`
}

function page(l, style, body) {
  const version = style === 'home' ? 'portrait' : 'tracing'
  const file = l[style]
  const url = absolute(file)
  const title = style === 'home' ? l.heading : l.cvTitle
  const assets = style === 'home' ? ['home', 'game-address', 'demos'] : ['resume']
  const html = `<!doctype html>
<html lang="${l.lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${l.description}">
  <meta name="theme-color" content="${style === 'home' ? '#101012' : '#ffffff'}">
  <link rel="canonical" href="${url}">
  ${locales.map(alt => `<link rel="alternate" hreflang="${alt.lang}" href="${absolute(alt[style])}">`).join('\n  ')}
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${l.description}">
  <meta property="og:type" content="profile">
  <meta property="og:url" content="${url}">
  <link rel="icon" type="image/svg+xml" href="icon.svg">
  <link rel="stylesheet" href="language.css?v=${version}">
  ${assets.map(name => `<link rel="stylesheet" href="${name}.css?v=${version}">
  <script src="${name}.js?v=${version}" defer></script>`).join('\n  ')}
</head>
<body>
${body}
</body>
</html>
`
  writeFileSync(new URL('../docs/' + file, import.meta.url), html.replace(/[ \t]+$/gm, ''))
}

function list(rows, className = 'points') {
  return `<ul class="${className}">${rows.map(([term, rest]) =>
    `<li><strong>${term}</strong> ${rest}</li>`).join('\n')}</ul>`
}

function chips(labels) {
  return `<ul class="chips">${labels.map(text => `<li>${text}</li>`).join('')}</ul>`
}

function entry(title, subtitle, dates, text = '') {
  return `<article class="entry panel">
    <header><div><h3>${title}</h3><p>${subtitle}</p></div><span class="dates">${dates}</span></header>
    ${text}
  </article>`
}

function section(id, title, contents) {
  return `<section id="${id}" aria-labelledby="title-${id}">
    <div class="label" lang="en">${id}</div><h2 id="title-${id}">${title}</h2>
    ${contents}
  </section>`
}

function projectTitle(p) {
  return p.title ? p.name + ' — ' + p.title : p.name
}

function paragraphs(text) {
  return text.split('\n\n').map(part => `<p>${part}</p>`).join('\n      ')
}

function projectBody(p, l) {
  if (!p.ward) return `${paragraphs(p.homeSummary ?? p.summary)}
      ${list(p.details)}`
  const { ward } = p
  return `<div class="auction-tabs" aria-label="${ward.sections}">
        <a href="#word-auction" id="tab-auction-game">${ward.game}</a>
        <a href="#ward" id="tab-ward">${ward.tab}</a>
      </div>
      <div id="auction-game">
        <p>${p.summary}</p>
        <div class="game-address"><code>${p.playUrl}</code><button hidden type="button">${l.copy}</button><small role="status">${l.play}</small></div>
        ${list(p.details.filter(([term]) => !term.startsWith('WARD ')))}
      </div>
      <div id="ward">
        <p>${ward.summary}</p>
        ${list(ward.details)}
      </div>`
}

function home(l) {
  const { profile: person, education, internship, projects } = l.data
  // Both locales use the English welcome.md panel.
  const { greetings, intro, tags } = en.profile
  const greeting = greetings[0].map(([style, value]) => `<span class="${style}">${value}</span>`).join('')
  const projectMarkup = `
  <div class="tabs" aria-label="${l.tabs}">
    ${projects.map(p => `<a href="#${p.id}" id="tab-${p.id}"${p.tab ? ` aria-label="${p.name}"` : ''}>${p.tab || p.name}</a>`).join('\n')}
  </div>
  ${projects.map(p => `<article class="project panel" id="${p.id}">
    <header lang="en">~/projects/${p.id === 'xblockflow' ? 'on-chain-tracing' : p.id}</header>
    <div class="project-content">
      <div class="row">
        <h3><a href="${l.resume}#${p.id}">${projectTitle(p)}</a></h3>
        ${chips(p.stack)}
      </div>
      ${projectBody(p, l)}
    </div>
  </article>`).join('\n')}`

  page(l, 'home', `  <a class="skip" href="#main">${l.skip}</a>
  <aside>
    <div class="identity">
      <div class="avatar" aria-hidden="true"></div>
      <h1>${person.name}</h1>
      <a class="cv-pdf" href="files/CV/Bo_Yu_CV.pdf" type="application/pdf" target="_blank" rel="noopener">${l.fileLabel}${more}</a>
      ${language(l, 'home')}
      <p lang="en">${person.headline}</p>
    </div>
    <dl>
      <div><dt>name</dt><dd lang="en">${person.english}</dd></div>
      <div><dt>degree</dt><dd>${l.degree}</dd></div>
      <div><dt>school</dt><dd>${education[0][0]}</dd></div>
      <div><dt>github</dt><dd><a href="${github}">${person.github}${more}</a></dd></div>
    </dl>
    <nav aria-label="${l.navigation}" lang="en">
      <a href="#education">education</a>
      <a href="#internship">internship</a>
      <a href="#projects">projects</a>
    </nav>
    <a href="${l.resume}" class="resume-link">${documentIcon}${l.cv}</a>
  </aside>
  <main id="main">
    <div class="intro panel" lang="en">
      <div class="command"><span>~</span> $ cat welcome.md</div>
      <div class="greeting" aria-hidden="true">${greeting}</div>
      <script type="application/json" id="lines">${JSON.stringify(greetings)}</script>
      <ul class="about">${intro.map(([what, text]) => `<li>${what} — ${text}</li>`).join('\n')}</ul>
      ${chips(tags)}
    </div>
    ${section('education', l.education, education.map(row => entry(...row)).join('\n'))}
    ${section('internship', l.internship, entry(internship.lab, internship.position, internship.dates, list(internship.details)))}
    ${section('projects', l.projects, projectMarkup)}
    <footer><span>${person.year} ${person.name} · ${education[0][0]}</span><div><a class="mobile-resume" href="${l.resume}">${l.cv}</a><a href="${github}">GitHub${more}</a></div></footer>
  </main>`)
}

function resume(l) {
  const { profile: person, education, internship, projects } = l.data
  const homeUrl = absolute(l.home)
  const siteLink = `<a href="${homeUrl}">${person.domain}</a>`
  function printProject(p) {
    return `<article class="work" id="${p.id}">
      <header><h3><a href="${homeUrl}#${p.id}">${projectTitle(p)}</a></h3>${chips(p.stack)}</header>
      ${paragraphs(p.summary)}
      ${list(p.details)}
    </article>`
  }

  page(l, 'resume', `  <nav aria-label="${l.tools}">
    <a href="${l.home}" class="back">← ${l.back}</a>
    <button class="focus-toggle" type="button" hidden>${l.focus}</button>
    ${language(l, 'resume')}
  </nav>
  <main class="sheet">
    <header class="heading">
      <div><h1>${person.name}</h1><p>${person.headline}</p></div>
      <div class="address"><a class="download" href="output/pdf/${l.pdf}" download="${l.pdf}">${l.download}</a>
        <a href="${github}">github.com/${person.github}</a>${siteLink}</div>
    </header>
    <section id="skills">
      <h2>${l.skills}</h2>
      ${list(person.skills, 'skills')}
    </section>
    <section id="education">
      <h2>${l.education}</h2>
      ${education.map(([school, detail, dates]) =>
        `<div class="school"><h3>${school}<span>${detail}</span></h3><small>${dates}</small></div>`).join('\n')}
    </section>
    <section id="internship">
      <h2>${l.internship}</h2>
      <article class="intern">
        <header><h3>${internship.lab}</h3><small>${internship.dates}</small></header>
        <p>${internship.position}</p>
        ${list(internship.details)}
      </article>
    </section>
    <section class="portfolio">
      <h2>${l.projects}</h2>
      ${projects.map(printProject).join('\n')}
    </section>
  </main>`)
}

for (const locale of locales) {
  home(locale)
  resume(locale)
}
