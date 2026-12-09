import fs from "node:fs";
import path from "node:path";

/**
 * Checks at build/request time whether a real resume PDF exists in public/.
 * Prevents rendering broken 404 download links when no PDF is supplied.
 */
export function hasResumeFile(fileName = "resume.pdf"): boolean {
  try {
    const filePath = path.join(process.cwd(), "public", fileName);
    return fs.existsSync(filePath);
  } catch {
    return false;
  }
}
