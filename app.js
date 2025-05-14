// Converts a time string in hh:mm:ss format to total seconds
function parseTimeToSeconds(timeStr) {
  const parts = timeStr.split(":").map(Number);
  if (parts.length !== 3) return NaN;
  return parts[0] * 3600 + parts[1] * 60 + parts[2];
}

function getAccolade(power) {
  const accolades = [
    "Getting Started", "Warming Up", "Finding Your Stride", "Not Bad", "On the Board",
    "Picking Up Steam", "Breaking a Sweat", "Feeling the Flow", "Solid Effort", "Moving Up",
    "Gaining Momentum", "Steady Progress", "Locked In", "Strong Work", "Powering Through",
    "Charging Ahead", "Formidable Force", "Sharpened Steel", "Running Hot", "Explosive Energy",
    "One to Watch", "Storm Incoming", "Precision Machine", "Elite Engine", "Unstoppable Momentum",
    "Powerhouse", "Peak Mode", "Athletic Excellence", "Strength in Motion", "Top Gear",
    "Performance Beast", "Juggernaut", "Hero Mode Activated", "Iron Will", "Limitless",
    "Legendary", "Hall of Power", "Elite Among Elites", "Record-Breaker", "Apex Champion"
  ];
  const tier = Math.min(39, Math.floor(power / 100));
  return accolades[tier];
}

function formatDuration(seconds) {
  const days = Math.floor(seconds / 86400);
  seconds %= 86400;
  const hours = Math.floor(seconds / 3600);
  seconds %= 3600;
  const minutes = Math.floor(seconds / 60);
  seconds = Math.floor(seconds % 60);
  let str = '';
  if (days > 0) str += days + 'd ';
  if (hours > 0 || days > 0) str += hours + 'h ';
  if (minutes > 0 || hours > 0 || days > 0) str += minutes + 'm ';
  str += seconds + 's';
  return str.trim();
}

function pad2(n) {
  return n.toString().padStart(2, '0');
}

function normalizeTimeInput(timeStr) {
  const parts = timeStr.split(':').map(Number);
  if (parts.some(isNaN)) return '';
  let h = 0, m = 0, s = 0;
  if (parts.length === 3) {
    [h, m, s] = parts;
  } else if (parts.length === 2) {
    [m, s] = parts;
  } else if (parts.length === 1) {
    [s] = parts;
  } else {
    return '';
  }
  return `${pad2(h)}:${pad2(m)}:${pad2(s)}`;
}

function normalizePaceInput(paceStr) {
  const parts = paceStr.split(':').map(Number);
  if (parts.length !== 2 || parts.some(isNaN)) return '';
  return `${pad2(parts[0])}:${pad2(parts[1])}`;
}

