class CameraUtilClass {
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

  /** Capture image from camera → FILE_URI */
  async getFromCameraFile(options = {}) {
    return this.#getPicture({
      destinationType: Camera.DestinationType.FILE_URI,
      sourceType: Camera.PictureSourceType.CAMERA,
      ...options,
    });
  }

  /** Capture image from camera → Base64 Data URI */
  async getFromCameraBase64(options = {}) {
    const data = await this.#getPicture({
      destinationType: Camera.DestinationType.DATA_URL,
      sourceType: Camera.PictureSourceType.CAMERA,
      ...options,
    });
    return "data:image/jpeg;base64," + data;
  }

  /** Capture image from camera → Blob */
  async getFromCameraBlob(options = {}) {
    const uri = await this.getFromCameraFile(options);
    return this.#uriToBlob(uri);
  }

  /** Pick image from gallery → FILE_URI */
  async getFromGalleryFile(options = {}) {
    return this.#getPicture({
      destinationType: Camera.DestinationType.FILE_URI,
      sourceType: Camera.PictureSourceType.PHOTOLIBRARY,
      ...options,
    });
  }

  /** Pick image from gallery → Base64 Data URI */
  async getFromGalleryBase64(options = {}) {
    const data = await this.#getPicture({
      destinationType: Camera.DestinationType.DATA_URL,
      sourceType: Camera.PictureSourceType.PHOTOLIBRARY,
      ...options,
    });
    return "data:image/jpeg;base64," + data;
  }

  /** Pick image from gallery → Blob */
  async getFromGalleryBlob(options = {}) {
    const uri = await this.getFromGalleryFile(options);
    return this.#uriToBlob(uri);
  }

  /** Internal: wrap navigator.camera.getPicture */
  #getPicture(options) {
    if (!navigator.camera) throw new Error("Camera plugin not available.");

    const defaults = {
      quality: 60,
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
}

export const CameraUtil = new CameraUtilClass();
