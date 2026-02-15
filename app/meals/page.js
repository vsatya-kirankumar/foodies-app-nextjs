import Link from "next/link";
import { MealsGrid } from "../components/meals/meals-grid";
import styles from "./page.module.css";
import { getAllMeals } from "@/lib/database";
import { Suspense } from "react";
import MealsLoadingPage from "../loading";

async function Meals() {
  const meals = await getAllMeals();

  return <MealsGrid meals={meals} />;
}

export const MealsPage = async () => {
  const meals = await getAllMeals();

  return (
    <>
      <header className={styles.header}>
        <h1>
          Discover <span className={styles.highlight}>Delicious Meals</span> from Around the World
        </h1>
        <p>Explore a variety of mouth-watering recipes from different cultures.</p>
        <p className={styles.cta}>
          <Link href={`/meals/share`}>Share your favorite Recipe</Link>
        </p>
      </header>
      <main>
        <Suspense fallback={<MealsLoadingPage />}>
          <Meals />
        </Suspense>
      </main>
    </>
  );
}

export default MealsPage;