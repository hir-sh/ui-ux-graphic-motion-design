#!/usr/bin/env node
// Run only on a trusted local design preview, in fresh browser contexts.
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const {pathToFileURL} = require('node:url');
const {loadSteps,walk} = require('./flow.cjs');
const {parseArgs} = require('node:util');

function dependency(name) {
  const base = process.env.UI_UX_GRAPHIC_MOTION_DESIGN_DEPS || path.join(os.homedir(), '.cache', 'ui-ux-graphic-motion-design');
  const resolved = require.resolve(name, {paths: [base, __dirname]});
  return require(resolved);
}

function options() {
  const str = {type:'string'}, multi = {...str, multiple:true}, flag = {type:'boolean'};
  const {values:v, positionals:p} = parseArgs({allowPositionals:true, options:{
    out:str, flow:str, touch:flag, tiles:str, 'in-view':multi, trigger:str, modal:str, viewport:multi, text:multi, ready:str, reduced:flag, spacing:flag, help:flag
  }});
  const usage = 'node web-check.cjs FILE_OR_LOCAL_URL --out NEW_DIR [--viewport 390x844] [--text COPY] [--ready SELECTOR] [--spacing] [--reduced] [--in-view SELECTOR] [--trigger SELECTOR --modal SELECTOR] [--flow STEPS.json] [--touch] [--tiles SELECTOR]';
  if (v.help) { console.log(usage); process.exit(0); }
  if (p.length !== 1 || !v.out) throw Error(usage);
  if (!!v.trigger !== !!v.modal) throw Error('Provide --trigger and --modal together.');
  if(v.flow && v.modal) throw Error('Run modal and custom flow in separate proofs');
  if(v.flow) v.steps = loadSteps(v.flow,v.touch);
  const target = fs.existsSync(p[0]) ? pathToFileURL(path.resolve(p[0])) : new URL(p[0]);
  if (target.protocol !== 'file:' && !(['http:', 'https:'].includes(target.protocol)
      && ['localhost','127.0.0.1','[::1]'].includes(target.hostname))) throw Error('Use a trusted local preview.');
  const sizes = [...new Set(v.viewport || ['320x700','390x844','700x778','768x1024','1366x850'])].map(s => {
    if (!/^[1-9]\d{0,3}x[1-9]\d{0,3}$/.test(s)) throw Error('Expected WIDTHxHEIGHT');
    const [width,height] = s.split('x').map(Number);
    return {width,height};
  });
  return {...v,sizes,url:target.href};
}

