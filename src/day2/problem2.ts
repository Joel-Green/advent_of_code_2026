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

function longestOrder(initLetter: (typeof path)[number] = "r") {
    let finalPath = [initLetter];
    let currentLetter = initLetter;
    let localPath = path.split("").filter((el) => el && el !== initLetter);

    while (localPath.length) {
        let nextLetter = "";
        let lengthToNextLetter = 0;
        for (let i = 0; i < localPath.length; i++) {
            let tempDist = distance(currentLetter, localPath[i]!);
            if (tempDist > lengthToNextLetter) {
                lengthToNextLetter = tempDist;
                nextLetter = localPath[i]!;
            }
        }
        finalPath.push(nextLetter);
        localPath = localPath.filter((el) => el !== nextLetter);
    }
    return finalPath;
}

async function main() {
    console.log("day2 problem 2");
    let waypoints = "r";
    for await (const line of readFileByLine("day2", "input.txt")) {
        waypoints = waypoints + line;
    }
    const obj: Record<(typeof path)[number], number> = {
        r: 0,
        o: 0,
        y: 0,
        g: 0,
        b: 0,
        v: 0,
    };
    let tempwaypointArr = waypoints.split("").filter((el) => el);
    tempwaypointArr.forEach((el) => obj[el]!++);

    let longestOrderArr = longestOrder();

    let waypointArr: string[] = [];
    longestOrderArr.forEach((el) => {
        if (obj[el]) {
            waypointArr.push(...el.repeat(obj[el]).split(""));
        }
    });

    let finalDistance = 0;

    for (let i = 0; i < waypointArr.length - 1; i++) {
        finalDistance =
            finalDistance + distance(waypointArr[i]!, waypointArr[i + 1]!); // this can be optimized further
    }
    console.log("answer: ", finalDistance);
}

export default main;
