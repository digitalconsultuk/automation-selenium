import { mkdirSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import path from 'path';

export const Save_Snap_Shot = async (fileName, screenshotData) => {
  try {
    const __dirname = path.dirname(fileURLToPath(import.meta.url));
    const projectFolder = path.resolve(__dirname, "../snapshot");
    // 2. Ensure the folder exists (don't rely on the return value of mkdirSync)
    mkdirSync(projectFolder, { recursive: true });
    // 3. Validation: Ensure fileName and screenshotData actually exist
    if (!fileName || !screenshotData) {
      throw new Error("Missing fileName or screenshotData");
    }
    // 4. Construct the full file path string
    const filePath = path.join(projectFolder, `${fileName}.png`);
    // 5. Write the file (using 'base64' encoding for Selenium strings)
    writeFileSync(filePath, screenshotData, 'base64');
    console.log(`Successfully saved: ${filePath}`);
    return filePath;
  } catch (err) {
    // This is where your "path must be string" error was caught
    console.error("Error saving snapshot:", err.message);
  }
};