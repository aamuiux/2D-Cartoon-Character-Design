// Builds character-sheet.html from src/Toon.dc.html (the single source of truth).
// Usage: node tools/build-sheet.js
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const src = fs.readFileSync(path.join(root, 'src', 'Toon.dc.html'), 'utf8').replace(/\r\n/g, '\n'); // CRLF-safe (Windows git checkouts)
const svgTemplate = src.match(/<svg[\s\S]*<\/svg>/)[0];
const classSrc = src.match(/class Component[\s\S]*?\n}\n/)[0];

class DCLogic { constructor(props) { this.props = props; } }
const Component = eval('(' + classSrc + ')');

function render(props) {
  const vals = new Component(props).renderVals();
  return svgTemplate.replace(/\{\{\s*(\w+)\s*\}\}/g, (m, key) => {
    if (vals[key] === undefined) throw new Error('Missing value for {{' + key + '}} (' + props.who + ')');
    return vals[key];
  });
}

const { chair, mat, SCENES } = require('./furniture.js');
const VERSION = 'v3';
const DATE = '2026-12-24';
const SKIN = 'warm';

const EXPRESSIONS = [
  ['neutral', 'স্বাভাবিক'], ['smile', 'মুচকি হাসি'], ['laugh', 'জোরে হাসি'],
  ['sad', 'মন খারাপ'], ['teary', 'অল্প কান্না'], ['cry', 'জোরে কান্না'],
  ['angry', 'রাগ'], ['surprised', 'অবাক'], ['worried', 'চিন্তা']
];

const CHARACTERS = [
  { id: 'fatherInLaw', name: 'শ্বশুর', group: 'মূল পরিবার', note: 'সাদা পাঞ্জাবি, পাকা চুল, গোল চশমা, ছোট সাদা দাড়ি, কপালে ভাঁজ।' },
  { id: 'motherInLaw', name: 'শাশুড়ি', group: 'মূল পরিবার', note: 'বেগুনি শাড়ি, মাথায় সোনালি পাড়ের আঁচল, পাকা চুল, চশমা।' },
  { id: 'husband', name: 'স্বামী', group: 'মূল পরিবার', note: 'কমলা পাঞ্জাবি, ছোট কালো চুল, হালকা খোঁচা দাড়ির ছায়া।' },
  { id: 'wife', name: 'স্ত্রী (বউ)', group: 'মূল পরিবার', note: 'টিল কামিজ, ক্রিম ওড়না, লম্বা বেণী, ছোট কানের দুল।' },
  { id: 'debor', name: 'দেবর', group: 'মূল পরিবার', note: 'হলুদ টি-শার্ট, জিন্স, এলোমেলো চুল।' },
  { id: 'nonod', name: 'ননদ', group: 'মূল পরিবার', note: 'কোরাল কামিজ, উঁচু পনিটেইল, গলায় ওড়না।' },
  { id: 'boy', name: 'ছেলে (৫-৭)', group: 'মূল পরিবার', note: 'লাল টি-শার্ট, হাফপ্যান্ট, খাড়া চুল।' },
  { id: 'girl', name: 'মেয়ে (৫-৭)', group: 'মূল পরিবার', note: 'হলুদ ফ্রক, দুই ঝুঁটি আর লাল ফিতা।' },
  { id: 'baby', name: 'কোলের শিশু', group: 'মূল পরিবার', note: 'হালকা নীল জামা, এক গোছা চুল, বসে আছে।' },
  { id: 'wifeFather', name: 'বাবা (বউয়ের)', group: 'আত্মীয়', note: 'আকাশি পাঞ্জাবি, সাইড-পার্টের পাকা চুল, ধূসর গোঁফ।' },
  { id: 'wifeMother', name: 'মা (বউয়ের)', group: 'আত্মীয়', note: 'লাল শাড়ি, মাথায় সোনালি পাড়ের আঁচল, কাঁচাপাকা চুল, চশমা নেই।' },
  { id: 'neighborUncle', name: 'প্রতিবেশী চাচা', group: 'প্রতিবেশী', note: 'টাক মাথা, মোটা গোঁফ, ফতুয়া আর লুঙ্গি, একটু ভুঁড়ি।' },
  { id: 'neighborAunty', name: 'প্রতিবেশী আন্টি', group: 'প্রতিবেশী', note: 'গোলাপি শাড়ি, মাথার উপরে খোঁপা, বড় কানের দুল।' }
];

