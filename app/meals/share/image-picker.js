import classes from "./image-picker.module.css";

export const ImagePicker = ({ label, name, value, onChange }) => {
  return (
    <div className={classes.picker}>
      <label htmlFor={name}>{label}</label>
      <div className={classes.controls}>
        <input
          className={classes.input}
          type="file"
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          accept="image/png image/jpeg"
        />
        <button type="button" className={classes.button}>
          Choose Image
        </button>
        
      </div>
    </div>
  );
};

export default ImagePicker;
