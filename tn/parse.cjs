const fs = require('fs');

const raw = fs.readFileSync('raw_colleges.txt', 'utf8');

// Extract all 4 digit codes and their proceeding text up to the next 4 digit code pattern.
// We know codes are \d{4} usually preceded by the index.
const lines = raw.split('\n').map(l => l.trim()).filter(l => l.length > 0);

const colleges = [];
let currentCode = null;
let currentNameFragments = [];

for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  
  // Try to match standard "Index Code Name Page" on a single line
  const inlineMatch = line.match(/^\d+[A-Z]?\s+(\d{4})\s+(.+)$/);
  if (inlineMatch) {
    if (currentCode) {
      // push previous
      let name = currentNameFragments.join(' ').replace(/\s+\d+$/, '').trim();
      colleges.push({ code: currentCode, name });
    }
    currentCode = inlineMatch[1];
    currentNameFragments = [inlineMatch[2]];
    continue;
  }

  // Try to match lone 4 digit code
  const codeMatch = line.match(/^(\d{4})$/);
  if (codeMatch) {
    if (currentCode) {
      let name = currentNameFragments.join(' ').replace(/\s+\d+$/, '').trim();
      colleges.push({ code: currentCode, name });
      currentNameFragments = [];
    } else if (currentNameFragments.length > 0) {
      currentNameFragments = [];
    }
    currentCode = codeMatch[1];
    continue;
  }

  // Skip isolated indices like "1", "2", "256A" on their own lines
  if (/^\d+[A-Z]?$/.test(line)) {
    continue;
  }

  // General text
  if (currentCode) {
    currentNameFragments.push(line);
  }
}

// push last
if (currentCode) {
  let name = currentNameFragments.join(' ').replace(/\s+\d+$/, '').trim();
  colleges.push({ code: currentCode, name });
}

// Ensure the directory exists
if (!fs.existsSync('src/data')){
    fs.mkdirSync('src/data');
}

fs.writeFileSync('src/data/colleges.js', `export const colleges = ${JSON.stringify(colleges, null, 2)};\n`);
console.log(`Parsed ${colleges.length} colleges.`);
