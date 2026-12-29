
console.log("Welcome to LUX NOVA!");

const simulation = document.getElementById("simulation");

if (simulation) {
  simulation.innerHTML = `
    <h2>Experience Smart Lighting.</h2>
    <p>Control our simulated smart street lighting system.</p>

    <div class="demo-panel">
      <h3 id="light-status">NIGHT MODE: LIGHTS DIM</h3>
      <p id="light-description">
        No movement detected. Lights are using dim brightness.
      </p>

      <button id="day-button">Day Mode</button>
      <button id="night-button">Night Mode</button>
      <button id="motion-button">Simulate Movement</button>

      <p id="lamp-state">Streetlights: DIM</p>
    </div>
  `;

  let isNight = true;
  let hasMovement = false;

  const updateLights = () => {
    const status = document.getElementById("light-status");
    const description = document.getElementById("light-description");
    const lamp = document.getElementById("lamp-state");

    if (!isNight) {
      status.textContent = "DAY MODE: LIGHTS OFF";
      description.textContent = "Natural daylight detected.";
      lamp.textContent = "Streetlights: OFF";
    } else if (hasMovement) {
      status.textContent = "MOVEMENT DETECTED!";
      description.textContent = "Lights are glowing brightly.";
      lamp.textContent = "Streetlights: BRIGHT";
    } else {
      status.textContent = "NIGHT MODE: LIGHTS DIM";
      description.textContent = "No movement detected. Lights are dim.";
      lamp.textContent = "Streetlights: DIM";
    }
  };

  document.getElementById("day-button").onclick = () => {
    isNight = false;
    hasMovement = false;
    updateLights();
  };

  document.getElementById("night-button").onclick = () => {
    isNight = true;
    hasMovement = false;
    updateLights();
  };

  document.getElementById("motion-button").onclick = () => {
    if (isNight) {
      hasMovement = !hasMovement;
      updateLights();
    }
  };

  updateLights();
}
