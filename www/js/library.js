/***** Device Utility Wrapper *****/

export const DeviceUtil = (() => {
  let info = {
    cordova: null,
    model: null,
    platform: null,
    uuid: null,
    version: null,
    manufacturer: null,
    isVirtual: null,
    serial: null,
  };

  let initialized = false;

  function init() {
    if (initialized) return;
    initialized = true;

    document.addEventListener("deviceready", () => {
      // Once deviceready fires, device object values should be filled
      info = {
        cordova: device.cordova,
        model: device.model,
        platform: device.platform,
        uuid: device.uuid,
        version: device.version,
        manufacturer: device.manufacturer,
        isVirtual: device.isVirtual,
        serial: device.serial,
      };
    });
  }

  // Public API
  return {
    init,

    /** Return all info as an object */
    getInfo: () => ({ ...info }),

    /** Individual getters */
    getCordovaVersion: () => info.cordova,
    getModel: () => info.model,
    getPlatform: () => info.platform,
    getUUID: () => info.uuid,
    getOSVersion: () => info.version,
    getManufacturer: () => info.manufacturer,
    isVirtualDevice: () => info.isVirtual,
    getSerial: () => info.serial,
  };
})();