const lineup = CHARACTERS.map(c => `
      <figure class="lineup-item">
        <div class="full">${render({ who: c.id, expr: 'neutral', skin: SKIN, crop: 'full' })}</div>
        <figcaption>${c.name}</figcaption>
      </figure>`).join('');

const KIDS = ['boy', 'girl', 'baby'];
// seatArms: 'side' (A) or 'front' (B); adultsOnly skips the kids, whose arms do not change.
const poseRow = (pose, seatArms = 'side', adultsOnly = false) => CHARACTERS.filter(c => !adultsOnly || !KIDS.includes(c.id)).map(c => {
  const furn = c.id === 'baby' ? '' : (pose === 'sit' ? chair(KIDS.includes(c.id)) : mat());
  return `
      <figure class="pose-item">
        <div class="pose-box"><svg viewBox="0 0 240 480" aria-hidden="true">${furn}</svg><div class="pose-fig">${render({ who: c.id, pose, seatArms, expr: 'smile', skin: SKIN, crop: 'full' })}</div></div>
        <figcaption>${c.name}</figcaption>
      </figure>`;
}).join('');

const scenes = SCENES.map(sc => `
    <figure class="scene">
      <div class="scene-box">
        <svg viewBox="0 0 640 440" aria-hidden="true">${sc.back}</svg>${sc.figs.map(([who, expr, pose, x, y]) => `
        <div class="scene-fig" style="left: ${(x / 6.4).toFixed(3)}%; top: ${(y / 4.4).toFixed(3)}%">${render({ who, expr, pose, skin: SKIN, crop: 'full' })}</div>`).join('')}
        <svg viewBox="0 0 640 440" aria-hidden="true">${sc.front}</svg>
      </div>
      <figcaption><b>${sc.title}</b> ${sc.note}</figcaption>
    </figure>`).join('');

const cards = CHARACTERS.map(c => `
    <section class="card" id="${c.id}">
      <div class="card-side">
        <div class="card-full">${render({ who: c.id, expr: 'neutral', skin: SKIN, crop: 'full' })}</div>
        <div>
          <p class="group">${c.group}</p>
          <h2>${c.name}</h2>
          <p class="note">${c.note}</p>
          <p class="code">who="${c.id}"</p>
        </div>
      </div>
      <div class="expr-grid">${EXPRESSIONS.map(([e, label]) => `
        <figure class="expr">
          <div class="head">${render({ who: c.id, expr: e, skin: SKIN, crop: 'head' })}</div>
          <figcaption>${label}</figcaption>
        </figure>`).join('')}
      </div>
    </section>`).join('');

