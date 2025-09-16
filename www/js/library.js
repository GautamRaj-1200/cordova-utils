/**** BATTERY EVENTS*****/

// battery status
window.addEventListener("batterystatus", onBatteryStatus, false);

function onBatteryStatus(status) {
  console.log("Level: " + status.level + " isPlugged: " + status.isPlugged);
}

// battery low
window.addEventListener("batterylow", onBatteryLow, false);

function onBatteryLow(status) {
  alert("Battery Level Low " + status.level + "%");
}

//battery critical
window.addEventListener("batterycritical", onBatteryCritical, false);

function onBatteryCritical(status) {
  alert("Battery Level Critical " + status.level + "%\nRecharge Soon!");
}
