import { GeolocationUtil } from "./GeolocationUtil.js";

class GpsCameraUtilClass {
  /** Camera → FILE_URI + GPS */
  async getFromCameraFile(options = {}) {
    const geoPromise = GeolocationUtil.getPositionWithFallback();
    const uri = await this.#getPicture({
      destinationType: Camera.DestinationType.FILE_URI,
      sourceType: Camera.PictureSourceType.CAMERA,
      ...options,
    });
    const coords = await this.#resolveGps(geoPromise);
    return { image: uri, coords };
  }

  /** Camera → Base64 + GPS */
  async getFromCameraBase64(options = {}) {
    const geoPromise = GeolocationUtil.getPositionWithFallback();
    const data = await this.#getPicture({
      destinationType: Camera.DestinationType.DATA_URL,
      sourceType: Camera.PictureSourceType.CAMERA,
      ...options,
    });
    const coords = await this.#resolveGps(geoPromise);
    return { image: "data:image/jpeg;base64," + data, coords };
  }

  /** Camera → Blob + GPS */
  async getFromCameraBlob(options = {}) {
    const { image: uri, coords } = await this.getFromCameraFile(options);
    const blob = await this.#uriToBlob(uri);
    return { image: blob, coords };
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

  /** Internal: convert FILE_URI → Blob */
  #uriToBlob(uri) {
    return new Promise((resolve, reject) => {
      window.resolveLocalFileSystemURL(
        uri,
        (fileEntry) => {
          fileEntry.file((file) => {
            const reader = new FileReader();
            reader.onloadend = function () {
              resolve(
                new Blob([new Uint8Array(this.result)], { type: "image/jpeg" })
              );
            };
            reader.onerror = reject;
            reader.readAsArrayBuffer(file);
          }, reject);
        },
        reject
      );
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

export const GpsCameraUtil = new GpsCameraUtilClass();
