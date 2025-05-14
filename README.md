# PowerCalculator

PowerCalculator is a web-based tool for calculating running and cycling power, energy output, and related metrics. It provides detailed feedback and training zone analysis based on user input.

## Features

- **Time Parsing & Normalization**: Accepts time in `hh:mm:ss`, `mm:ss`, or `ss` formats and normalizes input for calculations.
- **Unit Toggle**: Switch between imperial and metric units for all relevant fields (weight, distance, elevation, etc.).
- **Run Power Calculation**: Calculates average running power (in watts) based on weight, distance, elevation, and time.
- **Speed & Pace Calculation**: Displays calculated speed (mph) and pace (min:sec per mile).
- **FTP (Functional Threshold Power) Zones**: Computes and displays training zones based on user or calculated FTP, highlighting the user's current zone.
- **Accolades**: Assigns a motivational accolade based on calculated power output.
- **Bitcoin Mining Estimate**: Estimates the amount of Bitcoin that could be mined with the energy produced, and fetches the current value in USD using the CoinGecko API.
- **Dynamic UI**: Shows/hides calculator sections based on user selection (running, cycling, swimming, etc.).
- **Input Masking**: Ensures time fields are entered in the correct format.

## How It Works

1. **Input Fields**: Enter your weight, distance, elevation gain, and time. Optionally, provide FTP for more accurate training zones.
2. **Calculation**: Click the calculate button. The app computes power, speed, pace, FTP zones, and more.
3. **Results Table**: View a detailed table with all calculated metrics, including a live Bitcoin value estimate.
4. **Unit Toggle**: Use the unit toggle to switch between imperial and metric units.
5. **Section Toggle**: Select the type of calculation (run, cycling, swim, etc.) to show the relevant input fields.

## Technologies Used

- JavaScript (vanilla, no frameworks)
- HTML/CSS
- CoinGecko API (for live Bitcoin price)

## Usage

Open `index.html` in your browser. No build or server required.

---

For more details, see the code in `app.js`.
