class PhoneBookUtilClass {
  constructor() {
    this.initialized = false;
  }

  init() {
    if (this.initialized) return;
    this.initialized = true;

    if (!navigator.contacts) {
      console.warn("cordova-plugin-contacts not available.");
    }
  }

  async getAllContacts() {
    if (!navigator.contacts) {
      console.warn("Contacts Plugin Not available.");
    }

    return new Promise((resolve, reject) => {
      navigator.contacts.find(
        ["id", "displayName", "phoneNumbers", "emails"],
        (contacts) =>
          resolve(
            contacts.map((c) => ({
              id: c.id,
              name: c.displayName || "",
              phones: (c.phoneNumbers || []).map((p) => p.value),
              emails: (c.emails || []).map((e) => e.value),
            }))
          ),
        (err) => reject(err),
        { multiple: true }
      );
    });
  }

  async searchContacts(filter = "") {
    if (!navigator.contacts) {
      console.warn("Contactc Plugin not available");
    }

    return new Promise((resolve, reject) => {
      navigator.contacts.find(
        ["id", "displayName", "phoneNumbers", "emails"],
        (contacts) =>
          resolve(
            contacts.map((c) => ({
              id: c.id,
              name: c.displayName || "",
              phones: (c.phoneNumbers || []).map((p) => p.value),
              emails: (c.emails || []).map((e) => e.value),
            }))
          ),
        (err) => reject(err),
        { multiple: true, filter: filter }
      );
    });
  }
}

export const PhoneBookUtil = new PhoneBookUtilClass();
