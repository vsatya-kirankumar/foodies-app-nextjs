"use server";

import { redirect } from "next/navigation";
import { addMeal } from "./database";

function isInvalidText (text) {
  return !text || text.length === 0;
}

export const shareMealHandler = async (formData) => {
  const mealObj = {
    title: formData.get("title"),
    summary: formData.get("summary"),
    instructions: formData.get("instructions"),
    image: formData.get("image"),
    creator: formData.get("name"),
    creator_email: formData.get("email"),
  };

  console.log(mealObj);

  if(isInvalidText(mealObj.title) || isInvalidText(mealObj.summary) || isInvalidText(mealObj.instructions) || isInvalidText(mealObj.creator) || !mealObj.creator_email || isInvalidText(mealObj.creator_email) || !mealObj.creator_email.includes("@") || !mealObj.image || mealObj.image.size === 0) {
    return {
      message: 'Invalid Inputs.'
    }
  }

  await addMeal(mealObj);
  redirect("/meals");
};