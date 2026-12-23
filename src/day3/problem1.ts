import { readFileByLine } from "../utils/readfile.ts";

function checkSquareCount(
  matrix: string[][],
  topLeftX: number,
  topLeftY: number,
  size: number,
  sqrStr: string = "#",
) {
  if (
    matrix[topLeftY]?.[topLeftX] === sqrStr &&
    matrix[topLeftY]?.[topLeftX + size] === sqrStr &&
    matrix[topLeftY + size]?.[topLeftX] === sqrStr &&
    matrix[topLeftY + size]?.[topLeftX + size] === sqrStr
  ) {
    return 1;
  }
  return 0;
}

async function main() {
  console.log("day3 problem 1");

  let matrix: string[][] = [];

  for await (const line of readFileByLine("day3", "input.txt")) {
    matrix.push(line.split(""));
  }

  //  assume all lines are of equal length
  const y = matrix.length;
  if (matrix[0] === undefined) {
    throw "empty matrix";
  }
  const x = matrix[0].length;

  let square_count = 0;

  for (let i = 0; i < x; i++) {
    for (let j = 0; j < y; j++) {
      // looping through all sizes:
      for (let size = 1; size < x - i && size < y - j; size++) {
        // i might need to add -1 here
        if (checkSquareCount(matrix, i, j, size)) {
          square_count++;
        }
      }
    }
  }

  console.log("square_count:");
  console.log(square_count);
}

export default main;
