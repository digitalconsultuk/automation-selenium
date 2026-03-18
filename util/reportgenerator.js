// import { Transform } from 'node:stream';
// const customReporter = new Transform({
//  writableObjectMode: true,
//  transform(event, encoding, callback) {
//    switch (event.type) {
//      case 'test:start':
//        callback(null, `Test started: ${event.data.name}\n`);
//        break;
//      case 'test:pass':
//        callback(null, `✔ Test passed: ${event.data.name}\n`);
//        break;
//      case 'test:fail':
//        callback(null, `✖ Test failed: ${event.data.name}\n`);
//        break;
//      default:
//        callback();
//    }
//  },
// });
// export default customReporter;

// gemini transformer
import { GoogleGenAI, ThinkingLevel } from "@google/genai";
import path from "node:path";
import * as files from "node:fs/promises";
import process from "node:process";

// The client gets the API key from the environment variable `GEMINI_API_KEY`.
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});
export async function read_reporter_file() {
  const path_to_file = path.relative(process.cwd(), "../report/report.html");
  const xmlFormat = await files.readFile(path_to_file, { encoding: "utf-8" });
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Using semantic html tags and responsive embedded css propeties, convert the xml report format ${xmlFormat} to html report for dashboard view`,
    config: {
      thinkingConfig: {
        thinkingLevel: ThinkingLevel.MINIMAL,
      },
    },
  });
  //console.log(response.text);
  await files.writeFile(path_to_file, response.text, { encoding: "utf-8" });
}
await read_reporter_file();

// const RunReport = async () => {
//   try {
//     console.log(process.argv[2].split('=')[1]);
//     // chdir
//     const arg = process.argv.find(a => a.startsWith('--dir='));
//     if (arg) {
//       const dirPath = arg.split('=')[1];
//       if (dirPath) {
//         process.chdir(dirPath);
        
//       }
//     }
//   } catch (error) {
//     console.log(error.message);
//   }
// };
// RunReport();

//read_reporter_file();