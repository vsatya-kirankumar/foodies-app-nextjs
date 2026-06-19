'use client';
import { useState, useRef } from 'react';
import classes from "./image-picker.module.css";
import Image from 'next/image';

export const ImagePicker = ({ label, name, value }) => {
  const [selectedImage, setSelectedImage] = useState();
  const fileInputRef = useRef(null);

  const handleButtonClick = () => {
    fileInputRef.current.click();
  }

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if(!file) {
      setSelectedImage(null);
      return;
    }

    if (file) {
      const fileReader = new FileReader();  
      fileReader.onload = () => {
        setSelectedImage(fileReader.result);
      };
      fileReader.readAsDataURL(file);
    }
  }

  return (
    <div className={classes.picker}>
      {/* <label htmlFor={name}>{label}</label> */}
      <div className={classes.preview}>
        {!selectedImage && <p>No image selected</p>}
        {selectedImage && <Image src={selectedImage} alt="Selected Image" fill />}
      </div>
      <div className={classes.controls}>
        <input
          ref={fileInputRef}
          className={classes.input}
          type="file"
          id={name}
          name={name}
          onChange={handleImageChange}
          accept="image/png image/jpeg"
          required
        />
        <button type="button" className={classes.button} onClick={handleButtonClick}>
          Pick an Image
        </button>

      </div>
    </div>
  );
};

export default ImagePicker;
