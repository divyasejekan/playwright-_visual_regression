# Playwright Visual Regression Setup

I have prepared a basic visual regression testing framework specifically tailored for a beginner using Javascript and Playwright. It targets the UN Women website (`https://unwomen.org/en`).

## 📁 Files Created:
1. `package.json`: Manages the project tools and testing scripts.
2. `playwright.config.js`: The central configuration file. It tells Playwright what browser to use and contains some settings specifically designed for visual tests.
3. `tests/visual.spec.js`: Your very first visual test script! 



## 🚀 Step-by-Step Guide to Visual Testing

A visual regression test works by taking a snapshot of a webpage, and then comparing that snapshot to an older "baseline" snapshot. 


### Step 1: Create the Baseline 📸
The very first time you run your test, Playwright won't have anything to compare the website against. You need to tell Playwright to take the "baseline" screenshot. 

Run this command in the terminal at the bottom of your screen:
```bash
npm run test:update
```
Playwright will navigate to the homepage, take a full-page snapshot, and place it in the `snapshots/` directory. **Take a look inside that directory** to see what it captured!


### Step 2: Run the Regression Test 🔍
Now that you have your baseline image, you can run the test anytime to see if the site has visually changed. 
```bash
npm run test
```
Playwright will go to the website again, take a new snapshot, and compare it against the baseline. 
- If everything looks the same, the test **passes**.
- If something changed (like a new news article, or the CSS broke), the test **fails**.


### Step 3: Review Failures and Update 🚨
If the test fails, Playwright gives you an easy way to see what broke! To see the visual differences, run:
```bash
npx playwright show-report
```
This opens an HTML page showing a side-by-side comparison.

Sometimes, a failure is actually expected (e.g., they updated the main banner image). In those situations, you just need to accept the new look. To do that, generate a new baseline by running Step 1 again (`npm run test:update`).


## 💡 Important Tips for the Future

### Adding New Pages to Test
You don't need to change any JavaScript code to test new pages! Just open the `urls.json` file in the root directory. It contains a list of all the pages Playwright will test. 

To add a new page (e.g., a "Take Action" page), add a new entry to the list like this:
```json
[
  ...
  {
    "name": "Take Action",
    "url": "/take-action"
  }
]
```

### Dynamic Elements
The UN Women website might have banners or dynamic components that change frequently on the homepage. If you find your tests failing constantly because of an expected dynamic element, you can "mask" it.

In your `tests/visual.spec.js` file, you'll see a commented-out option for `mask`. This tells Playwright to put a pink box over that element so it's ignored during comparison.
