const networkSelect = document.getElementById("network");
const locationSelect = document.getElementById("location");
const weatherSelect = document.getElementById("weather");

const distanceSlider = document.getElementById("distance");
const usersSlider = document.getElementById("users");

const distanceValue = document.getElementById("distanceValue");
const usersValue = document.getElementById("usersValue");

const signalNumber = document.getElementById("signalNumber");
const signalStatus = document.getElementById("signalStatus");

const speed = document.getElementById("speed");
const latency = document.getElementById("latency");
const stability = document.getElementById("stability");
const streaming = document.getElementById("streaming");

const summary = document.getElementById("summary");

const bars = document.querySelectorAll(".bar");

const simulateBtn = document.getElementById("simulateBtn");

const networks = {
  MTN: 90,
  Airtel: 75,
  Glo: 80,
  "9mobile": 70,
};

const locations = {
  Urban: 10,
  Suburban: 0,
  Rural: -15,
  Underground: -30,
  Mountain: -20,
};

const weatherEffects = {
  Sunny: 0,
  Rainy: -10,
  Stormy: -20,
  Foggy: -5,
};

function updateSliderValues() {
  distanceValue.textContent = distanceSlider.value;
  usersValue.textContent = usersSlider.value;
}

function calculateSignal() {

  const networkStrength = networks[networkSelect.value];

  const locationEffect = locations[locationSelect.value];

  const weatherEffect = weatherEffects[weatherSelect.value];

  const distancePenalty = distanceSlider.value * 4;

  const congestionPenalty = usersSlider.value / 30;

  let signal =
    networkStrength +
    locationEffect +
    weatherEffect -
    distancePenalty -
    congestionPenalty;

  if (signal > 100) {
    signal = 100;
  }

  if (signal < 0) {
    signal = 0;
  }

  signal = Math.round(signal);

  return signal;
}

function getSignalLevel(signal) {

  if (signal >= 80) {
    return {
      text: "Excellent",
      bars: 5,
    };
  }

  if (signal >= 60) {
    return {
      text: "Strong",
      bars: 4,
    };
  }

  if (signal >= 40) {
    return {
      text: "Moderate",
      bars: 3,
    };
  }

  if (signal >= 20) {
    return {
      text: "Weak",
      bars: 2,
    };
  }

  return {
    text: "Poor",
    bars: 1,
  };
}

function simulateSignal() {

  const signal = calculateSignal();

  const status = getSignalLevel(signal);

  signalNumber.textContent = signal;

  signalStatus.textContent = status.text;

  bars.forEach((bar) => {
    bar.classList.remove("active");
  });

  for (let i = 0; i < status.bars; i++) {
    bars[i].classList.add("active");
  }

  speed.textContent = signal * 2 + " Mbps";

  latency.textContent = 120 - signal + " ms";

  stability.textContent = signal + "%";

  if (signal >= 70) {
    streaming.textContent = "4K";
  }

  else if (signal >= 40) {
    streaming.textContent = "HD";
  }

  else {
    streaming.textContent = "SD";
  }

  summary.innerHTML = `
    You are using <strong>${networkSelect.value}</strong>
    in a <strong>${locationSelect.value}</strong> area,
    during <strong>${weatherSelect.value}</strong> weather,
    about <strong>${distanceSlider.value} km</strong>
    from the nearest tower with
    <strong>${usersSlider.value}</strong> users connected.
  `;
}

updateSliderValues();

simulateSignal();

distanceSlider.addEventListener("input", updateSliderValues);

usersSlider.addEventListener("input", updateSliderValues);

simulateBtn.addEventListener("click", simulateSignal);