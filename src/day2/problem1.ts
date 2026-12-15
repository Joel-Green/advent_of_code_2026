import { readFileByLine } from "../utils/readfile.js";

const path = "roygbv" as const;
const pathArr = path.split("");

function distance(startLetter: string, endLetter: string) {
    if (!path.includes(startLetter) || !path.includes(endLetter)) {
        throw new Error(
            `Waypoint not found startLetter:"${startLetter}" endLetter:"${endLetter}"`,
        );
    }
    const startIndex = pathArr.indexOf(startLetter);
    let endIndex = pathArr.indexOf(endLetter);
    if (endIndex <= startIndex) {
        endIndex = endIndex + path.length;
    }
    return endIndex - startIndex;
}

async function main() {
    console.log("day2 problem 1");
    let waypoints = "r";
    for await (const line of readFileByLine("day2", "input.txt")) {
        waypoints = waypoints + line;
    }
    let waypointArr = waypoints.split("").filter((el) => el);
    let finalDistance = 0;

    for (let i = 0; i < waypointArr.length - 1; i++) {
        finalDistance =
            finalDistance + distance(waypointArr[i]!, waypointArr[i + 1]!);
    }
    console.log("answer: ", finalDistance);
}

export default main;
