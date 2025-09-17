class NetworkUtilClass {
  constructor() {
    this.initialized = false;
  }

  init() {
    if (this.initialized) return;
    this.initialized = true;

    // Plugin should exist
    if (!navigator.connection) {
      console.warn("Network Information plugin not available.");
    }
  }

  /** Returns the current connection type */
  getConnectionType() {
    return navigator.connection ? navigator.connection.type : null;
  }

  /** Checks if device is online */
  isOnline() {
    return navigator.connection && navigator.connection.type !== "none";
  }

  /** Event subscriptions */
  onOnline(callback) {
    document.addEventListener("online", callback, false);
  }

  onOffline(callback) {
    document.addEventListener("offline", callback, false);
  }

  /** Unsubscribing Events */
  offOnline(callback) {
    document.removeEventListener("online", callback, false);
  }

  offOffline(callback) {
    document.removeEventListener("offline", callback, false);
  }
}

// Singleton Instance
export const NetworkUtil = new NetworkUtilClass();
