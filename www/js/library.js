/***** Device Utility *****/

class DeviceUtilClass {
  constructor() {
    this.initialized = false;
    this.info = {
      cordova: null,
      model: null,
      platform: null,
      uuid: null,
      version: null,
      manufacturer: null,
      isVirtual: null,
      serial: null,
    };
  }

  init() {
    if (this.initialized) return;
    this.initialized = true;

    // Must be called after deviceready
    this.info = {
      cordova: device.cordova,
      model: device.model,
      platform: device.platform,
      uuid: device.uuid,
      version: device.version,
      manufacturer: device.manufacturer,
      isVirtual: device.isVirtual,
      serial: device.serial,
    };
  }

  // Public getters
  getInfo() {
    return { ...this.info };
  }

  getCordovaVersion() {
    return this.info.cordova;
  }
  getModel() {
    return this.info.model;
  }
  getPlatform() {
    return this.info.platform;
  }
  getUUID() {
    return this.info.uuid;
  }
  getOSVersion() {
    return this.info.version;
  }
  getManufacturer() {
    return this.info.manufacturer;
  }
  isVirtualDevice() {
    return this.info.isVirtual;
  }
  getSerial() {
    return this.info.serial;
  }
}

// Export a singleton instance
export const DeviceUtil = new DeviceUtilClass();
