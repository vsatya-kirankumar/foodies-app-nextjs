import Link from "next/link";
import styles from "./page.module.css";
import Image from "next/image";
import { getMeal } from "@/lib/database";
import { notFound } from "next/navigation";

export const MealDetailsPage = async ({ params }) => {
  const { slug } = await params;
  const meal = await getMeal(slug);
  if (!meal) {
    notFound();
  }

  meal.instructions = meal.instructions.replace(/\n/g, "<br />");

  return (
    <>
      <header className={styles.header}>
        <div className={styles.image}>
          <Image src={meal.image} alt={meal.slug} width={500} height={325} />
        </div>
        <div className={styles.headerText}>
          <h1>{meal.title}</h1>
          <p className={styles.creator}>
            by <a href={`mailto:${meal.creator_email}`}>{meal.creator}</a>
          </p>
          <p className={styles.summary}>{meal.summary}</p>
        </div>
      </header>
      <main>
        <p
          className={styles.instructions}
          dangerouslySetInnerHTML={{ __html: meal.instructions }}
        ></p>
      </main>
      <button className={styles.backButton}>
        <Link href="/meals">Back to Meals</Link>
      </button>
    </>
  );
};

export default MealDetailsPage;
