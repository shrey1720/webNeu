import React, { useState, useEffect } from "react";
import imageCompression from "browser-image-compression";

const getImageAsBlob = async (imageUrl) => {
  const response = await fetch(imageUrl, { mode: 'no-cors' });
  const blob = await response.blob();
  return blob;
};


const compressBlobImage = async (blob) => {
  const options = {
    maxSizeMB: 1,
    maxWidthOrHeight: 1920,
    useWebWorker: true,
  };
  const compressedFile = await imageCompression(blob, options);
  return compressedFile;
};

const CompressedImg = ({ member }) => {
  const [compressedImage, setCompressedImage] = useState(null);

  useEffect(() => {
    let blobUrl = null;

    const processImage = async () => {
      try {
        const blob = await getImageAsBlob(member.profile_photo);
        const compressedFile = await compressBlobImage(blob);
        blobUrl = URL.createObjectURL(compressedFile);
        setCompressedImage(blobUrl);
      } catch (error) {
        console.log("Image processing failed:", error);
      }
    };

    processImage();

    return () => {
      if (blobUrl) {
        URL.revokeObjectURL(blobUrl);
      }
    };
  }, [member.profile_photo]);

  return (
    <div>
      {compressedImage ? (
        <img
          src={compressedImage}
          alt={member.name}
          loading="lazy"
          draggable="false"
          title={member.name}
        />
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
};

export default CompressedImg;
