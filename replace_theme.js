const fs = require('fs');
const path = require('path');

const files = [
  'style.css',
  'script.js',
  'index.html',
  'birthday-astro/src/styles/global.css',
  'birthday-astro/public/main.js',
  'birthday-astro/src/pages/index.astro'
];

const replacements = [
  // Regex replacements for rgb/rgba
  { regex: /240,\s*165,\s*0/g, replacement: '255, 75, 139' }, // Gold to Pink
  { regex: /155,\s*89,\s*182/g, replacement: '194, 24, 91' }, // Purple to Deep Pink
  // Hex replacements
  { regex: /#f0a500/gi, replacement: '#ff4b8b' }, // gold
  { regex: /#ffd166/gi, replacement: '#ff8fae' }, // gold-light
  { regex: /#c07800/gi, replacement: '#d81b60' }, // gold-dark
  { regex: /#9b59b6/gi, replacement: '#c2185b' }, // purple
  { regex: /#c39bd3/gi, replacement: '#f48fb1' }, // purple-light
  
  // Specific Navy Background adjustments in CSS variables
  { regex: /--navy:\s*#0a0a1a;/g, replacement: '--navy: #2a081a;' },
  { regex: /--navy-mid:\s*#12122a;/g, replacement: '--navy-mid: #411029;' },
  { regex: /--navy-light:\s*#1a1a3a;/g, replacement: '--navy-light: #5b1638;' },
  
  // Also adjust hardcoded navy colors just in case
  { regex: /10,\s*10,\s*26/g, replacement: '42, 8, 26' }, // #0a0a1a roughly
  { regex: /5,\s*5,\s*15/g, replacement: '20, 4, 12' }
];

files.forEach(file => {
  const filePath = path.join(__dirname, file);
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');
    
    replacements.forEach(rule => {
      content = content.replace(rule.regex, rule.replacement);
    });
    
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated ${file}`);
  } else {
    console.warn(`File not found: ${file}`);
  }
});
