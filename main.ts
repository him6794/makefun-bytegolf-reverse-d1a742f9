const fs = require('fs');

const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

const inputFile = fs.readdirSync(inputDir).find(name => name.endsWith('.in'));
const inputFilePath = `${inputDir}/${inputFile}`;
const outputFilePath = `${outputDir}/${inputFile.slice(0, -3)}.out`;

const text = fs.readFileSync(inputFilePath, 'utf8');
const lines = text.split('\n');
if (text.endsWith('\n')) {
  lines.pop();
}
const reversed = lines
  .map(line => [...line].reverse().join(''))
  .join('\n');
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(outputFilePath, text === '' ? '' : reversed + '\n');
