==================
1. `npm install selenium-webdriver` (" for installing dependencies")

2. Download chrome browser executable from `https://storage.googleapis.com/chrome-for-testing-public/145.0.7632.76/win64/chromedriver-win64.zip`

3. `https://nodejs.org/api/test.html` for framework development
4. Advanced: Generating HTML Reports
The built-in "Spec" reporter is just text. If you want a visual file (like an HTML dashboard) to share with a team, the native runner doesn't do this out of the box yet. You would typically use a tool like C8 for coverage or Mocha with an HTML reporter:

To get an HTML report using Mocha:

Install the reporter: npm install --save-dev mochawesome

Run it: npx mocha --reporter mochawesome

This creates a mochawesome-report folder with a full webpage of your specs.
Command Flag --> nodejs reporter
Save to file,--test-reporter-destination=filename.txt
Show on screen,--test-reporter-destination=stdout
Save Error logs,--test-reporter-destination=stderr
"test:start": "node --test --test-reporter=tap --test-reporter-destination=report.xhtml",


const addContext = require('mochawesome/addContext');

describe('Home Page Tests', function () {
  afterEach(function () {
    if (this.currentTest.state === 'failed') {
      // This attaches the screenshot path to the Mochawesome JSON
      addContext(this, '../snapshot/picture_file.png');
    }
  });
});
"test1":"mocha --reporter mochawesome --reporter-options reportDir=reports, reportFilename=report ./tests/**.test.js"
 "posttest": "npx mochawesome-merge ./mochawesome-report/.jsons/*.json > merged-report.json && npx marge merged-report.json"