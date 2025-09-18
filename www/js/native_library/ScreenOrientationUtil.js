class ScreenOrientationUtilClass {
  constructor() {
    this.initialized = false;
  }

  init() {
    if (this.initialized) return;
    this.initialized = true;

    if (!screen.orientation) {
      console.warn("Screen Orientation plugin not available.");
    }
  }

  //lock to portrait
  async lockPortrait() {
    try {
      await screen.orientation.lock("portrait");
      console.log("Locked to portrait");
    } catch (err) {
      console.error("Failed to lock portrait:", err);
    }
  }

  // lock to landscape
  async lockLandscape() {
    try {
      await screen.orientation.lock("landscape");
      console.log("Locked to landscape");
    } catch (err) {
      console.error("Failed to lock landscape:", err);
    }
  }

  unlock() {
    try {
      screen.orientation.unlock();
      console.log("Orientation unlocked");
    } catch (err) {
      console.error("Failed to unlock orientation:", err);
    }
  }

  /** Event subscriptions */
  onChange(callback) {
    if (!screen.orientation) return;
    screen.orientation.addEventListener("change", callback);
  }

  offChange(callback) {
    if (!screen.orientation) return;
    screen.orientation.removeEventListener("change", callback);
  }
}

// Singleton Instance
export const ScreenOrientation = new ScreenOrientationUtilClass();
