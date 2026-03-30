const fs = require('fs');
let content = fs.readFileSync('about.html', 'utf8');

// The divs look like:
// <div
//   style="
//     width: 60px;
//     height: 60px;
//     background: var(--icon-bg);

content = content.replace(/<div\s+style="\s*width: 60px;\s*height: 60px;\s*background: var\(--icon-bg\);/g, '<div\n                class="animate-icon-float"\n                style="\n                  width: 60px;\n                  height: 60px;\n                  background: var(--icon-bg);');

fs.writeFileSync('about.html', content);
console.log('Animations added to icons.');
