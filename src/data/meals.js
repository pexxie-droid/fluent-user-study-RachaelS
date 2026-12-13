const photos = {
  Vegan: 'https://images.unsplash.com/photo-1719677775416-1dd6a93f1a73?auto=format&fit=crop&w=900&q=80',
  Vegetarian: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80',
  'High Protein': 'https://images.unsplash.com/photo-1572424117831-005b5e9b3ae4?auto=format&fit=crop&w=900&q=80',
  Pescatarian: 'https://images.unsplash.com/photo-1785695916465-5ad09b162408?auto=format&fit=crop&w=900&q=80'
}

// 200 curated meals: name | category | dietary style | cuisine
const rows = `
Berry Protein Oats|Breakfast|Vegetarian|American
Avocado Egg Toast|Breakfast|Vegetarian|Australian
Greek Yogurt Parfait|Breakfast|Vegetarian|Greek
Spinach Feta Omelette|Breakfast|Vegetarian|Mediterranean
Smoked Salmon Bagel|Breakfast|Pescatarian|Scandinavian
Peanut Butter Banana Bowl|Breakfast|Vegan|American
Mushroom Breakfast Burrito|Breakfast|Vegetarian|Mexican
Chia Mango Pudding|Breakfast|Vegan|Tropical
Tomato Basil Scramble|Breakfast|Vegetarian|Italian
Apple Cinnamon Quinoa|Breakfast|Vegan|American
Turkey Egg Muffins|Breakfast|High Protein|American
Coconut Overnight Oats|Breakfast|Vegan|Tropical
Sweet Potato Hash|Breakfast|Vegetarian|American
Ricotta Berry Toast|Breakfast|Vegetarian|Italian
Green Goddess Smoothie|Breakfast|Vegan|Californian
Halloumi Breakfast Plate|Breakfast|Vegetarian|Mediterranean
Almond Butter Porridge|Breakfast|Vegan|British
Shakshuka Skillet|Breakfast|Vegetarian|Middle Eastern
Chicken Breakfast Quesadilla|Breakfast|High Protein|Mexican
Papaya Lime Smoothie Bowl|Breakfast|Vegan|Tropical
Blueberry Buckwheat Pancakes|Breakfast|Vegetarian|American
Tofu Scramble Wrap|Breakfast|Vegan|Mexican
Poached Eggs Florentine|Breakfast|Vegetarian|French
Matcha Yogurt Bowl|Breakfast|Vegetarian|Japanese
Savory Cottage Cheese Bowl|Breakfast|High Protein|American
Pear Cardamom Oatmeal|Breakfast|Vegan|Indian
Breakfast Lentil Bowl|Breakfast|Vegan|Middle Eastern
Strawberry Protein Waffles|Breakfast|Vegetarian|American
Kale Pesto Eggs|Breakfast|Vegetarian|Italian
Sunrise Tempeh Bowl|Breakfast|Vegan|Indonesian
Pumpkin Seed Granola|Breakfast|Vegan|American
Tuna Breakfast Melt|Breakfast|Pescatarian|American
Herbed Goat Cheese Toast|Breakfast|Vegetarian|French
Chocolate Cherry Smoothie|Breakfast|Vegetarian|American
Breakfast Polenta|Breakfast|Vegetarian|Italian
Black Bean Huevos Rancheros|Breakfast|Vegetarian|Mexican
Oatmeal Breakfast Cookies|Breakfast|Vegan|American
Sardine Tomato Toast|Breakfast|Pescatarian|Portuguese
Lemon Poppy Seed Yogurt|Breakfast|Vegetarian|American
Millet Apple Bowl|Breakfast|Vegan|Indian
Grilled Chicken Bowl|Lunch|High Protein|American
Turkey Hummus Wrap|Lunch|High Protein|Mediterranean
Rainbow Buddha Bowl|Lunch|Vegan|Californian
Tuna White Bean Salad|Lunch|Pescatarian|Italian
Roasted Veggie Pita|Lunch|Vegetarian|Middle Eastern
Chicken Caesar Salad|Lunch|High Protein|American
Sesame Soba Noodle Bowl|Lunch|Vegan|Japanese
Lentil Tomato Soup|Lunch|Vegan|Mediterranean
Falafel Grain Bowl|Lunch|Vegan|Middle Eastern
Thai Basil Turkey|Lunch|High Protein|Thai
Caprese Farro Salad|Lunch|Vegetarian|Italian
Korean Beef Rice Bowl|Lunch|High Protein|Korean
Chickpea Shawarma Wrap|Lunch|Vegan|Middle Eastern
Salmon Niçoise Salad|Lunch|Pescatarian|French
Chicken Pesto Panini|Lunch|High Protein|Italian
Edamame Quinoa Salad|Lunch|Vegan|Japanese
Spicy Black Bean Tacos|Lunch|Vegan|Mexican
Mediterranean Mezze Box|Lunch|Vegetarian|Mediterranean
Ginger Tofu Lettuce Cups|Lunch|Vegan|Chinese
Steak Chimichurri Bowl|Lunch|High Protein|Argentinian
Miso Salmon Bento|Lunch|Pescatarian|Japanese
Curried Chicken Salad|Lunch|High Protein|Indian
Roasted Beet Feta Bowl|Lunch|Vegetarian|Mediterranean
Prawn Mango Salad|Lunch|Pescatarian|Thai
Buffalo Cauliflower Wrap|Lunch|Vegetarian|American
Moroccan Lentil Bowl|Lunch|Vegan|Moroccan
Turkey Taco Salad|Lunch|High Protein|Mexican
Sushi Grain Bowl|Lunch|Pescatarian|Japanese
Spinach Ricotta Pasta|Lunch|Vegetarian|Italian
Lemongrass Chicken Bowl|Lunch|High Protein|Vietnamese
White Bean Kale Soup|Lunch|Vegan|Italian
Harissa Chickpea Pita|Lunch|Vegan|Middle Eastern
Greek Chicken Salad|Lunch|High Protein|Greek
Roasted Vegetable Lasagna|Lunch|Vegetarian|Italian
Cajun Shrimp Bowl|Lunch|Pescatarian|American
Peanut Tofu Noodle Salad|Lunch|Vegan|Thai
Herb Turkey Meatballs|Lunch|High Protein|Italian
Sweet Potato Kale Bowl|Lunch|Vegan|American
Eggplant Parmesan Salad|Lunch|Vegetarian|Italian
Sardine Grain Salad|Lunch|Pescatarian|Portuguese
Mediterranean Salmon|Dinner|Pescatarian|Mediterranean
Tofu Rainbow Stir-fry|Dinner|Vegan|Chinese
Lemon Herb Chicken|Dinner|High Protein|Mediterranean
Mushroom Risotto|Dinner|Vegetarian|Italian
Beef Broccoli Stir-fry|Dinner|High Protein|Chinese
Red Lentil Dahl|Dinner|Vegan|Indian
Garlic Shrimp Linguine|Dinner|Pescatarian|Italian
Turkey Stuffed Peppers|Dinner|High Protein|American
Vegetable Thai Curry|Dinner|Vegan|Thai
Roasted Cauliflower Steaks|Dinner|Vegan|American
Miso Glazed Cod|Dinner|Pescatarian|Japanese
Chicken Fajita Skillet|Dinner|High Protein|Mexican
Butternut Squash Ravioli|Dinner|Vegetarian|Italian
Moroccan Chickpea Tagine|Dinner|Vegan|Moroccan
Korean Gochujang Chicken|Dinner|High Protein|Korean
Spinach Artichoke Pasta|Dinner|Vegetarian|Italian
Seared Tuna Poke Bowl|Dinner|Pescatarian|Hawaiian
Turkey Bolognese|Dinner|High Protein|Italian
Black Bean Enchiladas|Dinner|Vegetarian|Mexican
Thai Green Curry Tofu|Dinner|Vegan|Thai
Greek Lamb Meatballs|Dinner|High Protein|Greek
Lemon Dill Trout|Dinner|Pescatarian|Scandinavian
Wild Mushroom Gnocchi|Dinner|Vegetarian|Italian
Jerk Chicken Rice Bowl|Dinner|High Protein|Caribbean
Vegan Shepherd's Pie|Dinner|Vegan|British
Pistachio Crusted Salmon|Dinner|Pescatarian|Mediterranean
Chicken Coconut Curry|Dinner|High Protein|Indian
Creamy Tomato Orzo|Dinner|Vegetarian|Italian
Sesame Tempeh Bowl|Dinner|Vegan|Japanese
Chimichurri Flank Steak|Dinner|High Protein|Argentinian
Garlic Butter Scallops|Dinner|Pescatarian|French
Eggplant Chickpea Stew|Dinner|Vegan|Middle Eastern
Herbed Ricotta Stuffed Shells|Dinner|Vegetarian|Italian
Honey Mustard Chicken|Dinner|High Protein|American
Tandoori Salmon|Dinner|Pescatarian|Indian
Sweet Potato Black Bean Chili|Dinner|Vegan|Mexican
Turkey Zucchini Boats|Dinner|High Protein|Mediterranean
Broccoli Cashew Noodles|Dinner|Vegan|Chinese
Four Cheese Polenta|Dinner|Vegetarian|Italian
Pesto Shrimp Skewers|Dinner|Pescatarian|Italian
Almond Energy Bites|Snack|Vegan|American
Apple Cinnamon Yogurt|Snack|Vegetarian|American
Hummus Veggie Cups|Snack|Vegan|Middle Eastern
Chocolate Protein Mousse|Snack|Vegetarian|French
Roasted Chickpeas|Snack|Vegan|Middle Eastern
Turkey Cucumber Rolls|Snack|High Protein|American
Edamame Sea Salt Bowl|Snack|Vegan|Japanese
Cottage Cheese Peaches|Snack|Vegetarian|American
Smoked Salmon Cucumber Bites|Snack|Pescatarian|Scandinavian
Peanut Date Bars|Snack|Vegan|American
Mini Caprese Skewers|Snack|Vegetarian|Italian
Buffalo Chicken Celery Boats|Snack|High Protein|American
Mango Coconut Chia Cup|Snack|Vegan|Tropical
Tuna Avocado Crackers|Snack|Pescatarian|American
Lemon Herb Popcorn|Snack|Vegan|American
Strawberry Oat Squares|Snack|Vegan|American
Greek Yogurt Bark|Snack|Vegetarian|Greek
Crispy Tofu Bites|Snack|Vegan|Asian
Chicken Satay Skewers|Snack|High Protein|Thai
Dark Chocolate Almonds|Snack|Vegan|American
Watermelon Feta Cups|Snack|Vegetarian|Mediterranean
Spicy White Bean Dip|Snack|Vegan|Italian
Egg Muffin Bites|Snack|Vegetarian|American
Shrimp Cocktail Cups|Snack|Pescatarian|American
Banana Protein Bites|Snack|Vegetarian|American
Kale Parmesan Chips|Snack|Vegetarian|American
Sesame Seaweed Snacks|Snack|Vegan|Japanese
Ricotta Fig Toasts|Snack|Vegetarian|Italian
Trail Mix Power Pack|Snack|Vegan|American
Mini Turkey Meatballs|Snack|High Protein|Italian
Pineapple Tajin Cups|Snack|Vegan|Mexican
Avocado Salsa Cups|Snack|Vegan|Mexican
Chia Raspberry Jam Toast|Snack|Vegan|American
Lentil Veggie Patties|Snack|Vegan|Indian
Parmesan Zucchini Chips|Snack|Vegetarian|Italian
Sardine Lemon Crackers|Snack|Pescatarian|Portuguese
Protein Peanut Butter Balls|Snack|Vegetarian|American
Carrot Ginger Soup Cup|Snack|Vegan|Asian
Pistachio Yogurt Dip|Snack|Vegetarian|Mediterranean
Spiced Pumpkin Seeds|Snack|Vegan|American
Zucchini Corn Fritters|Breakfast|Vegetarian|American
Breakfast Sushi Bowl|Breakfast|Pescatarian|Japanese
Savory Miso Oats|Breakfast|Vegan|Japanese
Chicken Sausage Skillet|Breakfast|High Protein|American
Fig Walnut Toast|Breakfast|Vegetarian|Mediterranean
Golden Turmeric Smoothie|Breakfast|Vegan|Indian
Crab Avocado Benedict|Breakfast|Pescatarian|American
Protein French Toast|Breakfast|High Protein|French
White Bean Breakfast Toast|Breakfast|Vegan|Italian
Raspberry Cottage Cheese Bowl|Breakfast|Vegetarian|American
Chicken Burrito Bowl|Lunch|High Protein|Mexican
Vegan Pho Noodle Bowl|Lunch|Vegan|Vietnamese
Smashed Pea Ricotta Toast|Lunch|Vegetarian|British
Lemon Tuna Pasta Salad|Lunch|Pescatarian|Italian
Turkey Apple Cheddar Sandwich|Lunch|High Protein|American
Mushroom Miso Ramen|Lunch|Vegan|Japanese
Paneer Tikka Salad|Lunch|Vegetarian|Indian
Chicken Yakitori Bowl|Lunch|High Protein|Japanese
Smoky Salmon Wrap|Lunch|Pescatarian|American
Three Bean Chili|Lunch|Vegan|Mexican
Chicken Piccata|Dinner|High Protein|Italian
Vegan Paella|Dinner|Vegan|Spanish
Spinach Feta Stuffed Portobellos|Dinner|Vegetarian|Mediterranean
Teriyaki Salmon Bowl|Dinner|Pescatarian|Japanese
Turkey Chili Verde|Dinner|High Protein|Mexican
Cauliflower Korma|Dinner|Vegan|Indian
Truffle Mushroom Pizza|Dinner|Vegetarian|Italian
Blackened Fish Tacos|Dinner|Pescatarian|Mexican
Rosemary Chicken Traybake|Dinner|High Protein|British
Vegan Red Bean Jambalaya|Dinner|Vegan|American
Frozen Yogurt Berry Cups|Snack|Vegetarian|American
Spicy Tofu Nori Wraps|Snack|Vegan|Japanese
Chicken Apple Sausage Bites|Snack|High Protein|American
Salmon Rice Cakes|Snack|Pescatarian|Japanese
Mozzarella Tomato Bites|Snack|Vegetarian|Italian
Cocoa Hazelnut Dates|Snack|Vegan|Mediterranean
Turkey Guacamole Cups|Snack|High Protein|Mexican
Lime Shrimp Lettuce Cups|Snack|Pescatarian|Thai
Rosemary White Bean Crackers|Snack|Vegan|Italian
Mini Spinach Feta Pies|Snack|Vegetarian|Greek
`.trim().split('\n')

const categoryData = {
  Breakfast: { calories: 410, protein: 24, carbs: 47, fats: 14, prepTime: 15 },
  Lunch: { calories: 530, protein: 34, carbs: 52, fats: 18, prepTime: 25 },
  Dinner: { calories: 620, protein: 39, carbs: 58, fats: 22, prepTime: 35 },
  Snack: { calories: 230, protein: 13, carbs: 24, fats: 10, prepTime: 10 }
}

export const meals = rows.map((row, index) => {
  const [name, category, diet, cuisine] = row.split('|')
  const base = categoryData[category]
  const vegan = diet === 'Vegan', pescatarian = diet === 'Pescatarian'
  return {
    id: `m${index + 1}`, name, category, diet, cuisine,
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

export const mealCount = meals.length
