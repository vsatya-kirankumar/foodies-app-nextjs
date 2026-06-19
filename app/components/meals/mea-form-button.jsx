"use client";

import { useFormStatus } from "react-dom";

export const MealFormButton = () => {
  const status = useFormStatus();

  return (
    <button type="submit" disabled={status.pending}>
      {status.pending ? "Sharing Meal..." : "Share Meal"}
    </button>
  );
};
