import {
  DeviceUtil,
  CameraUtil,
  GeolocationUtil,
  NetworkUtil,
  ScreenOrientation,
  VibrationUtil,
  GpsCameraUtil,
  GpsGalleryUtil,
  PhoneBookUtil,
  initAllUtils,
} from "./native_library/index.js";

// Routing system
let currentRoute = "device";

function initRouting() {
  const navButtons = document.querySelectorAll(".nav-btn");
  const pages = document.querySelectorAll(".page");

  navButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const route = btn.dataset.route;
      switchRoute(route);
    });
  });
}

function switchRoute(route) {
  // Update active nav button
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.classList.remove("active");
  });
  document.querySelector(`[data-route="${route}"]`).classList.add("active");

  // Update active page
  document.querySelectorAll(".page").forEach((page) => {
    page.classList.remove("active");
  });
  document.getElementById(`${route}-page`).classList.add("active");

  currentRoute = route;

  // Hide info section when switching routes
  const infoDiv = document.querySelector(".info");
  infoDiv.innerHTML = "";
  infoDiv.style.display = "none";
}

function addEventListenerSafely(element, event, handler) {
  if (element) {
    element.addEventListener(event, handler);
    console.log(`Event listener added to: ${element.className}`);
  } else {
    console.error(`Element not found: ${element}`);
  }
}

document.addEventListener("deviceready", async () => {
  await initAllUtils();

  // Initialize routing
  initRouting();
  PhoneBookUtil.init();

  // Get all card elements with null checks
  const deviceCard = document.querySelector(".device__card");
  const networkCard = document.querySelector(".network__card");
  const vibrateCard = document.querySelector(".vibrate__card");
  const vibratePatternCard = document.querySelector(".vibrate__pattern__card");
  const geolocationCard = document.querySelector(".geolocation__card");
  const cameraFileCard = document.querySelector(".camera__file__card");
  const cameraBase64Card = document.querySelector(".camera__base64__card");

  const galleryFileCard = document.querySelector(".gallery__file__card");
  const galleryBase64Card = document.querySelector(".gallery__base64__card");

  const gpsCameraFileCard = document.querySelector(".gpscamera__file__card");
  const gpsCameraBase64Card = document.querySelector(
    ".gpscamera__base64__card"
  );

  const gpsGalleryFileCard = document.querySelector(".gpsgallery__file__card");
  const gpsGalleryBase64Card = document.querySelector(
    ".gpsgallery__base64__card"
  );

  const contactsCard = document.querySelector(".contacts__card");
  const searchContactsCard = document.querySelector(".search__contacts__card");

  // Add event listeners to all cards with safety checks
  addEventListenerSafely(deviceCard, "click", () => toggleSection("device"));
  addEventListenerSafely(networkCard, "click", () => toggleSection("network"));
  addEventListenerSafely(vibrateCard, "click", () => toggleSection("vibrate"));
  addEventListenerSafely(vibratePatternCard, "click", () =>
    toggleSection("vibratePattern")
  );
  addEventListenerSafely(geolocationCard, "click", () =>
    toggleSection("geolocation")
  );

  addEventListenerSafely(cameraFileCard, "click", () =>
    toggleSection("cameraFile")
  );
  addEventListenerSafely(cameraBase64Card, "click", () =>
    toggleSection("cameraBase64")
  );

  addEventListenerSafely(galleryFileCard, "click", () =>
    toggleSection("galleryFile")
  );
  addEventListenerSafely(galleryBase64Card, "click", () =>
    toggleSection("galleryBase64")
  );

  addEventListenerSafely(gpsCameraFileCard, "click", () =>
    toggleSection("gpsCameraFile")
  );
  addEventListenerSafely(gpsCameraBase64Card, "click", () =>
    toggleSection("gpsCameraBase64")
  );

  addEventListenerSafely(gpsGalleryFileCard, "click", () =>
    toggleSection("gpsGalleryFile")
  );
  addEventListenerSafely(gpsGalleryBase64Card, "click", () =>
    toggleSection("gpsGalleryBase64")
  );

  addEventListenerSafely(contactsCard, "click", () => {
    toggleSection("contacts");
  });
  addEventListenerSafely(searchContactsCard, "click", () => {
    toggleSection("searchContacts");
  });
  // Network status listeners
  NetworkUtil.onOnline(() => {
    if (currentSection === "network") showNetworkInfo();
  });

  NetworkUtil.onOffline(() => {
    if (currentSection === "network") showNetworkInfo();
  });
});

