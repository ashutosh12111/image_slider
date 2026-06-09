export function readImageFiles(files) {
  const imageFiles = Array.from(files).filter((file) =>
    file.type.startsWith("image/")
  );

  return Promise.all(
    imageFiles.map(
      (file, index) =>
        new Promise((resolve, reject) => {
          const reader = new FileReader();

          reader.onload = () => {
            resolve({
              id: `upload-${Date.now()}-${index}`,
              url: reader.result,
              caption: file.name.replace(/\.[^/.]+$/, ""),
            });
          };

          reader.onerror = reject;
          reader.readAsDataURL(file);
        })
    )
  );
}
