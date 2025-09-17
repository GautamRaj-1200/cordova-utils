import { DeviceUtil } from "./native_library/DeviceUtil.js";

document.addEventListener("deviceready", () => {
  DeviceUtil.init();

  document.querySelector(".device__card").addEventListener("click", () => {
    toggleDeviceInfo();
  });
});

let isVisible = false;

function toggleDeviceInfo() {
  const infoDiv = document.querySelector(".info");

  if (!isVisible) {
    const info = DeviceUtil.getInfo();

    infoDiv.innerHTML = `
      <p><strong>Cordova Version:</strong> ${info.cordova}</p>
      <p><strong>Model:</strong> ${info.model}</p>
      <p><strong>Platform:</strong> ${info.platform}</p>
      <p><strong>OS Version:</strong> ${info.version}</p>
      <p><strong>Manufacturer:</strong> ${info.manufacturer}</p>
      <p><strong>UUID:</strong> ${info.uuid}</p>
      <p><strong>Serial:</strong> ${info.serial}</p>
      <p><strong>Is Virtual:</strong> ${info.isVirtual ? "Yes" : "No"}</p>
    `;
    infoDiv.style.display = "block";
    isVisible = true;
  } else {
    infoDiv.innerHTML = "";
    infoDiv.style.display = "none";
    isVisible = false;
  }
}