// Track which section is currently visible
let currentSection = null;

function toggleSection(type) {
  console.log(`Toggling section: ${type}`);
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
    } else if (type === "cameraFile") {
      showCameraFileInfo(infoDiv);
    } else if (type === "cameraBase64") {
      showCameraBase64Info(infoDiv);
    } else if (type === "galleryFile") {
      showGalleryFileInfo(infoDiv);
    } else if (type === "galleryBase64") {
      showGalleryBase64Info(infoDiv);
    } else if (type === "gpsCameraFile") {
      showGpsCameraFileInfo(infoDiv);
    } else if (type === "gpsCameraBase64") {
      showGpsCameraBase64Info(infoDiv);
    } else if (type === "gpsGalleryFile") {
      showGpsGalleryFileInfo(infoDiv);
    } else if (type === "gpsGalleryBase64") {
      showGpsGalleryBase64Info(infoDiv);
    } else if (type === "contacts") {
      showContactsInfo(infoDiv);
    } else if (type === "searchContacts") {
      showSearchContactsInfo(infoDiv);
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
    container.innerHTML = "Loading Location Data...";

    const pos = await GeolocationUtil.getPositionWithFallback();

    container.innerHTML = `
      <p><strong>Latitude:</strong> ${pos.coords.latitude}</p>
      <p><strong>Longitude:</strong> ${pos.coords.longitude}</p>
      <p><strong>Accuracy:</strong> ${pos.coords.accuracy} meters</p>
    `;
  } catch (err) {
    container.innerHTML = `<p><strong>Geolocation Error:</strong> ${err.message}</p>`;
    console.error("Geolocation error:", err);
  }
}

async function showCameraFileInfo(container) {
  try {
    const uri = await CameraUtil.getFromCameraFile();
    container.innerHTML = `<img src="${uri}" style="max-width:100%;" />`;
  } catch (err) {
    container.innerHTML = `<p><strong>Camera File Error:</strong> ${err.message}</p>`;
  }
}

async function showCameraBase64Info(container) {
  try {
    const base64 = await CameraUtil.getFromCameraBase64();
    container.innerHTML = `<img src="${base64}" style="max-width:100%;" />`;
  } catch (err) {
    container.innerHTML = `<p><strong>Camera Base64 Error:</strong> ${err.message}</p>`;
  }
}

async function showGalleryFileInfo(container) {
  try {
    console.log("Getting gallery file...");
    const uri = await CameraUtil.getFromGalleryFile();
    container.innerHTML = `<img src="${uri}" style="max-width:100%;" />`;
  } catch (err) {
    console.error("Gallery file error:", err);
    container.innerHTML = `<p><strong>Gallery File Error:</strong> ${err.message}</p>`;
  }
}

async function showGalleryBase64Info(container) {
  try {
    console.log("Getting gallery base64...");
    const base64 = await CameraUtil.getFromGalleryBase64();
    container.innerHTML = `<img src="${base64}" style="max-width:100%;" />`;
  } catch (err) {
    console.error("Gallery base64 error:", err);
    container.innerHTML = `<p><strong>Gallery Base64 Error:</strong> ${err.message}</p>`;
  }
}

async function showGpsCameraFileInfo(container) {
  try {
    container.innerHTML = "<p>Loading...</p>";
    console.log("Getting GPS camera file...");
    const { image, coords } = await GpsCameraUtil.getFromCameraFile();
    container.innerHTML = `
      <img src="${image}" style="max-width:100%;" />
      <p><strong>Latitude:</strong> ${coords.lat}</p>
      <p><strong>Longitude:</strong> ${coords.lng}</p>
      <p><strong>Accuracy:</strong> ${coords.accuracy} meters</p>
    `;
  } catch (err) {
    console.error("GPS Camera file error:", err);
    container.innerHTML = `<p><strong>GPS Camera File Error:</strong> ${err.message}</p>`;
  }
}

