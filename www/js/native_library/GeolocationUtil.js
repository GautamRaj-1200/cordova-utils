import { CONSTANTS } from "./constants.js";

class GeolocationUtilClass {
  constructor() {
    this.initialized = false;
    this.watchId = null;
    this.permissions = null; // android-permissions plugin
  }

  init() {
    if (this.initialized) return;
    this.initialized = true;

    if (!navigator.geolocation) {
      console.warn("Geolocation plugin API not available.");
    }

    if (window.cordova && cordova.plugins && cordova.plugins.permissions) {
      this.permissions = cordova.plugins.permissions;
    }
  }

  /**
   * Ensure location permission is granted (Android runtime permission).
   * Returns:
   *   { granted: true } if permission granted
   *   { granted: false, permanentlyDenied: true } if "Don't ask again"
   *   { granted: false, permanentlyDenied: false } if just denied
   */
  async ensurePermission() {
    if (!this.permissions) {
      // No plugin → iOS (system handles prompt) or unsupported env
      return { granted: true };
    }

    return new Promise((resolve) => {
      const perm = this.permissions.ACCESS_FINE_LOCATION;

      this.permissions.checkPermission(perm, (status) => {
        if (status.hasPermission) {
          resolve({ granted: true });
        } else {
          // Request permission
          this.permissions.requestPermission(
            perm,
            (res) => {
              if (res.hasPermission) {
                resolve({ granted: true });
              } else {
                // Denied → could be temporary or permanent
                // Unfortunately, cordova-plugin-android-permissions
                // doesn’t directly tell us "Don't ask again".
                // Workaround: request again → if still denied, assume permanent.
                this.permissions.checkPermission(perm, (checkAgain) => {
                  if (!checkAgain.hasPermission) {
                    resolve({ granted: false, permanentlyDenied: true });
                  } else {
                    resolve({ granted: false, permanentlyDenied: false });
                  }
                });
              }
            },
            () => resolve({ granted: false, permanentlyDenied: false }) // request failed
          );
        }
      });
    });
  }

  /** Get current position once */
  async getCurrentPosition(
    accuracy,
    timeout = CONSTANTS.GEOLOCATION_TIMEOUT,
    maximumAge = CONSTANTS.GEOLOCATION_MAXIMUMAGE
  ) {
    const { granted, permanentlyDenied } = await this.ensurePermission();
    if (!granted) {
      if (permanentlyDenied) {
        throw new Error(
          "Location permission permanently denied. Please enable it in Settings."
        );
      }
      throw new Error("Location permission not granted.");
    }

    const enableHighAccuracy = accuracy === "high" ? true : false;

    return new Promise((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(
        (position) => resolve(position),
        (error) => reject(error || new Error("Unknown geolocation error")),
        { enableHighAccuracy, timeout, maximumAge }
      );
    });
  }

  /** Watch position continuously */
  async watchPosition(successCallback, errorCallback, options = {}) {
    const { granted, permanentlyDenied } = await this.ensurePermission();
    if (!granted) {
      const errMsg = permanentlyDenied
        ? "Location permission permanently denied. Please enable it in Settings."
        : "Location permission not granted.";
      if (errorCallback) errorCallback(new Error(errMsg));
      return null;
    }

    this.watchId = navigator.geolocation.watchPosition(
      successCallback,
      (error) => {
        if (errorCallback)
          errorCallback(error || new Error("Unknown geolocation error"));
      },
      options
    );

    return this.watchId;
  }

  /** Stop watching */
  clearWatch(watchId = null) {
    const id = watchId !== null ? watchId : this.watchId;
    if (id !== null) {
      navigator.geolocation.clearWatch(id);
      if (id === this.watchId) this.watchId = null;
    }
  }

  /** Try high accuracy first, fallback to low */
  async getPositionWithFallback(timeout, maximumAge) {
    try {
      return await this.getCurrentPosition("high", timeout, maximumAge);
    } catch (err) {
      console.warn("High accuracy failed, falling back:", err.message);
      return await this.getCurrentPosition("low", timeout, maximumAge);
    }
  }
}

export const GeolocationUtil = new GeolocationUtilClass();
