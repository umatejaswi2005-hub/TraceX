const fs = require('fs');
const path = require('path');
const dir = path.join(__dirname, 'public');

const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));
files.forEach(f => {
  let p = path.join(dir, f);
  let content = fs.readFileSync(p, 'utf8');
  
  // Basic logo in navbar
  content = content.replace(/<a href="\/([^"]*)" class="logo">Trace<span>X<\/span><\/a>/g, '<a href="/$1" class="logo"><img src="/images/logo.png" alt="TraceX" style="height: 40px; vertical-align: middle;"></a>');
  content = content.replace(/<a href="\/([^"]*)" class="logo">TraceX<\/a>/g, '<a href="/$1" class="logo"><img src="/images/logo.png" alt="TraceX" style="height: 40px; vertical-align: middle;"></a>');
  
  // Footer logo with specific styling
  content = content.replace(/<a href="\/([^"]*)" class="logo" style="margin-bottom: 1.5rem; display: inline-block;">Trace<span>X<\/span><\/a>/g, '<a href="/$1" class="logo" style="margin-bottom: 1.5rem; display: inline-block;"><img src="/images/logo.png" alt="TraceX" style="height: 50px; vertical-align: middle;"></a>');
  
  // Admin control center logo
  content = content.replace(/<a href="\/" class="logo">Trace<span>X<\/span> <span style="font-size: 1rem; color: var\(--color-text-muted\); font-weight: 400; margin-left: 5px;">\| Control Center<\/span><\/a>/g, '<a href="/" class="logo" style="display: flex; align-items: center;"><img src="/images/logo.png" alt="TraceX" style="height: 40px; vertical-align: middle;"> <span style="font-size: 1rem; color: var(--color-text-muted); font-weight: 400; margin-left: 10px;">| Control Center</span></a>');

  fs.writeFileSync(p, content);
});
console.log('Replaced logos');