async function showGpsCameraBase64Info(container) {
  try {
    container.innerHTML = "<p>Loading...</p>";
    console.log("Getting GPS camera base64...");
    const { image, coords } = await GpsCameraUtil.getFromCameraBase64();
    container.innerHTML = `
      <img src="${image}" style="max-width:100%;" />
      <p><strong>Latitude:</strong> ${coords.lat}</p>
      <p><strong>Longitude:</strong> ${coords.lng}</p>
      <p><strong>Accuracy:</strong> ${coords.accuracy} meters</p>
    `;
  } catch (err) {
    console.error("GPS Camera base64 error:", err);
    container.innerHTML = `<p><strong>GPS Camera Base64 Error:</strong> ${err.message}</p>`;
  }
}

// GPS Gallery Functions
async function showGpsGalleryFileInfo(container) {
  try {
    container.innerHTML = "<p>Loading...</p>";
    console.log("Getting GPS gallery file...");
    const { image, coords } = await GpsGalleryUtil.getFromGalleryFile();
    container.innerHTML = `
      <img src="${image}" style="max-width:100%;" />
      <p><strong>Latitude:</strong> ${coords.lat}</p>
      <p><strong>Longitude:</strong> ${coords.lng}</p>
      <p><strong>Accuracy:</strong> ${coords.accuracy} meters</p>
    `;
  } catch (err) {
    console.error("GPS Gallery file error:", err);
    container.innerHTML = `<p><strong>GPS Gallery File Error:</strong> ${err.message}</p>`;
  }
}

async function showGpsGalleryBase64Info(container) {
  try {
    container.innerHTML = "<p>Loading...</p>";
    console.log("Getting GPS gallery base64...");
    const { image, coords } = await GpsGalleryUtil.getFromGalleryBase64();
    container.innerHTML = `
      <img src="${image}" style="max-width:100%;" />
      <p><strong>Latitude:</strong> ${coords.lat}</p>
      <p><strong>Longitude:</strong> ${coords.lng}</p>
      <p><strong>Accuracy:</strong> ${coords.accuracy} meters</p>
    `;
  } catch (err) {
    console.error("GPS Gallery base64 error:", err);
    container.innerHTML = `<p><strong>GPS Gallery Base64 Error:</strong> ${err.message}</p>`;
  }
}

async function showContactsInfo(container) {
  try {
    const book = await PhoneBookUtil.getAllContacts();
    container.innerHTML = book
      .map(
        (c) =>
          `<p><strong>${c.name}</strong> - ${c.phones?.[0] || "No phone"} - ${
            c.emails?.[0] || "No email"
          }</p>`
      )
      .join("");
  } catch (err) {
    container.innerHTML = `<p><strong>Error while fetching contacts:</strong> ${err.message}</p>`;
  }
}

async function showSearchContactsInfo(container) {
  try {
    container.innerHTML = ""; // clear existing content

    // Input
    const searchContactInput = document.createElement("input");
    searchContactInput.type = "text";
    searchContactInput.placeholder = "Enter name, phone, or email";

    // Button
    const searchButton = document.createElement("button");
    searchButton.textContent = "Search";

    // Results area
    const resultsDiv = document.createElement("div");
    resultsDiv.className = "results";

    // Add behavior
    searchButton.addEventListener("click", async () => {
      try {
        const searchedContacts = await PhoneBookUtil.searchContacts(
          searchContactInput.value
        );

        if (!searchedContacts.length) {
          resultsDiv.innerHTML = "<p>No contacts found.</p>";
          return;
        }

        resultsDiv.innerHTML = searchedContacts
          .map(
            (c) => `
              <p>
                <strong>${c.name}</strong><br>
                Phone: ${c.phones?.[0] || "No phone"}<br>
                Email: ${c.emails?.[0] || "No email"}
              </p>
            `
          )
          .join("");
      } catch (err) {
        resultsDiv.innerHTML = `<p><strong>Error:</strong> ${err.message}</p>`;
      }
    });

    // Append to container
    container.appendChild(searchContactInput);
    container.appendChild(searchButton);
    container.appendChild(resultsDiv);
  } catch (err) {
    container.innerHTML = `<p><strong>Error while building search UI:</strong> ${err.message}</p>`;
  }
}
