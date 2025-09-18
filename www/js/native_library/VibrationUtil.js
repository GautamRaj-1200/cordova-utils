class VibrationUtilClass {
  constructor() {
    this.initialized = false;
  }

  init() {
    if (this.initialized) return;
    this.initialized = true;

    if (!navigator.vibrate) {
      console.warn("Vibration plugin API not available.");
    }
  }

  // On iOS, the specified time may be ignored — device vibrates for a default duration.
  // On Android, patterns are supported; on iOS, patterns often don’t behave (or have limited support).

  /**
   * Vibrate for a fixed time (milliseconds)
   * Example: vibrateTime(1000) → vibrates for 1s
   */
  vibrateTime(duration) {
    if (!navigator.vibrate) {
      console.warn("Vibrate not supported");
      return;
    }
    navigator.vibrate(duration);
  }

  /**
   * Vibrate with a pattern
   * Example: vibratePattern([500, 200, 500])
   * → vibrate 500ms, pause 200ms, vibrate 500ms
   */
  vibratePattern(pattern) {
    if (!navigator.vibrate) {
      console.warn("Vibrate not supported");
      return;
    }
    navigator.vibrate(pattern);
  }

  /** Stop any ongoing vibration */
  cancel() {
    if (!navigator.vibrate) {
      console.warn("Vibrate not supported");
      return;
    }
    navigator.vibrate(0);
  }
}

export const VibrationUtil = new VibrationUtilClass();
