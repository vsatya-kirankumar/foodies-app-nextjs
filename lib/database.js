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