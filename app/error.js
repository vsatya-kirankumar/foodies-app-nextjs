"use client";

import { use, useEffect } from "react";

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error("Error in MealsPage:", error);
  }, [error]);

  return (
    <main className="error">
      <h2>Something went wrong!</h2>
      <p>{error.message}</p>
      <button onClick={() => reset()}>Try again</button>
    </main>
  );
}
