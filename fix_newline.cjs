const fs = require('fs');
const files = fs.readdirSync('.').filter(f => f.endsWith('.html'));
files.forEach(f => {
  let content = fs.readFileSync(f, 'utf8');
  content = content.replace(/<!-- Floating Tooth Element -->\\n        <div class="animate-icon-float animate-smiley"/g, '<!-- Floating Tooth Element -->\n        <div class="animate-icon-float animate-smiley"');
  fs.writeFileSync(f, content);
});
