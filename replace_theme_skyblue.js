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
  // CSS Variables
  { regex: /--purple:\s*#c2185b;/g, replacement: '--purple: #00b4d8;' },
  { regex: /--purple-light:\s*#f48fb1;/g, replacement: '--purple-light: #90e0ef;' },
  
  { regex: /--navy-mid:\s*#fff0f5;/g, replacement: '--navy-mid: #f0f8ff;' },
  { regex: /--navy-light:\s*#ffe4e1;/g, replacement: '--navy-light: #e1f5fe;' },
  
  { regex: /--text:\s*#3d1b31;/g, replacement: '--text: #173f5f;' },
  { regex: /--text-dim:\s*rgba\(61,\s*27,\s*49,\s*0\.7\);/g, replacement: '--text-dim: rgba(23, 63, 95, 0.7);' },

  // Hardcoded rgb overlays in hero-bg (changing the purple/deep pink one to sky blue)
  { regex: /194,\s*24,\s*91/g, replacement: '0, 180, 216' }, 

  // Particle and Confetti Colors
  { regex: /'#ff8fae'/g, replacement: "'#00b4d8'" },
  { regex: /'#d81b60'/g, replacement: "'#00b4d8'" },
  { regex: /'#f48fb1'/g, replacement: "'#90e0ef'" }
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
