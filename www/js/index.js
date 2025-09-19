import { CameraUtil } from "./native_library/CameraUtil.js";
import { DeviceUtil } from "./native_library/DeviceUtil.js";
import { GeolocationUtil } from "./native_library/GeolocationUtil.js";
import { NetworkUtil } from "./native_library/NetworkUtil.js";
import { ScreenOrientation } from "./native_library/ScreenOrientationUtil.js";
import { VibrationUtil } from "./native_library/VibrationUtil.js";
import { GpsCameraUtil } from "./native_library/GpsCameraUtil.js";

document.addEventListener("deviceready", async () => {
  DeviceUtil.init();
  NetworkUtil.init();
  ScreenOrientation.init();
  await ScreenOrientation.lockPortrait();
  VibrationUtil.init();
  GeolocationUtil.init();
  CameraUtil.init();

  const deviceCard = document.querySelector(".device__card");
  const networkCard = document.querySelector(".network__card");
  const vibrateCard = document.querySelector(".vibrate__card");
  const vibratePatternCard = document.querySelector(".vibrate__pattern__card");
  const geolocationCard = document.querySelector(".geolocation__card");
  const cameraFileCard = document.querySelector(".camera__file__card");
  const cameraBase64Card = document.querySelector(".camera__base64__card");
  const cameraBlobCard = document.querySelector(".camera__blob__card");

  const galleryFileCard = document.querySelector(".gallery__file__card");
  const galleryBase64Card = document.querySelector(".gallery__base64__card");
  const galleryBlobCard = document.querySelector(".gallery__blob__card");

  const gpsCameraFileCard = document.querySelector(".gpscamera__file__card");
  const gpsCameraBase64Card = document.querySelector(
    ".gpscamera__base64__card"
  );
  const gpsCameraBlobCard = document.querySelector(".gpscamera__blob__card");

  cameraFileCard.addEventListener("click", () => toggleSection("cameraFile"));
  cameraBase64Card.addEventListener("click", () =>
    toggleSection("cameraBase64")
  );
  cameraBlobCard.addEventListener("click", () => toggleSection("cameraBlob"));

  galleryFileCard.addEventListener("click", () => toggleSection("galleryFile"));
  galleryBase64Card.addEventListener("click", () =>
    toggleSection("galleryBase64")
  );
  galleryBlobCard.addEventListener("click", () => toggleSection("galleryBlob"));

  gpsCameraFileCard.addEventListener("click", () =>
    toggleSection("gpsCameraFile")
  );
  gpsCameraBase64Card.addEventListener("click", () =>
    toggleSection("gpsCameraBase64")
  );
  gpsCameraBlobCard.addEventListener("click", () =>
    toggleSection("gpsCameraBlob")
  );

  deviceCard.addEventListener("click", () => toggleSection("device"));
  networkCard.addEventListener("click", () => toggleSection("network"));
  vibrateCard.addEventListener("click", () => toggleSection("vibrate"));
  vibratePatternCard.addEventListener("click", () =>
    toggleSection("vibratePattern")
  );
  geolocationCard.addEventListener("click", () => toggleSection("geolocation"));
  cameraCard.addEventListener("click", () => toggleSection("camera"));
  galleryCard.addEventListener("click", () => toggleSection("gallery"));
  gpsCameraCard.addEventListener("click", () => toggleSection("gpscamera"));

  NetworkUtil.onOnline(() => {
    if (currentSection === "network") showNetworkInfo();
  });

  NetworkUtil.onOffline(() => {
    if (currentSection === "network") showNetworkInfo();
  });

  // document.querySelector(".camera__card").addEventListener("click", () => {
  //   navigator.camera.getPicture(
  //     (imageURI) => {
  //       console.log(imageURI);
  //       const infoDiv = document.querySelector(".info");
  //       document.querySelector(".info").textContent = imageURI;
  //       infoDiv.innerHTML = "";
  //       const image = document.createElement("img");
  //       image.src = imageURI;
  //       image.width = "300";
  //       image.height = "300";
  //       image.alt = "An image from the camera";
  //       infoDiv.appendChild(image);

  //       infoDiv.style.display = "block";
  //       currentSection = "camera";
  //     },
  //     () => {
  //       document.querySelector(".info").textContent = "Some error occurred";
  //     },
  //     { quality: 70, destinationType: Camera.DestinationType.DATA_URL }
  //   );
  // });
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
    } else if (type === "camera") {
      showCameraInfo(infoDiv);
    } else if (type === "gallery") {
      showGalleryInfo(infoDiv);
    } else if (type === "gpscamera") {
      showGpsCameraInfo(infoDiv);
    } else if (type === "cameraFile") {
      showCameraFileInfo(infoDiv);
    } else if (type === "cameraBase64") {
      showCameraBase64Info(infoDiv);
    } else if (type === "cameraBlob") {
      showCameraBlobInfo(infoDiv);
    } else if (type === "galleryFile") {
      showGalleryFileInfo(infoDiv);
    } else if (type === "galleryBase64") {
      showGalleryBase64Info(infoDiv);
    } else if (type === "galleryBlob") {
      showGalleryBlobInfo(infoDiv);
    } else if (type === "gpsCameraFile") {
      showGpsCameraFileInfo(infoDiv);
    } else if (type === "gpsCameraBase64") {
      showGpsCameraBase64Info(infoDiv);
    } else if (type === "gpsCameraBlob") {
      showGpsCameraBlobInfo(infoDiv);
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

async function showCameraInfo(container) {
  try {
    const uri = await CameraUtil.getFromCamera();
    container.innerHTML = `<img src="${uri}" style="max-width:100%;" />`;
  } catch (err) {
    container.innerHTML = `<p><strong>Camera Error:</strong> ${err.message}</p>`;
  }
}

async function showGalleryInfo(container) {
  try {
    const uri = await CameraUtil.getFromGallery();
    container.innerHTML = `<img src="${uri}" style="max-width:100%;" />`;
  } catch (err) {
    container.innerHTML = `<p><strong>Gallery Error:</strong> ${err.message}</p>`;
  }
}

async function showGpsCameraInfo(container) {
  try {
    const result = await CameraUtil.getImageWithLocation();
    container.innerHTML = `
      <img src="${result.base64}" style="max-width:100%;" />
      <p><strong>Latitude:</strong> ${result.coords.lat}</p>
      <p><strong>Longitude:</strong> ${result.coords.lng}</p>
      <p><strong>Accuracy:</strong> ${result.coords.accuracy} meters</p>
    `;
  } catch (err) {
    container.innerHTML = `<p><strong>GPS Camera Error:</strong> ${err.message}</p>`;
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

async function showCameraBlobInfo(container) {
  try {
    const blob = await CameraUtil.getFromCameraBlob();
    const url = URL.createObjectURL(blob);
    container.innerHTML = `<img src="${url}" style="max-width:100%;" />`;
  } catch (err) {
    container.innerHTML = `<p><strong>Camera Blob Error:</strong> ${err.message}</p>`;
  }
}

async function showGalleryFileInfo(container) {
  try {
    const uri = await CameraUtil.getFromGalleryFile();
    container.innerHTML = `<img src="${uri}" style="max-width:100%;" />`;
  } catch (err) {
    container.innerHTML = `<p><strong>Gallery File Error:</strong> ${err.message}</p>`;
  }
}

async function showGalleryBase64Info(container) {
  try {
    const base64 = await CameraUtil.getFromGalleryBase64();
    container.innerHTML = `<img src="${base64}" style="max-width:100%;" />`;
  } catch (err) {
    container.innerHTML = `<p><strong>Gallery Base64 Error:</strong> ${err.message}</p>`;
  }
}

async function showGalleryBlobInfo(container) {
  try {
    const blob = await CameraUtil.getFromGalleryBlob();
    const url = URL.createObjectURL(blob);
    container.innerHTML = `<img src="${url}" style="max-width:100%;" />`;
  } catch (err) {
    container.innerHTML = `<p><strong>Gallery Blob Error:</strong> ${err.message}</p>`;
  }
}

async function showGpsCameraFileInfo(container) {
  try {
    const { image, coords } = await GpsCameraUtil.getFromCameraFile();
    container.innerHTML = `
      <img src="${image}" style="max-width:100%;" />
      <p><strong>Latitude:</strong> ${coords.lat}</p>
      <p><strong>Longitude:</strong> ${coords.lng}</p>
      <p><strong>Accuracy:</strong> ${coords.accuracy} meters</p>
    `;
  } catch (err) {
    container.innerHTML = `<p><strong>GPS Camera File Error:</strong> ${err.message}</p>`;
  }
}

async function showGpsCameraBase64Info(container) {
  try {
    const { image, coords } = await GpsCameraUtil.getFromCameraBase64();
    container.innerHTML = `
      <img src="${image}" style="max-width:100%;" />
      <p><strong>Latitude:</strong> ${coords.lat}</p>
      <p><strong>Longitude:</strong> ${coords.lng}</p>
      <p><strong>Accuracy:</strong> ${coords.accuracy} meters</p>
    `;
  } catch (err) {
    container.innerHTML = `<p><strong>GPS Camera Base64 Error:</strong> ${err.message}</p>`;
  }
}

async function showGpsCameraBlobInfo(container) {
  try {
    const { image, coords } = await GpsCameraUtil.getFromCameraBlob();
    const url = URL.createObjectURL(image);
    container.innerHTML = `
      <img src="${url}" style="max-width:100%;" />
      <p><strong>Latitude:</strong> ${coords.lat}</p>
      <p><strong>Longitude:</strong> ${coords.lng}</p>
      <p><strong>Accuracy:</strong> ${coords.accuracy} meters</p>
    `;
  } catch (err) {
    container.innerHTML = `<p><strong>GPS Camera Blob Error:</strong> ${err.message}</p>`;
  }
}
