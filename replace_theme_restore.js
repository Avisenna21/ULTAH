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
  // Restore CSS Variables
  { regex: /--gold:\s*#[a-fA-F0-9]{6};/g, replacement: '--gold: #f0a500;' },
  { regex: /--gold-light:\s*#[a-fA-F0-9]{6};/g, replacement: '--gold-light: #ffd166;' },
  { regex: /--gold-dark:\s*#[a-fA-F0-9]{6};/g, replacement: '--gold-dark: #c07800;' },
  
  { regex: /--purple:\s*#[a-fA-F0-9]{6};/g, replacement: '--purple: #9b59b6;' },
  { regex: /--purple-light:\s*#[a-fA-F0-9]{6};/g, replacement: '--purple-light: #c39bd3;' },
  
  { regex: /--navy:\s*#[a-fA-F0-9]{6};/g, replacement: '--navy: #0a0a1a;' },
  { regex: /--navy-mid:\s*#[a-fA-F0-9]{6};/g, replacement: '--navy-mid: #12122a;' },
  { regex: /--navy-light:\s*#[a-fA-F0-9]{6};/g, replacement: '--navy-light: #1a1a3a;' },
  
  { regex: /--card-bg:\s*rgba\([^)]+\);/g, replacement: '--card-bg: rgba(255, 255, 255, 0.04);' },
  { regex: /--border:\s*rgba\([^)]+\);/g, replacement: '--border: rgba(240, 165, 0, 0.25);' },
  { regex: /--text:\s*#[a-fA-F0-9]{6};/g, replacement: '--text: #f0e6d3;' },
  { regex: /--text-dim:\s*rgba\([^)]+\);/g, replacement: '--text-dim: rgba(240, 230, 211, 0.6);' },

  // Restore hardcoded text colors and gradients
  { regex: /color:\s*var\(--text\);/g, replacement: 'color: #fff;' },
  { regex: /var\(--gold-dark\)\s*0%,\s*var\(--gold-light\)/g, replacement: '#fff 0%, var(--gold-light)' },

  // Restore dark overlays
  { regex: /rgba\(255,\s*255,\s*255,\s*0\.85\)/g, replacement: 'rgba(10,10,26,0.8)' },

  // Restore RGB shadows and gradients
  { regex: /255,\s*75,\s*139/g, replacement: '240, 165, 0' },
  { regex: /0,\s*180,\s*216/g, replacement: '155, 89, 182' },
  { regex: /194,\s*24,\s*91/g, replacement: '155, 89, 182' },

  // Restore Confetti and Particles in JS
  { regex: /const colors = \[.*?\];/g, replacement: "const colors = ['#f0a500','#ffd166','#9b59b6','#c39bd3','#fff','#ff6b9d','#48dbfb'];" },
  { regex: /color:\s*Math.random\(\)\s*>\s*0\.5\s*\?\s*'[^']+'\s*:\s*'[^']+'/g, replacement: "color: Math.random() > 0.5 ? '#f0a500' : '#9b59b6'" }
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
