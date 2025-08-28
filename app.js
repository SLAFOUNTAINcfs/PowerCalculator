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

function getTimeFromFields(prefix) {
  const h = parseInt(document.getElementById(prefix + 'H')?.value || 0, 10);
  const m = parseInt(document.getElementById(prefix + 'M')?.value || 0, 10);
  const s = parseInt(document.getElementById(prefix + 'S')?.value || 0, 10);
  return h * 3600 + m * 60 + s;
}

function getPaceFromFields(prefix) {
  const m = parseInt(document.getElementById(prefix + 'M')?.value || 0, 10);
  const s = parseInt(document.getElementById(prefix + 'S')?.value || 0, 10);
  return m * 60 + s;
}

function calculatePower() {
  const weightLbs = parseFloat(document.getElementById("weight").value);
  const ftpInput = parseFloat(document.getElementById("ftp").value);
  const distanceInput = parseFloat(document.getElementById("distance").value);
  const elevationInput = parseFloat(document.getElementById("elevation").value);
  const unit = document.getElementById('unitToggle')?.value || 'imperial';
  let weight, distance, elevation, ftp, speed, speedDisplay, paceDisplay, distanceUnit, elevationUnit, speedUnit, paceUnit;
  if (unit === 'imperial') {
    weight = weightLbs;
    distance = distanceInput;
    elevation = elevationInput;
    ftp = ftpInput;
    speedUnit = 'mph';
    paceUnit = 'per mile';
    distanceUnit = 'miles';
    elevationUnit = 'feet';
    speed = distance / (getTimeFromFields('time') / 3600);
    speedDisplay = speed.toFixed(2) + ' mph';
    paceDisplay = `${(Math.floor(3600/speed/60))}:${(Math.round(3600/speed%60)).toString().padStart(2,'0')} per mile`;
  } else {
    weight = weightLbs * 0.453592;
    distance = distanceInput * 1.60934;
    elevation = elevationInput * 0.3048;
    ftp = ftpInput * 1.60934;
    speedUnit = 'km/h';
    paceUnit = 'per km';
    distanceUnit = 'km';
    elevationUnit = 'meters';
    speed = distance / (getTimeFromFields('time') / 3600);
    speedDisplay = speed.toFixed(2) + ' km/h';
    paceDisplay = `${(Math.floor(3600/speed/60))}:${(Math.round(3600/speed%60)).toString().padStart(2,'0')} per km`;
  }
  const time = getTimeFromFields('time');
  document.getElementById("output").innerHTML = "<p>Calculating...</p>";
  if (isNaN(weightLbs) || isNaN(distanceInput) || isNaN(elevationInput) || isNaN(time) || time === 0) {
    document.getElementById("output").innerHTML = "<p>Please enter valid inputs.</p>";
    return;
  }
  const weightKg = weightLbs * 0.453592;
  const distanceKm = distanceInput * 1.60934;
  const elevationM = elevationInput * 0.3048;
  const speedMph = distanceInput / (time / 3600);
  const speedMs = distanceKm * 1000 / time;
  const powerWatts = (weightKg * speedMs * 9.8) + (elevationM * weightKg * 9.8 / (distanceKm * 1000));
  const totalSeconds = time;
  const energyUsedWh = (powerWatts * totalSeconds) / 3600;
  const energyUsedKWh = energyUsedWh / 1000;
  const hourlyPowerKWh = powerWatts / 1000;
  const bitcoinProduced = energyUsedKWh / 155000;
  const accolade = getAccolade(powerWatts);
  let calculatedFtp = ftp;
  if (totalSeconds === 600 && distanceInput > 0) {
    calculatedFtp = unit === 'imperial' ? (distanceInput / (totalSeconds / 3600)) : ((distanceInput * 1.60934) / (totalSeconds / 3600));
  }
  let ftpZonesHtml = '';
  if (!isNaN(calculatedFtp) && calculatedFtp > 0) {
    const zones = [
      { name: 'Active Recovery', min: 0, max: 0.55, color: '#e0f7fa' },
      { name: 'Endurance', min: 0.55, max: 0.75, color: '#b2ebf2' },
      { name: 'Tempo', min: 0.75, max: 0.90, color: '#80deea' },
      { name: 'Sweet Spot/Threshold', min: 0.90, max: 1.05, color: '#4dd0e1' },
      { name: 'VO2 Max', min: 1.05, max: 1.20, color: '#26c6da' },
      { name: 'Anaerobic Capacity', min: 1.20, max: 1.50, color: '#00bcd4' },
      { name: 'Neuromuscular Power', min: 1.50, max: 10, color: '#0097a7' }
    ];
    const userSpeed = speed;
    let userZone = null;
    let userZoneIndex = null;
    let belowAll = false, aboveAll = false;
    ftpZonesHtml = `<tr><td colspan='2' style='background:#f5f5f5;text-align:center;'><strong>Running FTP Training Zones</strong></td></tr>`;
    zones.forEach((zone, i) => {
      const min = (calculatedFtp * zone.min).toFixed(2);
      const max = (calculatedFtp * zone.max).toFixed(2);
      const inZone = userSpeed >= min && userSpeed < max;
      let rowStyle = zone.color;
      if (inZone) { userZone = zone.name; userZoneIndex = i; rowStyle = '#ffe082'; }
      // If below all, highlight first row
      if (belowAll && i === 0) { rowStyle = '#ffcccb'; }
      // If above all, highlight last row
      if (aboveAll && i === zones.length-1) { rowStyle = '#ffcccb'; }
      ftpZonesHtml += `<tr style='background:${rowStyle};'><td>${zone.name} (${(zone.min*100).toFixed(0)}-${(zone.max*100).toFixed(0)}% FTP)</td><td>${min} - ${max} ${speedUnit}</td></tr>`;
    });
    if (userZone) {
      ftpZonesHtml += `<tr><td colspan='2' style='background:#fffde7;'><strong>Your speed (${userSpeed.toFixed(2)} ${speedUnit}) is in the <span style='color:#ff9800;'>${userZone}</span> zone.</strong></td></tr>`;
    } else if (belowAll) {
      ftpZonesHtml += `<tr><td colspan='2' style='background:#fffde7;'><strong><span style='color:#d32f2f;'>Healing is a slow process, even slower if you are not a slow ride slow!</span>.</strong></td></tr>`;
    } else if (aboveAll) {
      ftpZonesHtml += `<tr><td colspan='2' style='background:#fffde7;'><strong>Your speed (${userSpeed.toFixed(2)} ${speedUnit}) is <span style='color:#d32f2f;'>SLOW DOWN!, This is well outside your current FTP zones</span>.</strong></td></tr>`;
    }
  }
  const heckYeahCount = Math.floor(energyUsedWh / 100);
  document.getElementById("output").innerHTML = `
    <table style="border-collapse:collapse;width:auto;max-width:100%;">
      <tbody>
        <tr><td style='padding:4px 12px;border:1px solid #ccc;'><strong>Speed</strong></td><td style='padding:4px 12px;border:1px solid #ccc;'>${speedDisplay}</td></tr>
        <tr><td style='padding:4px 12px;border:1px solid #ccc;'><strong>Pace</strong></td><td style='padding:4px 12px;border:1px solid #ccc;'>${paceDisplay}</td></tr>
        <tr><td style='padding:4px 12px;border:1px solid #ccc;'><strong>Run Power (average)</strong></td><td style='padding:4px 12px;border:1px solid #ccc;'>${powerWatts.toFixed(1)} W</td></tr>
        <tr><td style='padding:4px 12px;border:1px solid #ccc;'><strong>Total Energy Produced</strong></td><td style='padding:4px 12px;border:1px solid #ccc;'>${energyUsedWh.toFixed(2)} Wh</td></tr>
        <tr><td style='padding:4px 12px;border:1px solid #ccc;'><strong>Hourly Power Output</strong></td><td style='padding:4px 12px;border:1px solid #ccc;'>${hourlyPowerKWh.toFixed(4)} kWh/hour</td></tr>
        <tr><td style='padding:4px 12px;border:1px solid #ccc;'><strong>Bitcoin Mined</strong></td><td style='padding:4px 12px;border:1px solid #ccc;'>${bitcoinProduced.toExponential(6)} BTC</td></tr>
        <tr><td style='padding:4px 12px;border:1px solid #ccc;'><strong>Estimated Value of Mined Bitcoin</strong></td><td style='padding:4px 12px;border:1px solid #ccc;'>Unable to fetch current price</td></tr>
        <tr><td style='padding:4px 12px;border:1px solid #ccc;'><strong>Accolade</strong></td><td style='padding:4px 12px;border:1px solid #ccc;'>${accolade}</td></tr>
        <tr><td style='padding:4px 12px;border:1px solid #ccc;'><strong>Well deserved HECK YEAHS!</strong></td><td style='padding:4px 12px;border:1px solid #ccc;'>${heckYeahCount}</td></tr>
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
      const btcPrice = (data && data.bitcoin && typeof data.bitcoin.usd === 'number') ? data.bitcoin.usd : null;
      const usdValue = btcPrice !== null ? bitcoinProduced * btcPrice : null;
      document.getElementById("output").innerHTML = `
        <table style="border-collapse:collapse;width:auto;max-width:100%;">
          <tbody>
            <tr><td style='padding:4px 12px;border:1px solid #ccc;'><strong>Speed</strong></td><td style='padding:4px 12px;border:1px solid #ccc;'>${speedDisplay}</td></tr>
            <tr><td style='padding:4px 12px;border:1px solid #ccc;'><strong>Pace</strong></td><td style='padding:4px 12px;border:1px solid #ccc;'>${paceDisplay}</td></tr>
            <tr><td style='padding:4px 12px;border:1px solid #ccc;'><strong>Run Power (average)</strong></td><td style='padding:4px 12px;border:1px solid #ccc;'>${powerWatts.toFixed(1)} W</td></tr>
            <tr><td style='padding:4px 12px;border:1px solid #ccc;'><strong>Total Energy Produced</strong></td><td style='padding:4px 12px;border:1px solid #ccc;'>${energyUsedWh.toFixed(2)} Wh</td></tr>
            <tr><td style='padding:4px 12px;border:1px solid #ccc;'><strong>Hourly Power Output</strong></td><td style='padding:4px 12px;border:1px solid #ccc;'>${hourlyPowerKWh.toFixed(4)} kWh/hour</td></tr>
            <tr><td style='padding:4px 12px;border:1px solid #ccc;'><strong>Bitcoin Mined</strong></td><td style='padding:4px 12px;border:1px solid #ccc;'>${bitcoinProduced.toExponential(6)} BTC</td></tr>
            <tr><td style='padding:4px 12px;border:1px solid #ccc;'><strong>Estimated Value of Mined Bitcoin</strong></td><td style='padding:4px 12px;border:1px solid #ccc;'>${usdValue !== null ? ('$' + usdValue.toFixed(2) + ' USD') : 'Unable to fetch current price'}</td></tr>
            <tr><td style='padding:4px 12px;border:1px solid #ccc;'><strong>Accolade</strong></td><td style='padding:4px 12px;border:1px solid #ccc;'>${accolade}</td></tr>
            <tr><td style='padding:4px 12px;border:1px solid #ccc;'><strong>Well deserved HECK YEAHS!</strong></td><td style='padding:4px 12px;border:1px solid #ccc;'>${heckYeahCount}</td></tr>
            ${ftpZonesHtml}
          </tbody>
        </table>`;
    })
    .catch(error => {
      // Show error in the output if price fetch fails, but keep the rest of the table
      document.getElementById("output").innerHTML = `
        <table style="border-collapse:collapse;width:auto;max-width:100%;">
          <tbody>
            <tr><td style='padding:4px 12px;border:1px solid #ccc;'><strong>Speed</strong></td><td style='padding:4px 12px;border:1px solid #ccc;'>${speedDisplay}</td></tr>
            <tr><td style='padding:4px 12px;border:1px solid #ccc;'><strong>Pace</strong></td><td style='padding:4px 12px;border:1px solid #ccc;'>${paceDisplay}</td></tr>
            <tr><td style='padding:4px 12px;border:1px solid #ccc;'><strong>Run Power (average)</strong></td><td style='padding:4px 12px;border:1px solid #ccc;'>${powerWatts.toFixed(1)} W</td></tr>
            <tr><td style='padding:4px 12px;border:1px solid #ccc;'><strong>Total Energy Produced</strong></td><td style='padding:4px 12px;border:1px solid #ccc;'>${energyUsedWh.toFixed(2)} Wh</td></tr>
            <tr><td style='padding:4px 12px;border:1px solid #ccc;'><strong>Hourly Power Output</strong></td><td style='padding:4px 12px;border:1px solid #ccc;'>${hourlyPowerKWh.toFixed(4)} kWh/hour</td></tr>
            <tr><td style='padding:4px 12px;border:1px solid #ccc;'><strong>Bitcoin Mined</strong></td><td style='padding:4px 12px;border:1px solid #ccc;'>${bitcoinProduced.toExponential(6)} BTC</td></tr>
            <tr><td style='padding:4px 12px;border:1px solid #ccc;'><strong>Estimated Value of Mined Bitcoin</strong></td><td style='padding:4px 12px;border:1px solid #ccc;'>Unable to fetch current price</td></tr>
            <tr><td style='padding:4px 12px;border:1px solid #ccc;'><strong>Accolade</strong></td><td style='padding:4px 12px;border:1px solid #ccc;'>${accolade}</td></tr>
            <tr><td style='padding:4px 12px;border:1px solid #ccc;'><strong>Well deserved HECK YEAHS!</strong></td><td style='padding:4px 12px;border:1px solid #ccc;'>${heckYeahCount}</td></tr>
            ${ftpZonesHtml}
          </tbody>
        </table>`;
      console.error('Error fetching Bitcoin price:', error);
    });
}

function calculateFtpRun() {
  // Use average pace fields only (distance is always 1 mile for FTP pace)
  const paceSeconds = getPaceFromFields('ftpRunPace');
  if (isNaN(paceSeconds) || paceSeconds === 0) {
    document.getElementById("ftpCalcOutput").innerHTML = "<p>Please enter valid inputs.</p>";
    return;
  }
  // Detect unit system
  const unit = document.getElementById('unitToggle')?.value || 'imperial';
  let ftp;
  let unitLabel;
  if (unit === 'imperial') {
    // FTP pace in mph = 3600 / paceSeconds
    ftp = 3600 / paceSeconds;
    unitLabel = 'mph';
  } else {
    // FTP pace in km/h = 3600 / paceSeconds * 1.60934
    ftp = (3600 / paceSeconds) * 1.60934;
    unitLabel = 'km/h';
  }
  document.getElementById("ftpCalcOutput").innerHTML = `<p><strong>Estimated Running FTP:</strong> ${ftp.toFixed(2)} ${unitLabel}</p>`;
}

function calculateCyclingPower() {
  const unit = document.getElementById('unitToggle')?.value || 'imperial';
  let weight = parseFloat(document.getElementById("cycleWeight").value);
  let bikeWeight = parseFloat(document.getElementById("bikeWeight").value);
  let distance = parseFloat(document.getElementById("cycleDistance").value);
  const slope = parseFloat(document.getElementById("cycleSlope").value);
  const wind = parseFloat(document.getElementById("cycleWind").value);
  const elevation = parseFloat(document.getElementById("cycleElevation").value);
  const timeMin = parseFloat(document.getElementById("cycleTime").value);
  if ([weight, bikeWeight, distance, slope, wind, elevation, timeMin].some(isNaN) || timeMin === 0) {
    document.getElementById("cyclingOutput").innerHTML = "<p>Please enter valid inputs.</p>";
    return;
  }
  if (unit === 'imperial') {
    weight = weight * 0.453592;
    bikeWeight = bikeWeight * 0.453592;
    distance = distance * 1.60934; // miles to km
  }
  const timeH = timeMin / 60;
  const avgSpeedKmh = distance / timeH;
  const avgSpeedMph = avgSpeedKmh / 1.60934;
  const totalWeight = weight + bikeWeight;
  const power = totalWeight * avgSpeedKmh * (1 + slope/100) * 0.2;
  let ftp = parseFloat(document.getElementById("ftpCycling60")?.value);
  if (isNaN(ftp)) {
    ftp = parseFloat(document.getElementById("ftpCycling20")?.value);
    if (!isNaN(ftp)) ftp = ftp * 0.95;
  }
  const zones = [
    { name: 'Active Recovery', min: 0, max: 0.55, color: '#e0f7fa' },
    { name: 'Endurance', min: 0.55, max: 0.75, color: '#b2ebf2' },
    { name: 'Tempo', min: 0.76, max: 0.90, color: '#80deea' },
    { name: 'Threshold', min: 0.91, max: 1.05, color: '#4dd0e1' },
    { name: 'VO2 Max', min: 1.06, max: 1.20, color: '#26c6da' },
    { name: 'Anaerobic Capacity', min: 1.21, max: 1.50, color: '#00bcd4' },
    { name: 'Neuromuscular Power', min: 1.51, max: 10, color: '#0097a7' }
  ];
  let userZone = null;
  let userZoneIndex = null;
  let belowAll = false, aboveAll = false;
  let ftpZonesHtml = `<tr><td colspan='4' style='background:#f5f5f5;text-align:center;'><strong>Cycling FTP Training Zones</strong></td></tr>`;
  ftpZonesHtml += `<tr><th>Zone</th><th>Power Range (W)</th><th>Speed Range (${unit === 'imperial' ? 'mph' : 'km/h'})</th><th>Your Value</th></tr>`;
  if (!isNaN(ftp) && ftp > 0) {
    // Find if user is below all or above all zones
    const minWAll = (ftp * zones[0].min);
    const maxWAll = (ftp * zones[zones.length-1].max);
    if (power < minWAll) belowAll = true;
    if (power >= maxWAll) aboveAll = true;
  }
  zones.forEach((zone, i) => {
    let minW = '', maxW = '', minSpeed = '', maxSpeed = '', userVal = '', rowStyle = zone.color;
    if (!isNaN(ftp) && ftp > 0) {
      minW = (ftp * zone.min).toFixed(0);
      maxW = (ftp * zone.max).toFixed(0);
      const minSpeedKmh = avgSpeedKmh * (zone.min || 0.01); // avoid 0
      const maxSpeedKmh = avgSpeedKmh * zone.max;
      minSpeed = unit === 'imperial' ? (minSpeedKmh / 1.60934).toFixed(1) : minSpeedKmh.toFixed(1);
      maxSpeed = unit === 'imperial' ? (maxSpeedKmh / 1.60934).toFixed(1) : maxSpeedKmh.toFixed(1);
      const userPower = power;
      const inZone = userPower >= minW && userPower < maxW;
      if (inZone) { userZone = zone.name; userZoneIndex = i; rowStyle = '#ffe082'; }
      // If below all, highlight first row
      if (belowAll && i === 0) { rowStyle = '#ffcccb'; userVal = `<span style='color:#d32f2f;'>Below all zones</span>`; }
      // If above all, highlight last row
      if (aboveAll && i === zones.length-1) { rowStyle = '#ffcccb'; userVal = `<span style='color:#d32f2f;'>Above all zones</span>`; }
      if (inZone) userVal = `<span style='color:#ff9800;'>${userPower.toFixed(1)} W, ${unit === 'imperial' ? avgSpeedMph.toFixed(1) + ' mph' : avgSpeedKmh.toFixed(1) + ' km/h'}</span>`;
      ftpZonesHtml += `<tr style='background:${rowStyle};'><td>${zone.name} (${(zone.min*100).toFixed(0)}-${(zone.max*100).toFixed(0)}% FTP)</td><td>${minW} - ${maxW}</td><td>${minSpeed} - ${maxSpeed}</td><td>${userVal}</td></tr>`;
    } else {
      userVal = `${power.toFixed(1)} W, ${unit === 'imperial' ? avgSpeedMph.toFixed(1) + ' mph' : avgSpeedKmh.toFixed(1) + ' km/h'}`;
      ftpZonesHtml += `<tr style='background:${rowStyle};'><td>${zone.name} (${(zone.min*100).toFixed(0)}-${(zone.max*100).toFixed(0)}% FTP)</td><td>—</td><td>—</td><td>${userVal}</td></tr>`;
    }
  });
  // Calculate userSpeed and speedUnit for summary
  const userSpeed = unit === 'imperial' ? avgSpeedMph : avgSpeedKmh;
  const speedUnit = unit === 'imperial' ? 'mph' : 'km/h';
  if (!isNaN(ftp) && ftp > 0) {
    if (userZone) {
      ftpZonesHtml += `<tr><td colspan='4' style='background:#fffde7;'><strong>Your speed (${userSpeed.toFixed(2)} ${speedUnit}) is in the <span style='color:#ff9800;'>${userZone}</span> zone.</strong></td></tr>`;
    } else if (belowAll) {
      ftpZonesHtml += `<tr><td colspan='4' style='background:#fffde7;'><strong><span style='color:#d32f2f;'>Healing is a slow process, even slower if you are not cannot handle being passed by others!</span></strong></td></tr>`;
    } else if (aboveAll) {
      ftpZonesHtml += `<tr><td colspan='4' style='background:#fffde7;'><strong><span style='color:#d32f2f;'>${userSpeed.toFixed(2)} ${speedUnit} is too fast! This is well outside your current FTP zones.</span></strong></td></tr>`;
    }
  }
  document.getElementById("cyclingOutput").innerHTML = `<p><strong>Estimated Cycling Power:</strong> ${power.toFixed(1)} W<br><strong>Average Speed:</strong> ${unit === 'imperial' ? avgSpeedMph.toFixed(1) + ' mph' : avgSpeedKmh.toFixed(1) + ' km/h'}</p><table style='border-collapse:collapse;width:auto;max-width:100%;margin-top:12px;'><tbody>${ftpZonesHtml}</tbody></table>`;
}

function calculateFtpCycling20() {
  const ftp20 = parseFloat(document.getElementById("ftpCycling20").value);
  if (isNaN(ftp20)) {
    document.getElementById("cyclingOutput").innerHTML = "<p>Please enter valid inputs.</p>";
    return;
  }
  const ftp = ftp20 * 0.95;
  document.getElementById("cyclingOutput").innerHTML = `<p><strong>Cycling FTP (20-min):</strong> ${ftp.toFixed(1)} W</p>`;
}

function calculateFtpCycling60() {
  const ftp60 = parseFloat(document.getElementById("ftpCycling60").value);
  if (isNaN(ftp60)) {
    document.getElementById("cyclingOutput").innerHTML = "<p>Please enter valid inputs.</p>";
    return;
  }
  document.getElementById("cyclingOutput").innerHTML = `<p><strong>Cycling FTP (45–60 min):</strong> ${ftp60.toFixed(1)} W</p>`;
}

function calculateFtpSwim30() {
  const dist = parseFloat(document.getElementById("ftpSwim30").value);
  if (isNaN(dist)) {
    document.getElementById("swimOutput").innerHTML = "<p>Please enter valid inputs.</p>";
    return;
  }
  // FTP = distance (meters) / 30 min (m/s)
  const ftp = dist / (30 * 60);
  document.getElementById("swimOutput").innerHTML = `<p><strong>Swimming FTP (30-min):</strong> ${ftp.toFixed(2)} m/s</p>`;
}

function calculateFtpSwim60() {
  const dist = parseFloat(document.getElementById("ftpSwim60").value);
  if (isNaN(dist)) {
    document.getElementById("swimOutput").innerHTML = "<p>Please enter valid inputs.</p>";
    return;
  }
  // FTP = distance (meters) / 60 min (m/s)
  const ftp = dist / (60 * 60);
  document.getElementById("swimOutput").innerHTML = `<p><strong>Swimming FTP (60-min):</strong> ${ftp.toFixed(2)} m/s</p>`;
}

function calculateSwimPower() {
  const distance = parseFloat(document.getElementById("swimDistance").value);
  const time = getPaceFromFields('swimTime');
  if (isNaN(distance) || isNaN(time) || time === 0) {
    document.getElementById("swimOutput").innerHTML = "<p>Please enter valid inputs.</p>";
    return;
  }
  // Simple swim power estimate (not physics-accurate)
  const speed = distance / time; // meters per second
  const powerWatts = speed * 2.5; // arbitrary multiplier for demo
  const accolade = getAccolade(powerWatts);
  document.getElementById("swimOutput").innerHTML = `
    <p><strong>Estimated Power (Swim):</strong> ${powerWatts.toFixed(1)} W</p>
    <p><strong>Accolade:</strong> ${accolade}</p>
  `;
}

function estimateRunFtpFromAnyDistance() {
  const distance = parseFloat(document.getElementById("runFtpEstDistance").value);
  const time = getTimeFromFields('runFtpEstTime');
  if (isNaN(distance) || isNaN(time) || time === 0) {
    document.getElementById("runFtpEstOutput").innerHTML = "<p>Please enter valid inputs.</p>";
    return;
  }
  // Detect unit system
  const unit = document.getElementById('unitToggle')?.value || 'imperial';
  let speed;
  let estimatedFtp;
  let unitLabel;
  if (unit === 'imperial') {
    // speed in mph
    speed = distance / (time / 3600);
    estimatedFtp = speed * 0.9;
    unitLabel = 'mph';
  } else {
    // speed in km/h
    speed = (distance * 1.60934) / (time / 3600);
    estimatedFtp = speed * 0.9;
    unitLabel = 'km/h';
  }
  const accolade = getAccolade(estimatedFtp);
  document.getElementById("runFtpEstOutput").innerHTML = `
    <p><strong>Estimated FTP (Any Distance):</strong> ${estimatedFtp.toFixed(1)} ${unitLabel}</p>
    <p><strong>Accolade:</strong> ${accolade}</p>
  `;
}

function calculateVBT() {
  const unit = document.getElementById('unitToggle')?.value || 'imperial';
  let load = parseFloat(document.getElementById("vbtLoad").value);
  let distance = parseFloat(document.getElementById("vbtDistance").value);
  let time = parseFloat(document.getElementById("vbtTime").value);
  let contactTime = parseFloat(document.getElementById("contactTime").value);
  let strideDistance = parseFloat(document.getElementById("strideDistance").value);
  let loadUnit = 'lbs', distanceUnit = 'feet', strideUnit = 'yards';
  if (unit === 'metric') {
    // Convert to metric
    load = load * 0.453592; // lbs to kg
    distance = distance * 0.3048; // feet to meters
    strideDistance = strideDistance * 0.9144; // yards to meters
    loadUnit = 'kg';
    distanceUnit = 'meters';
    strideUnit = 'meters';
  }
  if ([load, distance, time, contactTime, strideDistance].some(isNaN) || time === 0) {
    document.getElementById("vbtOutput").innerHTML = "<p>Please enter valid inputs.</p>";
    return;
  }
  // Simple power calculation: Power = (Force x Distance) / Time
  // Force = mass * g (g = 9.8 m/s^2)
  const force = load * 9.8;
  const power = (force * distance) / time;
  document.getElementById("vbtOutput").innerHTML = `<p><strong>Estimated VBT Power:</strong> ${power.toFixed(1)} W</p>
    <p><strong>Inputs:</strong> Load: ${load.toFixed(2)} ${loadUnit}, Displacement: ${distance.toFixed(2)} ${distanceUnit}, Time: ${time} s, Stride: ${strideDistance.toFixed(2)} ${strideUnit}</p>`;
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
  var cyclingSection = document.getElementById('cyclingSection');
  var swimSection = document.getElementById('swimSection');
  var runFtpEstSection = document.getElementById('runFtpEstSection');
  // Hide all
  if (runSection) runSection.classList.add('hidden');
  if (vbtSection) vbtSection.classList.add('hidden');
  if (cyclingSection) cyclingSection.classList.add('hidden');
  if (swimSection) swimSection.classList.add('hidden');
  if (runFtpEstSection) runFtpEstSection.classList.add('hidden');
  // Show selected
  if (select && select.value === 'run' && runSection) runSection.classList.remove('hidden');
  else if (select && select.value === 'vbt' && vbtSection) vbtSection.classList.remove('hidden');
  else if (select && select.value === 'cycling' && cyclingSection) cyclingSection.classList.remove('hidden');
  else if (select && select.value === 'swim' && swimSection) swimSection.classList.remove('hidden');
  else if (select && select.value === 'runftpest' && runFtpEstSection) runFtpEstSection.classList.remove('hidden');
}

document.addEventListener('DOMContentLoaded', function() {
  if (typeof toggleCalculator === 'function') toggleCalculator();
  if (typeof toggleUnits === 'function') toggleUnits();
  // Show the default calculator section on load
  var select = document.getElementById('calculatorSelect');
  if (select) {
    var event = new Event('change');
    select.dispatchEvent(event);
  }
});
