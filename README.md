# PowerCalculator

[![Playwright Test Report](https://raw.githubusercontent.com/<your-username>/<your-repo>/main/playwright-report/summary.png)](playwright-report/index.html)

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

## How to update the Playwright test summary image

After running your Playwright tests, you can automatically generate a summary screenshot for the README with:

```sh
npx playwright test
node playwright-report-screenshot.js
```

This will update `playwright-report/summary.png` with a snapshot of the latest test report.

---

For more details, see the code in `app.js`.
