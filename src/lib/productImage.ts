export function resizeProductImage(
  file: File,
  maxSize = 1200,
  quality = 0.8
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      const img = new Image();

      img.onload = () => {
        let width = img.width;
        let height = img.height;

        if (width > maxSize || height > maxSize) {
          if (width > height) {
            height = Math.round(
              (height * maxSize) / width
            );
            width = maxSize;
          } else {
            width = Math.round(
              (width * maxSize) / height
            );
            height = maxSize;
          }
        }

        const canvas = document.createElement("canvas");

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext("2d");

        if (!ctx) {
          reject(
            new Error("Could not process image.")
          );
          return;
        }

        ctx.drawImage(
          img,
          0,
          0,
          width,
          height
        );

        resolve(
          canvas.toDataURL(
            "image/jpeg",
            quality
          )
        );
      };

      img.onerror = () => {
        reject(
          new Error("Invalid image file.")
        );
      };

      img.src = String(reader.result);
    };

    reader.onerror = () => {
      reject(
        new Error("Could not read image.")
      );
    };

    reader.readAsDataURL(file);
  });
}
