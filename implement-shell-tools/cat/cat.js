import { program } from "commander";
import process from "node:process";
import { promises as fs } from "node:fs";

program
  .name("cat")
  .description("Prints file contents with optional line numbering")
  .option("-b", "number non-empty lines")
  .argument("<files...>", "Files to print");

program.parse();

const opts = program.opts();
const files = program.args;

if (files.length < 1) {
  console.error("Please specify one or more files.");
  process.exit(1);
}

async function printFileContent(filename) {
  try {
    const content = await fs.readFile(filename, "utf-8");
    const lines = content.split("\n");

    if (opts.b) {
      let lineNumber = 1;
      for (const line of lines) {
        if (line.trim() !== "") {
          console.log(`${lineNumber.toString().padStart(6, " ")}\t${line}`);
          lineNumber++;
        } else {
          console.log("");
        }
      }
    } else {
      process.stdout.write(content);
    }
  } catch {
    console.error(`Could not read file: ${filename}`);
  }
}

(async () => {
  for (const file of files) {
    await printFileContent(file);
  }
})();
