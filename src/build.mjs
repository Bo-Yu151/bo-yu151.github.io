import { writeFileSync } from 'node:fs'
import { profile as person, education, internship, projects } from './profile.mjs'

const base = 'https://' + person.domain + '/'
const github = 'https://github.com/' + person.github
const more = '<span aria-hidden="true"> ↗</span>'
const resume = 'resume.html'
const pdf = 'output/pdf/Bo-Yu.pdf'
const company = education[0][0]
const heading = 'AI 智能体研究与工程'
const introLine = 'I build and evaluate AI\u00a0agents.'
const summary = '于博 Bo Yu 的个人主页，收录智能体研究、浙江大学 Blockchain 实验室实习经历和八个研发项目。'
const documentIcon = `<svg aria-hidden="true" width="14" height="16" viewBox="0 0 16 18" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round">
  <path d="M3 1.5h6.5L14 6v10.5H3zM9 1.5v5h5M5.5 10h6M5.5 13H11"/>
</svg>`

function page(file, title, style, body) {
  const url = base + (file === 'index.html' ? '' : file)
  const html = `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${summary}">
  <meta name="theme-color" content="${style === 'home' ? '#101012' : '#ffffff'}">
  <link rel="canonical" href="${url}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${summary}">
  <meta property="og:type" content="profile">
  <meta property="og:url" content="${url}">
  <link rel="icon" type="image/svg+xml" href="icon.svg">
  <link rel="stylesheet" href="${style}.css">
  <script src="${style}.js" defer></script>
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
  return `<ul class="chips" lang="en">${labels.map(text => `<li>${text}</li>`).join('')}</ul>`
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

const projectMarkup = `
  <div class="tabs" aria-label="切换项目">
    ${projects.map(p => `<a href="#${p.id}" id="tab-${p.id}">${p.name}</a>`).join('\n')}
  </div>
  ${projects.map(p => `<article class="project panel" id="${p.id}">
    <header><i aria-hidden="true"></i><i aria-hidden="true"></i><i aria-hidden="true"></i>
      <span lang="en">~/projects/${p.id}</span>
      <a class="permalink" href="#${p.id}" aria-label="${p.name}的固定链接" title="项目固定链接">
        <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" aria-hidden="true"><path d="M10 13.5a4.75 4.75 0 0 0 7 .7l3-3a5 5 0 0 0-7-7l-1.5 1.5M14 10.5a4.8 4.8 0 0 0-7-.7l-3 3a5 5 0 0 0 7 7l1.5-1.5"/></svg>
      </a>
    </header>
    <div class="project-content">
      <div class="row"><h3>${p.name} — ${p.title}</h3>${chips(p.stack)}</div>
      <p>${p.summary}</p>
      ${list(p.details)}
    </div>
  </article>`).join('\n')}`

page('index.html', `${person.name} ${person.english} | ${heading}`, 'home', `
  <a class="skip" href="#main">跳到正文</a>
  <aside>
    <div class="identity">
      <div class="avatar" aria-hidden="true"></div>
      <h1>${person.name}</h1>
      <p lang="en">${person.headline.replace('｜Evaluation', '<wbr><span>｜</span>Evaluation')}</p>
    </div>
    <dl>
      <div><dt>name</dt><dd lang="en">${person.english}</dd></div>
      <div><dt>degree</dt><dd>人工智能硕士</dd></div>
      <div><dt>school</dt><dd>${company}</dd></div>
      <div><dt>github</dt><dd><a href="${github}">${person.github}${more}</a></dd></div>
    </dl>
    <nav aria-label="页面导航" lang="en">
      <a href="#education">education</a>
      <a href="#internship">internship</a>
      <a href="#projects">projects</a>
    </nav>
    <a href="${resume}" class="resume-link" lang="en">${documentIcon}View Resume</a>
  </aside>
  <main id="main">
    <div class="intro panel" lang="en">
      <div class="command"><span>~</span> $ cat welcome.md</div>
      <div class="greeting">Hi, I'm <b>${person.english}</b>.<br><span>${introLine}</span></div>
      <ul class="about">${person.intro.map(([what, text]) => `<li>${what} — ${text}</li>`).join('\n')}</ul>
      ${chips(person.tags)}
    </div>
    ${section('education', '教育背景', education.map(row => entry(...row)).join('\n'))}
    ${section('internship', '实习经历', entry(internship.lab, internship.position, internship.dates, list(internship.details)))}
    ${section('projects', '项目经验', projectMarkup)}
    <footer><span>${person.year} ${person.name} · ${company}</span><a href="${github}">GitHub${more}</a></footer>
  </main>`)

const [research, ...personal] = projects
const siteLink = `<a href="${base}">${person.domain}</a>`
const projectLink = p => `<a href="${base}#${p.id}">${p.name}</a>`

function printProject(p) {
  return `<article class="work">
    <header><h3>${projectLink(p)}<span> / ${p.title}</span></h3><small>${p.stack.join(' · ')}</small></header>
    ${list(p.details)}
  </article>`
}

page(resume, `${person.name} ${person.english} | 个人简历`, 'resume', `
  <nav aria-label="简历工具">
    <a href="./index.html">← 返回主页</a>
    <button type="button" hidden>专注模式</button>
    <a class="download" href="${pdf}" download="Bo-Yu.pdf">下载 PDF</a>
  </nav>
  <main>
    <div class="sheet">
      <header class="heading">
        <div><h1>${person.name} <span>${person.english}</span></h1><p>${person.headline}</p></div>
        <div class="address"><a href="${github}">github.com/${person.github}</a>${siteLink}</div>
      </header>
      <section>
        <h2>核心能力</h2>
        ${list(person.skills, 'skills')}
      </section>
      <section>
        <h2>教育背景</h2>
        ${education.map(([school, detail, dates]) =>
          `<div class="school"><h3>${school}<span>${detail}</span></h3><small>${dates}</small></div>`).join('\n')}
      </section>
      <section>
        <h2>实习经历</h2>
        <article class="intern">
          <header><h3>${internship.lab}</h3><small>${internship.dates}</small></header>
          <p>${internship.position} · ${projectLink(research)} 项目负责人</p>
          <p>参与链上智能体研发、研究数据构建与模型训练，使用 vLLM 部署本地推理服务。在复现 XBlockFlow 追踪算法的基础上，提出多分支调查方案并主导开发与评测。论文投稿中。</p>
          ${list(research.details)}
        </article>
      </section>
      <section>
        <h2>项目经验</h2>
        ${personal.slice(0, 2).map(printProject).join('')}
      </section>
      <footer>1 / 2</footer>
    </div>
    <div class="sheet">
      <header class="continued"><b>${person.name} &nbsp; ${person.english}</b>${siteLink}</header>
      <section>
        <h2>项目经验<span>（续）</span></h2>
        ${personal.slice(2).map(printProject).join('')}
      </section>
      <footer>2 / 2</footer>
    </div>
  </main>`)
