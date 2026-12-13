require('dotenv').config()
const fs = require('fs')
const path = require('path')
const mongoose = require('mongoose')

const mealSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  category: String, diet: String, cuisine: String,
  calories: Number, protein: Number, carbs: Number, fats: Number,
  prepTime: String, difficulty: String, allergens: [String], tags: [String],
  image: String, imageSource: String
}, { timestamps: true })
const Meal = mongoose.model('Meal', mealSchema)

const catalogPath = path.join(__dirname, '..', 'src', 'data', 'meals.js')
const source = fs.readFileSync(catalogPath, 'utf8')
const rawRows = source.match(/const rows = `([\s\S]*?)`\.trim\(\)\.split/)?.[1]
if (!rawRows) throw new Error('Could not read the meal catalog.')

const photos = {
  Vegan: 'https://images.unsplash.com/photo-1719677775416-1dd6a93f1a73?auto=format&fit=crop&w=900&q=80',
  Vegetarian: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80',
  'High Protein': 'https://images.unsplash.com/photo-1572424117831-005b5e9b3ae4?auto=format&fit=crop&w=900&q=80',
  Pescatarian: 'https://images.unsplash.com/photo-1785695916465-5ad09b162408?auto=format&fit=crop&w=900&q=80'
}
const categoryData = {
  Breakfast: { calories: 410, protein: 24, carbs: 47, fats: 14, prepTime: 15 },
  Lunch: { calories: 530, protein: 34, carbs: 52, fats: 18, prepTime: 25 },
  Dinner: { calories: 620, protein: 39, carbs: 58, fats: 22, prepTime: 35 },
  Snack: { calories: 230, protein: 13, carbs: 24, fats: 10, prepTime: 10 }
}

const meals = rawRows.trim().split('\n').map((row, index) => {
  const [name, category, diet, cuisine] = row.split('|')
  const base = categoryData[category]
  const vegan = diet === 'Vegan', pescatarian = diet === 'Pescatarian'
  return {
    name, category, diet, cuisine,
    calories: base.calories + ((index % 5) - 2) * 25,
    protein: base.protein + (diet === 'High Protein' ? 14 : vegan ? -3 : index % 7),
    carbs: base.carbs + ((index % 4) - 1) * 4,
    fats: base.fats + (index % 4),
    prepTime: `${base.prepTime + (index % 3) * 5} min`,
    difficulty: index % 3 === 0 ? 'Easy' : index % 3 === 1 ? 'Medium' : 'Advanced',
    allergens: vegan ? ['Soy-free option'] : pescatarian ? ['Fish'] : diet === 'Vegetarian' ? ['Dairy'] : ['None'],
    tags: [diet, cuisine, index % 2 ? 'Meal prep' : 'Goal friendly'],
    image: photos[diet], imageSource: 'Unsplash'
  }
})

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 15000 })
  const operations = meals.map(meal => ({ updateOne: { filter: { name: meal.name }, update: { $set: meal }, upsert: true } }))
  const result = await Meal.bulkWrite(operations, { ordered: false })
  console.log(`Meal seed complete: ${meals.length} catalog meals processed (${result.upsertedCount} added, ${result.modifiedCount} updated).`)
  await mongoose.disconnect()
}
seed().catch(error => { console.error('Meal seed failed:', error.message); process.exitCode = 1 })
