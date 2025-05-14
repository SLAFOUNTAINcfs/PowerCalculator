# PowerCalculator

## Test Results

**Automated UI tests are run with [Playwright](https://playwright.dev/).**

- 📊 **Test Summary Preview:**
  
  ![Playwright Test Report Preview](playwright-report/summary.png)

- 📝 **Full Interactive Report:**
  
  [Click here to view the full Playwright test report](playwright-report/index.html)

**How to use this report:**

- The image above shows a summary of the latest automated UI test run.
- Click the link to open the full interactive report in your browser. You can see which tests passed or failed, step-by-step details, and screenshots for each test.
- No coding or HTML knowledge is required—just open the link and browse!

---

PowerCalculator is a web-based tool for calculating running and cycling power, energy output, and related metrics. It provides detailed feedback and training zone analysis based on user input.

## Features

- **Multiple Calculators**: Toggle between different calculators for running power, FTP, cycling power, and run FTP estimation from any distance.
- **Unit Toggle**: Switch between imperial and metric units for all relevant fields (weight, distance, elevation, etc.).
- **Running Power Calculator**: Enter weight, run FTP (mph), distance, elevation gain, and time to calculate:
  - Speed (mph)
  - Pace (min:sec per mile)
  - Average run power (watts)
  - Total watts produced
  - Hourly power output (kWh/hour)
  - Bitcoin mined and estimated value (live from CoinGecko)
  - Motivational accolade based on power
  - FTP training zones with your current zone highlighted
- **FTP Calculator**: Enter your best 20-minute or 45–60 minute power (watts) to calculate your cycling FTP.
- **Cycling Power Calculator**: Estimate cycling power output based on:
  - Rider weight, bike + gear weight
  - Speed, slope, surface type, riding position, wind speed, elevation, chain condition
  - Ride time
- **Estimate Run FTP (Any Distance)**: Enter any run distance and time to estimate your Functional Threshold Pace (FTP).
- **Dynamic UI**: Shows/hides calculator sections based on user selection.
- **Input Masking**: Ensures time fields are entered in the correct format.

## How It Works

1. **Select Calculator**: Choose the type of calculation (run, FTP, cycling, estimate run FTP) from the dropdown.
2. **Input Fields**: Enter the required values for the selected calculator. Fields and units update dynamically based on your selection and unit toggle.
3. **Calculation**: Click the relevant calculate button. The app computes and displays all relevant metrics and results.
4. **Results Table**: View a detailed table with all calculated metrics, including a live Bitcoin value estimate and training zones.

## Technologies Used

- JavaScript (vanilla, no frameworks)
- HTML/CSS
- CoinGecko API (for live Bitcoin price)

## Usage

Open `index.html` in your browser. No build or server required.

---

For more details, see the code in `app.js`.