function measure({required,tiles}) {
  const norm = s => s.replace(/\s+/g,' ').trim();
  const copy = norm(document.body.innerText);
  const id = el => (el.localName + (el.id ? '#' + el.id : '') + ' ' +
    norm(el.innerText || el.getAttribute('aria-label') || el.getAttribute('alt') || '')).slice(0,100);
  const visible = el => !!el.getClientRects().length && getComputedStyle(el).visibility === 'visible';
  const hints = [], missingImages = [];
  for (const el of document.body.querySelectorAll('*')) {
    if (!(el instanceof HTMLElement) || !visible(el)) continue;
    const r = el.getBoundingClientRect();
    const style = getComputedStyle(el);
    if (el.matches('img') && el.complete && !el.naturalWidth) missingImages.push(id(el));
    if (el.matches('img') && !el.complete) hints.push(['image-pending',id(el)]);
    if (r.width < 2 || r.height < 2) continue;
    if (el.matches('a[href],button,input,select,textarea,[role=button],[role=link],[role=tab],[role=checkbox],[role=switch]') &&
        (r.width < 24 || r.height < 24)) hints.push(['small-target',id(el),r.width,r.height]);
    if (el.clientWidth && el.clientHeight && el.textContent.trim() &&
        ((/^(hidden|clip)$/.test(style.overflowX) && el.scrollWidth > el.clientWidth + 1) ||
         (/^(hidden|clip)$/.test(style.overflowY) && el.scrollHeight > el.clientHeight + 1)))
      hints.push(['possible-text-clip',id(el)]);
    if (el.matches('h1,h2,h3,button,input,select,textarea,a[href]') &&
        (r.x < -1 || r.right > innerWidth + 1)) hints.push(['offscreen-x',id(el)]);
  }
  for(const a of document.getAnimations()) {
    const timing = a.effect?.getComputedTiming();
    if (timing && a.playState === 'running' && timing.endTime > 5000)
      hints.push(['long-animation', a.effect.target ? id(a.effect.target) : 'unknown']);
  }
  const boxes = [];
  if (tiles) {
    for(const tile of document.querySelectorAll(tiles)) {
      if (!visible(tile)) continue;
      const r=tile.getBoundingClientRect();
      if(!(r.width && r.height)) continue;
      for(const b of boxes) {
        const w=Math.min(r.right,b.x+b.width)-Math.max(r.left,b.x);
        const h=Math.min(r.bottom,b.y+b.height)-Math.max(r.top,b.y);
        if(w>1 && h>1) hints.push(['tile-overlap',b.tile,id(tile),w,h]);
      }
      boxes.push({tile:id(tile),x:r.x,y:r.y,width:r.width,height:r.height});
    }
    if (!boxes.length) hints.push(['no-tiles-matched',tiles]);
  }
  const lazy = [...document.images].filter(el=>el.loading==='lazy' && !el.naturalWidth).length;
  return {boxes,overflowX:Math.max(0,document.documentElement.scrollWidth-document.documentElement.clientWidth),
    missingText:required.filter(s=>!copy.includes(norm(s))),missingImages, lazy,
    hints:hints.slice(0,60),hintCount:hints.length};
}

async function scan(page,opts,axe,spacing,step=0) {
  const tag = Object.values(page.viewportSize()).join('x') + (spacing ? '-spacing':'') + (opts.reduced ? '-reduced':'')+(step?'-step-'+step:'');
  if (spacing) await page.addStyleTag({content:'* {line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important} p{margin-block-end:2em!important}'});
  await page.evaluate(async () => {
    await Promise.race([document.fonts.ready,new Promise((_,reject)=>setTimeout(()=>reject(Error('Font timeout')),10000))]);
    await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
  });
  const result = await page.evaluate(measure,{required:step?[]:opts.text||[],tiles:opts.tiles});
  const png = tag + '.png';
  await page.screenshot({path:path.join(opts.out,png), fullPage:true, timeout:20000});
  if (!await page.evaluate(()=>!!window.axe?.run)) await page.evaluate(axe.source);
  const audit = await page.evaluate(async () => {
    const data = await window.axe.run(document,{runOnly:{type:'tag',values:[
      'wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa'
    ]},iframes:false,resultTypes:['violations','incomplete']});
    const summarize = x => ({rule:x.id,help:x.help,impact:x.impact,count:x.nodes.length,
      examples:x.nodes.slice(0,6).map(n=>({target:n.target,detail:n.failureSummary}))});
    return {violations:data.violations.map(summarize),incomplete:data.incomplete.map(summarize)};
  });
  return {png,...result,...audit};
}

async function checkFlow(page, opts, key, report) {
  const fail = s => report.failures.push(key+' '+s);
  for (const selector of opts['in-view'] || []) {
    const loc = page.locator(selector);
    if (!await loc.isVisible()) {fail('missing '+selector); continue;}
    const r = await loc.boundingBox();
    const {width,height} = page.viewportSize();
    if (!r || r.x < 0 || r.y < 0 || r.x+r.width > width+0.5 || r.y+r.height > height+0.5)
      fail('outside initial viewport '+selector+' '+JSON.stringify(r));
  }
  if (!opts.modal) return;
  const trigger = page.locator(opts.trigger), panel = page.locator(opts.modal);
  await trigger.focus({timeout:3000});
  await page.keyboard.press('Enter');
  try {await panel.waitFor({state:'visible', timeout:3000});}
  catch {fail('modal did not open on Enter'); return;}
  const trace = [];
  const step = async label => {
    if (label !== 'open') await page.keyboard.press(label);
    await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
    const state = await panel.evaluate(el=>{
      const a = document.activeElement;
      return {inside:el.contains(a),body:a===document.body,element:a?.localName, id:a?.id};
    });
    trace.push({label,...state});
    // Native dialogs may let focus move to the browser chrome (body) while tabbing.
    if (!state.inside && !(state.body && label !== 'open')) fail('modal focus outside on '+label);
  };
  await step('open');
  await page.screenshot({path:path.join(opts.out,key+'-modal.png')});
  for(const k of ['Shift+Tab','Shift+Tab','Tab','Tab']) await step(k);
  report.focus.push({key,trace});
  await page.keyboard.press('Escape');
  try {await panel.waitFor({state:'hidden',timeout:3000});}
  catch {fail('modal still visible after Escape');return;}
  if (!await trigger.evaluate(el=>document.activeElement===el)) fail('focus did not return after Escape');
}

