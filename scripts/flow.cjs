// Optional, explicitly authored state checks for a trusted local fixture.
const fs = require('node:fs');

const actions = ['hover','click','tap','focus','fill','key','observe'];
const expectations = ['visible','hidden','focused','text','attribute','value'];
const str = x => typeof x === 'string' && x.length > 0;
const selector = x => str(x) || (x && str(x.role) && str(x.name));

function loadSteps(file,touch) {
  const steps = JSON.parse(fs.readFileSync(file,'utf8'));
  if (!Array.isArray(steps) || steps.length === 0) throw Error('Flow must be a nonempty array');
  for(const [i,s] of steps.entries()) {
    const bad = why => {throw Error('Flow step '+(i+1)+': '+why);};
    if (!s || !actions.includes(s.action)) bad('unknown action');
    if (Object.keys(s).some(k=>!['action','target','key','value','expect','ms'].includes(k))) bad('unknown field');
    if (s.action === 'key' ? !str(s.key) : !selector(s.target)) bad('expected target or key');
    if (s.action === 'tap' && !touch) bad('tap requires --touch');
    if (s.action === 'fill' && typeof s.value!=='string') bad('fill needs value');
    if (s.ms!==undefined && (!Number.isInteger(s.ms) || s.ms<0 || s.ms>10000)) bad('ms must be 0..10000');
    if (!Array.isArray(s.expect) || !s.expect.length) bad('provide expected behavior');
    for (const e of s.expect) {
      if (!Array.isArray(e) || !expectations.includes(e[0]) || !selector(e[1])) bad('unknown expectation');
      const n = e[0]==='attribute'?4:['text','value'].includes(e[0])?3:2;
      if (e.length!==n || e.slice(2).some(x=>typeof x!=='string')) bad('invalid expectation arguments');
    }
  }
  return steps;
}

const find = (page,t) => typeof t==='string'?page.locator(t):page.getByRole(t.role,{name:t.name,exact:true});

async function matches(page,[kind,target,a,b]) {
  const loc = find(page,target);
  if (kind === 'hidden') return !await loc.isVisible();
  if (!await loc.isVisible()) return false;
  const opts = {timeout:800};
  if(kind === 'visible') return true;
  if(kind === 'focused') return loc.evaluate(x=>x.matches(':focus'),undefined,opts);
  if(kind === 'attribute') return await loc.getAttribute(a,opts)===b;
  if(kind === 'value') return await loc.inputValue(opts)===a;
  if(kind === 'text') return (await loc.innerText(opts)).replace(/\s+/g,' ').trim().includes(a);
  return false;
}

async function style(loc) {
  if(!loc || !await loc.isVisible()) return null;
  return loc.evaluate(el=>{
    const css = getComputedStyle(el), box = el.getBoundingClientRect();
    const props = ['color','backgroundColor','borderColor','outline','boxShadow','opacity',
      'textDecoration','transform','fill','stroke','fontWeight','cursor'];
    return {box:[box.x,box.y,box.width,box.height],...Object.fromEntries(props.map(p=>[p,css[p]]))};
  },undefined,{timeout:1000});
}

async function walk(page,steps,key,report,snapshot) {
  for (const [i,s] of steps.entries()) {
    const name = key+' step '+(i+1)+' '+s.action;
    const loc = s.action==='key'?null:find(page,s.target);
    const opts = {timeout:4000};
    const before = await style(loc);
    try {
      if (s.action==='key') await page.keyboard.press(s.key);
      else if(s.action==='fill') await loc.fill(s.value,opts);
      else if(s.action!=='observe') await loc[s.action](opts);
    } catch (e) {
      report.failures.push(name+' action failed: '+e.message.slice(0,350));
      await snapshot(i+1);
      return;
    }
    if (s.ms) await page.waitForTimeout(s.ms);
    const deadline = Date.now()+3000;
    let missed;
    do {
      missed = [];
      for(const e of s.expect) if(!await matches(page,e)) missed.push(e);
      if (!missed.length) break;
      await page.waitForTimeout(70);
    } while (Date.now()<deadline);
    const after = await style(loc);
    const unchanged = s.action==='hover' && before && after && JSON.stringify(before)===JSON.stringify(after);
    const run = await snapshot(i+1);
    report.steps.push({name,png:run.png,expected:s.expect,missed,before,after,
      note:unchanged?'No change in sampled styles. Check descendants, other surfaces and pseudo-elements.':undefined});
    if (missed.length) {
      report.failures.push(name+' expectations unmet: '+JSON.stringify(missed));
      return;
    }
  }
}

module.exports = {loadSteps,walk};