function calculatePower() {
  const timeInput = document.getElementById("time");
  const normalizedTime = normalizeTimeInput(timeInput.value);
  if (normalizedTime) timeInput.value = normalizedTime;
  const weightLbs = parseFloat(document.getElementById("weight").value);
  const ftpMph = parseFloat(document.getElementById("ftp").value);
  const distanceMi = parseFloat(document.getElementById("distance").value);
  const elevationFt = parseFloat(document.getElementById("elevation").value);
  const time = parseTimeToSeconds(timeInput.value);
  if (isNaN(weightLbs) || isNaN(distanceMi) || isNaN(elevationFt) || isNaN(time)) {
    document.getElementById("output").innerHTML = "<p>Please enter valid inputs.</p>";
    return;
  }
  const weightKg = weightLbs * 0.453592;
  const distanceKm = distanceMi * 1.60934;
  const elevationM = elevationFt * 0.3048;
  const speedMph = distanceMi / (time / 3600);
  const speedMs = distanceKm * 1000 / time;
  const powerWatts = (weightKg * speedMs * 9.8) + (elevationM * weightKg * 9.8 / (distanceKm * 1000));
  const totalSeconds = time;
  const energyUsedWh = (powerWatts * totalSeconds) / 3600;
  const energyUsedKWh = energyUsedWh / 1000;
  const hourlyPowerKWh = powerWatts / 1000;
  const bitcoinProduced = energyUsedKWh / 155000;
  const accolade = getAccolade(powerWatts);
  let calculatedFtpMph = ftpMph;
  if (totalSeconds === 600 && distanceMi > 0) {
    calculatedFtpMph = (distanceMi / (totalSeconds / 3600));
  }
  let ftpZonesHtml = '';
  if (!isNaN(calculatedFtpMph) && calculatedFtpMph > 0) {
    const zones = [
      { name: 'Recovery', min: 0, max: 0.80, color: '#e0f7fa' },
      { name: 'Endurance', min: 0.80, max: 0.89, color: '#b2ebf2' },
      { name: 'Tempo', min: 0.89, max: 0.95, color: '#80deea' },
      { name: 'Threshold', min: 0.95, max: 1.05, color: '#4dd0e1' },
      { name: 'Interval', min: 1.05, max: 1.15, color: '#26c6da' },
      { name: 'Repetition', min: 1.15, max: 1.30, color: '#00bcd4' },
      { name: 'Sprint', min: 1.30, max: 2.00, color: '#0097a7' }
    ];
    const userSpeed = speedMph;
    let userZone = null;
    ftpZonesHtml = `<tr><td colspan='2' style='background:#f5f5f5;text-align:center;'><strong>Training Zones (by % FTP)</strong></td></tr>`;
    zones.forEach(zone => {
      const min = (calculatedFtpMph * zone.min).toFixed(2);
      const max = (calculatedFtpMph * zone.max).toFixed(2);
      const inZone = userSpeed >= min && userSpeed < max;
      if (inZone) userZone = zone.name;
      ftpZonesHtml += `<tr style='background:${inZone ? '#ffe082' : zone.color};'><td>${zone.name} (${(zone.min*100).toFixed(0)}-${(zone.max*100).toFixed(0)}% FTP)</td><td>${min} - ${max} mph</td></tr>`;
    });
    if (userZone) {
      ftpZonesHtml += `<tr><td colspan='2' style='background:#fffde7;'><strong>Your speed (${userSpeed.toFixed(2)} mph) is in the <span style='color:#ff9800;'>${userZone}</span> zone.</strong></td></tr>`;
    } else {
      ftpZonesHtml += `<tr><td colspan='2' style='background:#fffde7;'><strong>Your speed (${userSpeed.toFixed(2)} mph) is above all standard zones.</strong></td></tr>`;
    }
  }
  document.getElementById("output").innerHTML = `
    <table style="border-collapse:collapse;width:auto;max-width:100%;">
      <tbody>
        <tr><td style='padding:4px 12px;border:1px solid #ccc;'><strong>Speed</strong></td><td style='padding:4px 12px;border:1px solid #ccc;'>${speedMph.toFixed(2)} mph</td></tr>
        <tr><td style='padding:4px 12px;border:1px solid #ccc;'><strong>Pace</strong></td><td style='padding:4px 12px;border:1px solid #ccc;'>${(Math.floor(3600/speedMph/60))}:${(Math.round(3600/speedMph%60)).toString().padStart(2,'0')} per mile</td></tr>
        <tr><td style='padding:4px 12px;border:1px solid #ccc;'><strong>Run Power (average)</strong></td><td style='padding:4px 12px;border:1px solid #ccc;'>${powerWatts.toFixed(1)} W</td></tr>
        <tr><td style='padding:4px 12px;border:1px solid #ccc;'><strong>Total Watts Produced</strong></td><td style='padding:4px 12px;border:1px solid #ccc;'>${powerWatts.toFixed(1)} W</td></tr>
        <tr><td style='padding:4px 12px;border:1px solid #ccc;'><strong>Hourly Power Output</strong></td><td style='padding:4px 12px;border:1px solid #ccc;'>${hourlyPowerKWh.toFixed(4)} kWh/hour</td></tr>
        <tr><td style='padding:4px 12px;border:1px solid #ccc;'><strong>Bitcoin Mined</strong></td><td style='padding:4px 12px;border:1px solid #ccc;'>${bitcoinProduced.toExponential(6)} BTC</td></tr>
        <tr><td style='padding:4px 12px;border:1px solid #ccc;'><strong>Estimated Value of Mined Bitcoin</strong></td><td style='padding:4px 12px;border:1px solid #ccc;'>Unable to fetch current price</td></tr>
        <tr><td style='padding:4px 12px;border:1px solid #ccc;'><strong>Accolade</strong></td><td style='padding:4px 12px;border:1px solid #ccc;'>${accolade}</td></tr>
        ${ftpZonesHtml}
      </tbody>
    </table>`;
  fetch('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd')
    .then(response => {
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response.json();
    })
    .then(data => {
      const btcPrice = data.bitcoin.usd;
      const usdValue = bitcoinProduced * btcPrice;
      document.getElementById("output").innerHTML = `
        <table style="border-collapse:collapse;width:auto;max-width:100%;">
          <tbody>
            <tr><td style='padding:4px 12px;border:1px solid #ccc;'><strong>Speed</strong></td><td style='padding:4px 12px;border:1px solid #ccc;'>${speedMph.toFixed(2)} mph</td></tr>
            <tr><td style='padding:4px 12px;border:1px solid #ccc;'><strong>Pace</strong></td><td style='padding:4px 12px;border:1px solid #ccc;'>${(Math.floor(3600/speedMph/60))}:${(Math.round(3600/speedMph%60)).toString().padStart(2,'0')} per mile</td></tr>
            <tr><td style='padding:4px 12px;border:1px solid #ccc;'><strong>Run Power (average)</strong></td><td style='padding:4px 12px;border:1px solid #ccc;'>${powerWatts.toFixed(1)} W</td></tr>
            <tr><td style='padding:4px 12px;border:1px solid #ccc;'><strong>Total Watts Produced</strong></td><td style='padding:4px 12px;border:1px solid #ccc;'>${powerWatts.toFixed(1)} W</td></tr>
            <tr><td style='padding:4px 12px;border:1px solid #ccc;'><strong>Hourly Power Output</strong></td><td style='padding:4px 12px;border:1px solid #ccc;'>${hourlyPowerKWh.toFixed(4)} kWh/hour</td></tr>
            <tr><td style='padding:4px 12px;border:1px solid #ccc;'><strong>Bitcoin Mined</strong></td><td style='padding:4px 12px;border:1px solid #ccc;'>${bitcoinProduced.toExponential(6)} BTC</td></tr>
            <tr><td style='padding:4px 12px;border:1px solid #ccc;'><strong>Estimated Value of Mined Bitcoin</strong></td><td style='padding:4px 12px;border:1px solid #ccc;'>$${usdValue.toFixed(2)} USD</td></tr>
            <tr><td style='padding:4px 12px;border:1px solid #ccc;'><strong>Accolade</strong></td><td style='padding:4px 12px;border:1px solid #ccc;'>${accolade}</td></tr>
            ${ftpZonesHtml}
          </tbody>
        </table>`;
    })
    .catch(error => {
      console.error('Error fetching Bitcoin price:', error);
    });
}

