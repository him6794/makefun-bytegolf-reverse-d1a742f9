const fs = require('fs');

const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

const inputName = fs.readdirSync(inputDir).find(name => name.endsWith('.in'));
const inputPath = `${inputDir}/${inputName}`;
const outputPath = `${outputDir}/${inputName.slice(0, -3)}.out`;

const text = fs.readFileSync(inputPath, 'utf8');
const lines = text.split('\n');
if (text.endsWith('\n')) {
  lines.pop();
}
const reversed = lines
  .map(line => [...line].reverse().join(''))
  .join('\n');
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(outputPath, text === '' ? '' : reversed + '\n');
