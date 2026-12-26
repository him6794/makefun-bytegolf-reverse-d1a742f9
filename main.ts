const nodeFs = require("node:fs");

// Reverse every line of the input text, code point by code point.
// The line feed is the only line ending; a trailing line feed does
// not start a new line, and every output line is written with one.

const sourceDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const destinationDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const jobFile = nodeFs.readdirSync(sourceDir).find((name) => name.endsWith(".in"));
const jobPath = `${sourceDir}/${jobFile}`;
const answerPath = `${destinationDir}/${jobFile.slice(0, -3)}.out`;

const payload = nodeFs.readFileSync(jobPath, "utf8");
const segments = payload.split("\n");
if (payload.endsWith("\n")) {
  segments.pop();
}
const flipSegment = (segment) => [...segment].reverse().join("");
const flipped = segments.map(flipSegment).join("\n");
nodeFs.mkdirSync(destinationDir, { recursive: true });
nodeFs.writeFileSync(answerPath, payload === "" ? "" : flipped + "\n");
