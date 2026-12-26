const fs = require('fs');
const path = 'data/blog.json';

let s = fs.readFileSync(path, 'utf8');

// Build the characters we need without putting them in string literals
// (avoids Windows CMD quoting issues with backslashes and quotes)
const BS = String.fromCharCode(92); // backslash
const Q  = String.fromCharCode(34); // double quote

// Bug pattern: ...build-career-without-degree-india/">   (quote NOT escaped)
// Fix pattern: ...build-career-without-degree-india\">   (quote escaped)
const bad  = 'build-career-without-degree-india/' + Q + '>';
const good = 'build-career-without-degree-india' + BS + Q + '>';

let count = 0;
while (s.includes(bad)) {
  s = s.replace(bad, good);
  count++;
}

fs.writeFileSync(path, s);
console.log('Replaced', count, 'occurrence(s).');

// Validate
try {
  JSON.parse(fs.readFileSync(path, 'utf8'));
  console.log('✅ JSON is valid');
} catch (e) {
  console.log('❌ Still invalid:', e.message);
}