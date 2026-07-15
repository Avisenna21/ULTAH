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
  // Swap primary (gold) to Sky Blue
  { regex: /--gold:\s*#ff4b8b;/g, replacement: '--gold: #00b4d8;' },
  { regex: /--gold-light:\s*#ff8fae;/g, replacement: '--gold-light: #90e0ef;' },
  { regex: /--gold-dark:\s*#d81b60;/g, replacement: '--gold-dark: #0077b6;' },
  
  // Swap secondary (purple) to Pink
  { regex: /--purple:\s*#00b4d8;/g, replacement: '--purple: #ff4b8b;' },
  { regex: /--purple-light:\s*#90e0ef;/g, replacement: '--purple-light: #ff8fae;' }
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
