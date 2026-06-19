import { error } from 'node:console';
import fs from 'node:fs';
import slugify from 'slugify';
import xss from 'xss';

const Database = require('better-sqlite3');
const db = new Database('meals.db');

export async function getAllMeals() {
  await new Promise((resolve) => setTimeout(() => resolve(), 2000)); // Simulate async delay
  //throw new Error("Simulated database error"); // Simulate an error for testing
  const stmt = db.prepare('SELECT * FROM meals');
  return stmt.all();
}

export async function getMeal(slug) {
  return db.prepare('SELECT * FROM meals WHERE slug = ?').get(slug);
}

export async function addMeal(meal) {
  meal.slug = slugify(meal.title, { lower: true});
  meal.instructions = xss(meal.instructions); // Sanitize instructions to prevent XSS

  const extension = meal.image.name.split('.').pop();
  const fileName = `${meal.slug}.${extension}`;

  const stream = fs.createWriteStream(`public/images/${fileName}`);
  const bufferedImage = await meal.image.arrayBuffer();
  stream.write(Buffer.from(bufferedImage), (error) => {
    if (error) {
      throw new Error('Failed to save image: ' + error.message);
    }
  });

  meal.image = `/images/${fileName}`;

  /* const stmt = db.prepare('INSERT INTO meals (slug, title, summary, instructions, image, creator, creator_email) VALUES (?, ?, ?, ?, ?, ?, ?)');
  const info = stmt.run(meal.slug, meal.title, meal.summary, meal.instructions, meal.image, meal.creator, meal.creator_email);
  return info.lastInsertRowid; */

  // Alternative using named parameters for better readability
  db.prepare('INSERT INTO meals (slug, title, summary, instructions, image, creator, creator_email) VALUES (@slug, @title, @summary, @instructions, @image, @creator, @creator_email)').run(meal);
}