const html = `<!doctype html>
<html lang="bn">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Golpo Flicks · Character Sheet ${VERSION}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>
  :root { --ink: #241A17; --muted: #5E4F48; --paper: #F6EEDF; --card: #FFFFFF; --plum: #3F1334; --accent: #8A3D6E; }
  * { box-sizing: border-box; }
  body { margin: 0; background: var(--paper); color: var(--ink); font-family: 'Hind Siliguri', system-ui, sans-serif; }
  .wrap { max-width: 1320px; margin: 0 auto; padding: 48px 24px 80px; }
  header.top { background: var(--plum); color: #FEEDC4; border-radius: 24px; padding: 36px 40px; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 16px; align-items: end; }
  header.top h1 { margin: 0; font-size: clamp(32px, 4vw, 52px); line-height: 1.1; color: #fff; }
  header.top p { margin: 6px 0 0; font-size: 17px; }
  .meta { font-size: 15px; text-align: right; color: #F3DDB4; }
  .rules { margin: 28px 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 14px; }
  .rule { background: var(--card); border-radius: 16px; padding: 16px 18px; font-size: 15px; line-height: 1.55; }
  .rule b { display: block; font-size: 16px; margin-bottom: 2px; }
  h2.section { font-size: 28px; margin: 40px 0 14px; }
  .lineup { display: flex; flex-wrap: wrap; justify-content: center; align-items: flex-end; gap: 4px 6px; padding: 24px 18px 14px; border-radius: 22px;
    background: linear-gradient(180deg, #EAD5B8 0%, #E2C7A4 74%, #C9A27A 74%, #B98E66 100%); }
  .lineup-item { margin: 0; width: 92px; display: flex; flex-direction: column; align-items: center; gap: 4px; }
  .lineup-item .full { width: 92px; height: 184px; }
  .lineup-item figcaption { font-size: 13px; font-weight: 600; text-align: center; color: #2A1A14; }
  .card { background: var(--card); border-radius: 22px; padding: 22px; margin-bottom: 18px; display: flex; flex-wrap: wrap; gap: 22px; align-items: center; }
  .card-side { flex: 1 1 260px; display: flex; gap: 16px; align-items: center; }
  .card-full { width: 120px; height: 240px; flex-shrink: 0; }
  .card h2 { margin: 0 0 4px; font-size: 26px; }
  .group { margin: 0; font-size: 13px; font-weight: 700; letter-spacing: 0.06em; color: var(--accent); }
  .note { margin: 0; font-size: 15px; line-height: 1.5; color: var(--muted); }
  .code { margin: 8px 0 0; font-family: ui-monospace, Consolas, monospace; font-size: 13px; color: var(--muted); }
  .expr-grid { flex: 999 1 640px; min-width: 0; display: grid; grid-template-columns: repeat(9, minmax(0, 1fr)); gap: 8px; }
  @media (max-width: 760px) { .expr-grid { grid-template-columns: repeat(5, minmax(0, 1fr)); } }
  .expr { margin: 0; display: flex; flex-direction: column; align-items: center; gap: 2px; }
  .expr .head { width: 100%; aspect-ratio: 156 / 184; }
  .expr figcaption { font-size: 13px; font-weight: 600; color: var(--muted); text-align: center; }
  svg { width: 100%; height: 100%; }
  .pose-label { font-size: 17px; font-weight: 700; margin: 16px 0 8px; }
  .pose-note { margin: 0 0 4px; color: var(--muted); font-size: 16px; }
  .pose-head { font-size: 21px; color: var(--accent); margin: 28px 0 0; }
  .pose-row { display: grid; grid-template-columns: repeat(13, minmax(0, 1fr)); gap: 4px; background: #EAD5B8; border-radius: 18px; padding: 14px 10px 8px; }
  @media (max-width: 900px) { .pose-row { grid-template-columns: repeat(7, minmax(0, 1fr)); } }
  .pose-item { margin: 0; display: flex; flex-direction: column; align-items: center; gap: 2px; }
  .pose-box { position: relative; width: 100%; aspect-ratio: 1 / 2; }
  .pose-box > svg, .pose-fig { position: absolute; inset: 0; width: 100%; height: 100%; }
  .pose-item figcaption { font-size: 12px; font-weight: 600; text-align: center; }
  .scenes { display: grid; grid-template-columns: repeat(auto-fit, minmax(420px, 1fr)); gap: 22px; }
  .scene { margin: 0; }
  .scene-box { position: relative; width: 100%; aspect-ratio: 640 / 440; border-radius: 18px; overflow: hidden; }
  .scene-box > svg { position: absolute; inset: 0; width: 100%; height: 100%; }
  .scene-fig { position: absolute; width: 23.4375%; height: 68.1818%; }
  .scene figcaption { margin-top: 8px; font-size: 15px; line-height: 1.5; color: var(--muted); }
  footer { margin-top: 40px; font-size: 14px; color: var(--muted); }
</style>
</head>
<body>
<div class="wrap">
  <header class="top">
    <div>
      <h1>Golpo Flicks · ক্যারেক্টার শিট</h1>
      <p>একটাই যৌথ পরিবার, সাথে আত্মীয় আর প্রতিবেশী · ${CHARACTERS.length}টা চরিত্র × ${EXPRESSIONS.length}টা এক্সপ্রেশন</p>
    </div>
    <div class="meta">ভার্শন ${VERSION}<br>${DATE}<br>কনসেপ্ট ফাইনাল</div>
  </header>

  <div class="rules">
    <div class="rule"><b>অনুপাত</b>বড়দের মাথা : শরীর ≈ ১:৪, বাচ্চাদের ≈ ১:২.৫। গলা প্রায় নেই।</div>
    <div class="rule"><b>মুখ</b>ছোট কালো চোখ আর তাতে সাদা হাইলাইট, নাক নেই, ছোট মুখ। একই মুখের গঠন সবার।</div>
    <div class="rule"><b>স্কিন</b>সবার এক: উষ্ণ হালকা (#EBC29B)। লালচে আভা শুধু মেয়েদের মুখে।</div>
    <div class="rule"><b>3D ভাব</b>মোটা কালো লাইন, আলো উপর-বাম থেকে, চুলের ছায়া কপালে, থুতনির নিচে ছায়া, কাপড়ে নরম ভাঁজ।</div>
  </div>

  <h2 class="section">পুরো কাস্ট</h2>
  <div class="lineup">${lineup}
  </div>

  <h2 class="section">বসার ভঙ্গি</h2>
  <p class="pose-note">বড়দের হাতের দুটো ভঙ্গি আছে, দৃশ্য অনুযায়ী যেকোনোটা ব্যবহার করা যাবে। ছোটদের হাত দুটোতেই একই।</p>
  <h3 class="pose-head">A — কনুই দুই পাশে ভাঁজ, হাত হাঁটুর উপর (ডিফল্ট)</h3>
  <p class="pose-label">চেয়ারে বসা (সোফা, খাট, খাবার টেবিলেও একই ভঙ্গি)</p>
  <div class="pose-row">${poseRow('sit', 'side')}
  </div>
  <p class="pose-label">মেঝেতে মাদুরে বসা</p>
  <div class="pose-row">${poseRow('floor', 'side')}
  </div>
  <h3 class="pose-head">B — কনুই সামনে ভাঁজ, হাত কোলের মাঝে</h3>
  <p class="pose-label">চেয়ারে বসা</p>
  <div class="pose-row">${poseRow('sit', 'front', true)}
  </div>
  <p class="pose-label">মেঝেতে মাদুরে বসা</p>
  <div class="pose-row">${poseRow('floor', 'front', true)}
  </div>

  <h2 class="section">একসাথে বসা: দৃশ্যের নমুনা</h2>
  <div class="scenes">${scenes}
  </div>

  <h2 class="section">প্রতিটা চরিত্র আর এক্সপ্রেশন</h2>
  ${cards}

  <footer>এই ফাইলটা <code>tools/build-sheet.js</code> দিয়ে <code>src/Toon.dc.html</code> থেকে তৈরি হয়। হাতে এডিট কোরো না, সোর্স বদলে আবার বিল্ড করো।</footer>
</div>
</body>
</html>
`;

fs.writeFileSync(path.join(root, 'character-sheet.html'), html);
console.log('character-sheet.html written: ' + CHARACTERS.length + ' characters, ' + (html.length / 1024).toFixed(0) + ' KB');
