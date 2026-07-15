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
  { regex: /--navy:\s*#[a-fA-F0-9]{6};/g, replacement: '--navy: #ffffff;' },
  { regex: /--navy-mid:\s*#[a-fA-F0-9]{6};/g, replacement: '--navy-mid: #fff0f5;' },
  { regex: /--navy-light:\s*#[a-fA-F0-9]{6};/g, replacement: '--navy-light: #ffe4e1;' },
  { regex: /--card-bg:\s*rgba\([^)]+\);/g, replacement: '--card-bg: rgba(255, 255, 255, 0.7);' },
  { regex: /--text:\s*#[a-fA-F0-9]{6};/g, replacement: '--text: #3d1b31;' },
  { regex: /--text-dim:\s*rgba\([^)]+\);/g, replacement: '--text-dim: rgba(61, 27, 49, 0.7);' },

  // Hardcoded white text that will become invisible on white bg
  { regex: /color:\s*#fff;/g, replacement: 'color: var(--text);' },

  // Hero title gradient fix (was starting with #fff which is invisible on white bg)
  { regex: /#fff\s*0%,\s*var\(--gold-light\)/g, replacement: 'var(--gold-dark) 0%, var(--gold-light)' },

  // Overlays and dark backgrounds used for contrast
  { regex: /rgba\(42,\s*8,\s*26,\s*0\.8\)/g, replacement: 'rgba(255, 255, 255, 0.85)' },
  { regex: /rgba\(10,\s*10,\s*26,\s*0\.8\)/g, replacement: 'rgba(255, 255, 255, 0.85)' }, // original dark overlay just in case

  // Confetti white color replacement so it's visible
  { regex: /'#fff'/g, replacement: "'#ff007f'" }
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
