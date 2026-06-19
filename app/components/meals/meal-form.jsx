'use client';

import ImagePicker from "@/app/meals/share/image-picker";
import classes from "./meal-form.module.css";
import {MealFormButton} from "./mea-form-button";
import {useFormState} from "react-dom";

export const MealForm = ({onSubmit}) => {
    const [state, formAction] = useFormState(onSubmit, {message: null});
    console.log(state);

    return (
        <form className={classes.form} action={formAction}>
            <div className={classes.row}>
                <p>
                    <label htmlFor="name">Your name</label>
                    <input type="text" id="name" name="name" required/>
                </p>
                <p>
                    <label htmlFor="email">Your email</label>
                    <input type="email" id="email" name="email" required/>
                </p>
            </div>
            <p>
                <label htmlFor="title">Title</label>
                <input type="text" id="title" name="title" required/>
            </p>
            <p>
                <label htmlFor="summary">Short Summary</label>
                <input type="text" id="summary" name="summary" required/>
            </p>
            <p>
                <label htmlFor="instructions">Instructions</label>
                <textarea
                    id="instructions"
                    name="instructions"
                    rows="10"
                    required
                ></textarea>
            </p>
            <ImagePicker label="Select Meal Image" name="image"/>
            <p className={classes.actions}>
                <MealFormButton/>
            </p>
        </form>
    );
};

export default MealForm;
