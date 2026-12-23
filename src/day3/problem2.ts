import { readFileByLine } from "../utils/readfile.ts";

function giveSquareCount(
  matrix: string[][],
  topLeftX: number,
  topLeftY: number,
  size: number,
  sqrStr: string = "#",
) {
  let rootCorner = matrix[topLeftY]?.[topLeftX];
  if (rootCorner !== sqrStr) {
    return 0;
  }

  let count = 0;
  for (let rotation = 0; rotation < size; rotation++) {
    let line1 = size - rotation;
    let line2 = size - line1;

    if (
      matrix[topLeftY + line2]?.[topLeftX + line1] === sqrStr &&
      matrix[topLeftY + line2 + line1]?.[topLeftX + line1 - line2] === sqrStr &&
      matrix[topLeftY + line1]?.[topLeftX - line2] === sqrStr
    ) {
      count++;
    }
  }

  return count;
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
      for (let size = 1; size < x && size < y; size++) {
        square_count = square_count + giveSquareCount(matrix, i, j, size);
      }
    }
  }

  console.log("square_count:");
  console.log(square_count);
}

export default main;
