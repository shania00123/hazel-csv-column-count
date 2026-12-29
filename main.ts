import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const name = readdirSync(inputDir)[0];
const data = readFileSync(inputDir + "/" + name);

// One pass over the raw bytes implementing the brief's scanner to the
// letter: a double-quote toggles the quoted flag wherever it stands,
// except that a doubled double-quote inside quotes is one literal quote
// and leaves the flag on; a comma outside quotes starts a new field.
// Only the comma, the double-quote and the line feed bytes matter, so
// no decoding is needed and every other byte is inert. Each line starts
// with the flag off and one field, so an empty line counts one.
const counts: string[] = [];
let fields = 1;
let quoted = false;

for (let i = 0; i < data.length; i++) {
    const byte = data[i];
    if (byte === 10) {
        counts.push(String(fields));
        fields = 1;
        quoted = false;
    } else if (byte === 34) {
        if (quoted && data[i + 1] === 34) {
            i++;
        } else {
            quoted = quoted ? false : true;
        }
    } else if (byte === 44 && !quoted) {
        fields += 1;
    }
}

writeFileSync(
    outputDir + "/" + name.replace(/\.in$/, ".out"),
    counts.join("\n") + "\n"
);
