import { DeviceUtil } from "./native_library/DeviceUtil.js";
import { GeolocationUtil } from "./native_library/GeolocationUtil.js";
import { NetworkUtil } from "./native_library/NetworkUtil.js";
import { ScreenOrientation } from "./native_library/ScreenOrientationUtil.js";
import { VibrationUtil } from "./native_library/VibrationUtil.js";

document.addEventListener("deviceready", async () => {
  DeviceUtil.init();
  NetworkUtil.init();
  ScreenOrientation.init();
  await ScreenOrientation.lockPortrait();
  VibrationUtil.init();
  GeolocationUtil.init();

  const deviceCard = document.querySelector(".device__card");
  const networkCard = document.querySelector(".network__card");
  const vibrateCard = document.querySelector(".vibrate__card");
  const vibratePatternCard = document.querySelector(".vibrate__pattern__card");
  const geolocationCard = document.querySelector(".geolocation__card");

  deviceCard.addEventListener("click", () => toggleSection("device"));
  networkCard.addEventListener("click", () => toggleSection("network"));
  vibrateCard.addEventListener("click", () => toggleSection("vibrate"));
  vibratePatternCard.addEventListener("click", () =>
    toggleSection("vibratePattern")
  );
  geolocationCard.addEventListener("click", () => toggleSection("geolocation"));

  NetworkUtil.onOnline(() => {
    if (currentSection === "network") showNetworkInfo();
  });

  NetworkUtil.onOffline(() => {
    if (currentSection === "network") showNetworkInfo();
  });

  document.querySelector(".camera__card").addEventListener("click", () => {
    navigator.camera.getPicture(
      (imageURI) => {
        const infoDiv = document.querySelector(".info");
        // document.querySelector(".info").textContent = imageURI;
        infoDiv.innerHTML = "";
        const image = document.createElement("img");
        image.src = imageURI;
        image.width = "300";
        image.height = "300";
        image.alt = "An image from the camera";
        infoDiv.appendChild(image);

        infoDiv.style.display = "block";
        currentSection = "camera";
      },
      () => {
        document.querySelector(".info").textContent = "Some error occurred";
      },
      { quality: 70, destinationType: Camera.DestinationType.FILE_URI }
    );
  });
});

// Track which section is currently visible
let currentSection = null;

function toggleSection(type) {
  const infoDiv = document.querySelector(".info");

  if (currentSection === type) {
    // hide if same section clicked again
    infoDiv.innerHTML = "";
    infoDiv.style.display = "none";
    currentSection = null;
  } else {
    // show new section
    if (type === "device") {
      showDeviceInfo(infoDiv);
    } else if (type === "network") {
      showNetworkInfo(infoDiv);
    } else if (type === "vibrate") {
      showVibrateInfo(infoDiv);
    } else if (type === "vibratePattern") {
      showVibratePatternInfo(infoDiv);
    } else if (type === "geolocation") {
      showGeolocationInfo(infoDiv);
    }
    infoDiv.style.display = "block";
    currentSection = type;
  }
}

function showDeviceInfo(container) {
  const info = DeviceUtil.getInfo();

  container.innerHTML = `
    <p><strong>Cordova Version:</strong> ${info.cordova}</p>
    <p><strong>Model:</strong> ${info.model}</p>
    <p><strong>Platform:</strong> ${info.platform}</p>
    <p><strong>OS Version:</strong> ${info.version}</p>
    <p><strong>Manufacturer:</strong> ${info.manufacturer}</p>
    <p><strong>UUID:</strong> ${info.uuid}</p>
    <p><strong>Serial:</strong> ${info.serial}</p>
    <p><strong>Is Virtual:</strong> ${info.isVirtual ? "Yes" : "No"}</p>
  `;
}

function showNetworkInfo(container = document.querySelector(".info")) {
  container.innerHTML = `
    <p><strong>Connection Type:</strong> ${NetworkUtil.getConnectionType()}</p>
    <p><strong>Online:</strong> ${NetworkUtil.isOnline() ? "Yes" : "No"}</p>
  `;
}

function showVibrateInfo(container = document.querySelector(".info")) {
  VibrationUtil.vibrateTime(3000);
  container.innerHTML = `
    <p><strong>Vibration:</strong> Vibrating for 3 seconds</p>
  `;
}

function showVibratePatternInfo(container = document.querySelector(".info")) {
  VibrationUtil.vibratePattern([1000, 300, 1000]);
  container.innerHTML = `
    <p><strong>Vibration Pattern:</strong> 1s vibrate, 300ms pause, 1s vibrate</p>
  `;
}

async function showGeolocationInfo(
  container = document.querySelector(".info")
) {
  try {
    let pos,
      mode,
      note = "";

    container.innerHTML = "Loading Location Data...";

    try {
      // First attempt → high accuracy
      pos = await GeolocationUtil.getCurrentPosition("high");
      mode = "high";
    } catch (err) {
      console.warn("High accuracy failed, falling back:", err.message);
      // Fallback → low accuracy
      pos = await GeolocationUtil.getCurrentPosition("low");
      mode = "low";
      note = " (fallback)";
    }

    container.innerHTML = `
      <p><strong>Latitude (${mode}${note}):</strong> ${pos.coords.latitude}</p>
      <p><strong>Longitude (${mode}${note}):</strong> ${pos.coords.longitude}</p>
      <p><strong>Accuracy (${mode}${note}):</strong> ${pos.coords.accuracy} meters</p>
    `;
  } catch (err) {
    container.innerHTML = `<p><strong>Geolocation Error:</strong> ${err.message}</p>`;
    console.error("Geolocation error:", err);
  }
}
