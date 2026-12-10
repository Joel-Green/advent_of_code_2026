import { readFileByLine } from "../utils/readfile.js";

async function main() {
    let obj: Record<string, number> = {};

    for await (const line of readFileByLine("day1", "input.txt")) {
        console.log(line);
        if (!line) {
            continue;
        }
        if (obj[line]) {
            obj[line]++;
        } else {
            obj[line] = 1;
        }
    }

    let arr = Object.keys(obj)
        .map((el) => ({ key: el, value: obj[el] ?? 0 }))
        .toSorted((a, b) => a.value - b.value) // least
        .filter((el, index) => index < 3);

    console.log("arr", arr);
    console.log(
        "answer",
        arr.reduce((final, el) => final * Number(el.key), 1),
    );
}

export default main;