function toggleUnits() {
  const unit = document.getElementById('unitToggle').value;
  document.querySelector('label[for="weight"]').innerHTML = unit === 'imperial' ? 'Weight (lbs):' : 'Weight (kg):';
  document.getElementById('weight').placeholder = unit === 'imperial' ? 'e.g. 150' : 'e.g. 68';
  document.querySelector('label[for="distance"]').innerHTML = unit === 'imperial' ? 'Distance (miles):' : 'Distance (km):';
  document.getElementById('distance').placeholder = unit === 'imperial' ? 'e.g. 1' : 'e.g. 1.6';
  document.querySelector('label[for="elevation"]').innerHTML = unit === 'imperial' ? 'Elevation Gain (feet):' : 'Elevation Gain (meters):';
  document.getElementById('elevation').placeholder = unit === 'imperial' ? 'e.g. 100' : 'e.g. 30';
  document.querySelector('label[for="cycleWeight"]').innerHTML = unit === 'imperial' ? 'Rider Weight (lbs):' : 'Rider Weight (kg):';
  document.getElementById('cycleWeight').placeholder = unit === 'imperial' ? 'e.g. 154' : 'e.g. 70';
  document.querySelector('label[for="bikeWeight"]').innerHTML = unit === 'imperial' ? 'Bike + Gear Weight (lbs):' : 'Bike + Gear Weight (kg):';
  document.getElementById('bikeWeight').placeholder = unit === 'imperial' ? 'e.g. 18' : 'e.g. 8';
  document.querySelector('label[for="cycleSpeed"]').innerHTML = unit === 'imperial' ? 'Speed (mph):' : 'Speed (km/h):';
  document.getElementById('cycleSpeed').placeholder = unit === 'imperial' ? 'e.g. 22' : 'e.g. 35';
  document.querySelector('label[for="cycleElevation"]').innerHTML = unit === 'imperial' ? 'Elevation (feet above sea level):' : 'Elevation (meters above sea level):';
  document.getElementById('cycleElevation').placeholder = unit === 'imperial' ? 'e.g. 1000' : 'e.g. 300';
  document.querySelector('label[for="swimWeight"]').innerHTML = unit === 'imperial' ? 'Body Weight (lbs, optional):' : 'Body Weight (kg, optional):';
  document.getElementById('swimWeight').placeholder = unit === 'imperial' ? 'e.g. 154' : 'e.g. 70';
}

function toggleCalculator() {
  var select = document.getElementById('calculatorSelect');
  var runSection = document.getElementById('runSection');
  var vbtSection = document.getElementById('vbtSection');
  var ftpSection = document.getElementById('ftpSection');
  var cyclingSection = document.getElementById('cyclingSection');
  var swimSection = document.getElementById('swimSection');
  var runFtpEstSection = document.getElementById('runFtpEstSection');
  runSection.classList.add('hidden');
  vbtSection.classList.add('hidden');
  ftpSection.classList.add('hidden');
  cyclingSection.classList.add('hidden');
  swimSection.classList.add('hidden');
  runFtpEstSection.classList.add('hidden');
  if (select.value === 'run') runSection.classList.remove('hidden');
  else if (select.value === 'vbt') vbtSection.classList.remove('hidden');
  else if (select.value === 'ftp') ftpSection.classList.remove('hidden');
  else if (select.value === 'cycling') cyclingSection.classList.remove('hidden');
  else if (select.value === 'swim') swimSection.classList.remove('hidden');
  else if (select.value === 'runftpest') runFtpEstSection.classList.remove('hidden');
}

document.addEventListener('DOMContentLoaded', function() {
  const timeField = document.getElementById('time');
  if (timeField) maskTimeInput(timeField, 'hhmmss');
  const runFtpEstTime = document.getElementById('runFtpEstTime');
  if (runFtpEstTime) maskTimeInput(runFtpEstTime, 'hhmmss');
  const swimTime = document.getElementById('swimTime');
  if (swimTime) maskTimeInput(swimTime, 'mmss');
  if (typeof toggleCalculator === 'function') toggleCalculator();
  if (typeof toggleUnits === 'function') toggleUnits();
});
