#!/usr/bin/env node
// Renders Golpo Flicks characters to standalone SVG files, straight from src/Toon.dc.html.
// This is the way to get a character image into a video, scene or animation.
//
//   node tools/render.js --who wife --expr smile --pose sit --out wife-sit.svg
//   node tools/render.js --who husband --crop head --expr cry --out husband-cry.svg
//   node tools/render.js --who fatherInLaw --pose sit --seat-arms front --out out.svg
//   node tools/render.js --all --outdir renders        (every character x expression x pose)
//   node tools/render.js --list                         (valid ids and options)
//
// Options (all optional; defaults in brackets):
//   --who        character id [wife]
//   --expr       neutral|smile|laugh|sad|teary|cry|angry|surprised|worried [neutral]
//   --pose       stand|sit|floor [stand]
//   --seat-arms  side|front [side]  (only changes seated adults)
//   --crop       full|head [full]   (full = whole body, head = head and shoulders close-up)
//   --skin       warm|cream|brown [warm]  (warm is the approved tone, keep it)
//   --height     output height in px [800 for full, 460 for head]
//   --out        output .svg path [stdout when omitted]
//
// Also usable as a module: const { renderSvg } = require('./tools/render.js');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const src = fs.readFileSync(path.join(root, 'src', 'Toon.dc.html'), 'utf8').replace(/\r\n/g, '\n'); // CRLF-safe (Windows git checkouts)
const template = src.match(/<svg[\s\S]*<\/svg>/)[0];
const classSrc = src.match(/class Component[\s\S]*?\n}\n/)[0];
const propDefs = JSON.parse(src.match(/data-props='([^']*)'/)[1]);

class DCLogic { constructor(props) { this.props = props; } }
const Component = eval('(' + classSrc + ')');

const OPTIONS = {
  who: propDefs.who.options,
  expr: propDefs.expr.options,
  pose: propDefs.pose.options,
  skin: propDefs.skin.options,
  crop: propDefs.crop.options,
  seatArms: ['side', 'front']
};

function check(name, value) {
  if (!OPTIONS[name].includes(value)) {
    throw new Error(`Invalid ${name} "${value}". Valid: ${OPTIONS[name].join(', ')}`);
  }
}

function renderSvg(opts = {}) {
  const props = {
    who: opts.who || 'wife', expr: opts.expr || 'neutral', pose: opts.pose || 'stand',
    skin: opts.skin || 'warm', crop: opts.crop || 'full', seatArms: opts.seatArms || 'side'
  };
  for (const k of Object.keys(props)) check(k, props[k]);
  const vals = new Component(props).renderVals();
  let svg = template.replace(/\{\{\s*(\w+)\s*\}\}/g, (m, key) => {
    if (vals[key] === undefined) throw new Error('Missing value for {{' + key + '}}');
    return vals[key];
  });
  // Make it a standalone file: namespace and a real pixel size instead of 100%.
  const vb = vals.viewBox.split(' ').map(Number);
  const h = opts.height || (props.crop === 'head' ? 460 : 800);
  const w = Math.round(h * vb[2] / vb[3]);
  return svg.replace('<svg ', `<svg xmlns="http://www.w3.org/2000/svg" `)
    .replace('width="100%" height="100%"', `width="${w}" height="${h}"`);
}

function parseArgs(argv) {
  const a = {};
  for (let i = 0; i < argv.length; i++) {
    if (!argv[i].startsWith('--')) continue;
    const key = argv[i].slice(2).replace(/-([a-z])/g, (m, c) => c.toUpperCase());
    const next = argv[i + 1];
    if (next === undefined || next.startsWith('--')) a[key] = true; else { a[key] = next; i++; }
  }
  return a;
}

function main() {
  const a = parseArgs(process.argv.slice(2));
  if (a.list) {
    for (const [k, v] of Object.entries(OPTIONS)) console.log(k.padEnd(9), v.join(', '));
    return;
  }
  if (a.all) {
    const dir = a.outdir || 'renders';
    fs.mkdirSync(dir, { recursive: true });
    let n = 0;
    for (const who of OPTIONS.who) {
      const kidOrBaby = who === 'baby';
      for (const pose of OPTIONS.pose) {
        if (kidOrBaby && pose !== 'stand') continue; // the baby is always shown as is
        for (const expr of OPTIONS.expr) {
          for (const crop of OPTIONS.crop) {
            if (crop === 'head' && pose !== 'stand') continue; // head crop is the same for every pose
            const styles = pose !== 'stand' && !['boy', 'girl'].includes(who) ? ['side', 'front'] : ['side'];
            for (const seatArms of styles) {
              // _front = arm style B (seated adults only); no suffix = style A / not applicable
              const name = `${who}_${expr}_${pose}${crop === 'head' ? '_head' : ''}${seatArms === 'front' ? '_front' : ''}.svg`;
              fs.writeFileSync(path.join(dir, name), renderSvg({ who, expr, pose, crop, seatArms, skin: a.skin }));
              n++;
            }
          }
        }
      }
    }
    console.log(`${n} files written to ${dir}`);
    return;
  }
  const svg = renderSvg({
    who: a.who, expr: a.expr, pose: a.pose, seatArms: a.seatArms, crop: a.crop,
    skin: a.skin, height: a.height ? Number(a.height) : undefined
  });
  if (a.out) { fs.writeFileSync(a.out, svg); console.log('written ' + a.out); } else process.stdout.write(svg);
}

if (require.main === module) {
  try { main(); } catch (e) { console.error(e.message); process.exit(1); }
}
module.exports = { renderSvg, OPTIONS };
