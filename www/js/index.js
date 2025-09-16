import { DeviceUtil } from "./library.js";

document.addEventListener("deviceready", onDeviceReady, false);

function onDeviceReady() {
  DeviceUtil.init();

  //  show device info when some card or button is clicked
  document.querySelector(".device__card").addEventListener("click", () => {
    showDeviceInfo();
  });
}

function showDeviceInfo() {
  const infoDiv = document.querySelector(".device-info");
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
}
