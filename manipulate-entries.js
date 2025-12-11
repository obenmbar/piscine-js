const filterEntries = (obj, calback) => {
    const keyvalue = Object.entries(obj)
    const newarr = keyvalue.filter(calback(keyvalue))
    return Object.fromEntries(newarr)
}

const mapEntries = (obj, calback) => {
    const keyvalue = Object.entries(obj)
    const mapp = keyvalue.map(calback(keyvalue))
    return Object.fromEntries(mapp)
}

const reduceEntries = (obj, calback, acc = 0) => {
    const keyvalue = Object.entries(obj)
    const acc = keyvalue.reduce(calback(keyvalue), acc)
    return acc
}
const nutritionDB = {
    tomato: { calories: 18, protein: 0.9, carbs: 3.9, sugar: 2.6, fiber: 1.2, fat: 0.2 },
    vinegar: { calories: 20, protein: 0.04, carbs: 0.6, sugar: 0.4, fiber: 0, fat: 0 },
    oil: { calories: 48, protein: 0, carbs: 0, sugar: 123, fiber: 0, fat: 151 },
    onion: { calories: 0, protein: 1, carbs: 9, sugar: 0, fiber: 0, fat: 0 },
    garlic: { calories: 149, protein: 6.4, carbs: 33, sugar: 1, fiber: 2.1, fat: 0.5 },
    paprika: { calories: 282, protein: 14.14, carbs: 53.99, sugar: 1, fiber: 0, fat: 12.89 },
    sugar: { calories: 387, protein: 0, carbs: 100, sugar: 100, fiber: 0, fat: 0 },
    orange: { calories: 49, protein: 0.9, carbs: 13, sugar: 9, fiber: 0.2, fat: 0.1 },
}

const totalCalories = (cart) => {
    const acc = reduceEntries(cart, (acc, entrie) => {
        const key = entrie[0]
        const value = entrie[1]
        const coloriepar100 = nutritionDB[key].calories
        const totaleitem = (coloriepar100 / 100) * value
        return acc += totaleitem
    }, 0)
    return acc
}

const lowCarbs = (cart) => {
    return filterEntries(cart, (entrie) => {
        const key = entrie[0]
        const value = entrie[1]
         const coloriepar100 = nutritionDB[key].calories
         const totalCarbs = (coloriepar100 / 100) * value;
         return totalCarbs < 50
    })
}
const cartTotal = (cart) => {
  return mapEntries(cart, (entry) => {
   
    const key = entry[0];   
    const weight = entry[1]; 

    const originalNutrients = nutritionDB[key];

  
    const newNutrientsEntries = Object.entries(originalNutrients).map((nutrientEntry) => {
        const nutrientName = nutrientEntry[0]; 
        const nutrientValue = nutrientEntry[1]; 

        
        const calculatedValue = (nutrientValue / 100) * weight;

        return [nutrientName, calculatedValue];
    });

   
    const newNutrientsObject = Object.fromEntries(newNutrientsEntries);

   
    return [key, newNutrientsObject];
  });
};