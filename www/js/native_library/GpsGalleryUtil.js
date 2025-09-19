import { GeolocationUtil } from "./GeolocationUtil.js";

class GpsGalleryUtilClass {
  constructor() {
    this.initialized = false;
  }

  init() {
    if (this.initialized) return;
    this.initialized = true;

    if (!navigator.camera) {
      console.warn("Camera plugin not available.");
    }
  }

  /** Gallery → FILE_URI + GPS */
  async getFromGalleryFile(options = {}) {
    const geoPromise = GeolocationUtil.getPositionWithFallback();
    const uri = await this.#getPicture({
      destinationType: Camera.DestinationType.FILE_URI,
      sourceType: Camera.PictureSourceType.PHOTOLIBRARY,
      ...options,
    });
    const coords = await this.#resolveGps(geoPromise);
    return { image: uri, coords };
  }

  /** Gallery → Base64 + GPS */
  async getFromGalleryBase64(options = {}) {
    const geoPromise = GeolocationUtil.getPositionWithFallback();
    const data = await this.#getPicture({
      destinationType: Camera.DestinationType.DATA_URL,
      sourceType: Camera.PictureSourceType.PHOTOLIBRARY,
      ...options,
    });
    const coords = await this.#resolveGps(geoPromise);
    return { image: data, coords };
  }

  /** Internal: wrap navigator.camera.getPicture */
  #getPicture(options) {
    if (!navigator.camera) throw new Error("Camera plugin not available.");

    const defaults = {
      quality: 70,
      encodingType: Camera.EncodingType.JPEG,
      mediaType: Camera.MediaType.PICTURE,
      correctOrientation: true,
      saveToPhotoAlbum: false,
    };

    const finalOptions = { ...defaults, ...options };

    return new Promise((resolve, reject) => {
      navigator.camera.getPicture(resolve, reject, finalOptions);
    });
  }

  /** Internal: resolve GPS coords safely */
  async #resolveGps(geoPromise) {
    try {
      const pos = await geoPromise;
      return {
        lat: pos.coords.latitude,
        lng: pos.coords.longitude,
        accuracy: pos.coords.accuracy,
      };
    } catch (err) {
      console.warn("GPS failed, continuing without coords", err);
      return { lat: null, lng: null, accuracy: null };
    }
  }
}

// Singleton Instance
export const GpsGalleryUtil = new GpsGalleryUtilClass();
