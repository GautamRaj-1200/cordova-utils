// Master Cordova Utilities
import { DeviceUtil } from "./DeviceUtil.js";
import { CameraUtil } from "./CameraUtil.js";
import { GeolocationUtil } from "./GeolocationUtil.js";
import { NetworkUtil } from "./NetworkUtil.js";
import { ScreenOrientation } from "./ScreenOrientationUtil.js";
import { VibrationUtil } from "./VibrationUtil.js";
import { GpsCameraUtil } from "./GpsCameraUtil.js";
import { GpsGalleryUtil } from "./GpsGalleryUtil.js";
import { PhoneBookUtil } from "./PhoneBookUtil.js";
import { CONSTANTS } from "./constants.js";

// Export all utilities
export {
  DeviceUtil,
  CameraUtil,
  GeolocationUtil,
  NetworkUtil,
  ScreenOrientation,
  VibrationUtil,
  GpsCameraUtil,
  GpsGalleryUtil,
  PhoneBookUtil,
  CONSTANTS,
};

// Simple initialization function
export async function initAllUtils() {
  DeviceUtil.init();
  NetworkUtil.init();
  ScreenOrientation.init();
  await ScreenOrientation.lockPortrait();
  VibrationUtil.init();
  GeolocationUtil.init();
  CameraUtil.init();
  GpsGalleryUtil.init();
  PhoneBookUtil.init();
}