async function main() {
  const opts = options();
  const {chromium} = dependency('playwright-core'), axe = dependency('axe-core');
  fs.mkdirSync(opts.out,{recursive:false,mode:0o700});
  const launch = process.env.UI_UX_GRAPHIC_MOTION_DESIGN_CHROME ? {executablePath:process.env.UI_UX_GRAPHIC_MOTION_DESIGN_CHROME} : {channel:'chrome'};
  const browser = await chromium.launch({...launch,chromiumSandbox:true});
  const report = {tool:'web-check',browser:browser.version(),axe:axe.version,runs:[],focus:[],steps:[],failures:[],errors:[]};
  try {
    for(const viewport of opts.sizes) {
      const key = [viewport.width,viewport.height].join('x');
      const page = await browser.newPage({viewport,hasTouch:!!opts.touch,reducedMotion:opts.reduced?'reduce':'no-preference'});
      const exceptions = [];
      page.on('pageerror', e=>exceptions.push(String(e).slice(0,240)));
      try {
        const response = await page.goto(opts.url,{waitUntil:'load',timeout:20000});
        if (response && !response.ok()) throw Error('HTTP '+response.status());
        if (opts.ready) await page.locator(opts.ready).first().waitFor({state:'visible', timeout:12000});
        const capture = async (spacing,step=0) => {
          const r = await scan(page,opts,axe,spacing,step);
          report.runs.push(r);
          if(r.overflowX) report.failures.push(r.png+' page overflow '+r.overflowX+'px');
          for(const [name,list] of Object.entries({missingText:r.missingText,missingImages:r.missingImages,axe:r.violations}))
            if(list.length) report.failures.push(r.png+' '+name+' '+list.map(x=>x.rule||x).join(', '));
          return r;
        };
        await capture(false);
        if (opts.spacing) await capture(true);
        if (opts['in-view'] || opts.modal || opts.steps) {
          if (opts.spacing) {
            await page.reload({waitUntil:'load',timeout:20000});
            if(opts.ready) await page.locator(opts.ready).first().waitFor({state:'visible',timeout:12000});
            await page.evaluate(()=>Promise.race([document.fonts.ready,new Promise((_,reject)=>setTimeout(()=>reject(Error("Font timeout")),10000))]));
          }
          await checkFlow(page,opts,key,report);
          if(opts.steps) await walk(page,opts.steps,key,report,i=>capture(false,i));
        }
      } catch(e) {report.errors.push(key+' '+e.message);}
      finally {await page.close();}
      for(const ex of exceptions) report.failures.push(key+' page error '+ex);
    }
  } finally {await browser.close();}
  const {runs,focus,steps,...summary} = report;
  fs.writeFileSync(path.join(opts.out,'report.json'),JSON.stringify(report,null,2)+'\n');
  console.log(JSON.stringify({...summary,screens:runs.length,
    hints:runs.reduce((n,x)=>n+x.hintCount,0),incomplete:runs.reduce((n,x)=>n+x.incomplete.length,0)},null,2));
  process.exitCode = report.errors.length?2:report.failures.length?1:0;
}
main().catch(e=>{console.error(e.message);process.exitCode=2;});
