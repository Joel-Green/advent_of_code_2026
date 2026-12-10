import { createReadStream, type PathLike } from "node:fs";
import { createInterface } from "node:readline";
import { fileURLToPath } from "node:url";

export async function* readFileByLine(day: string, filename: string) {

    const inputPath = fileURLToPath(
        new URL(`../../inputs/${day}/${filename}`, import.meta.url),
    );

    const input = createReadStream(inputPath, { encoding: "utf8" });
    const lines = createInterface({ input, crlfDelay: Infinity });

    try {
        for await (const line of lines) {
            yield line;
        }
    } catch (error) {
        console.error(error);
        console.error("ERROR READING FILE", inputPath, error);
    } finally {
        lines.close();
        input.close();
    }
}
