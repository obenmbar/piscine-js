const filterEntries = (obj, calback) => {
    const keyvalue = Object.entries(obj)
    const newarr = keyvalue.filter(calback)
    return Object.fromEntries(newarr)
}

const mapEntries = (obj, calback) => {
    const keyvalue = Object.entries(obj)
    const mapp = keyvalue.map(calback)
    return Object.fromEntries(mapp)
}

const reduceEntries = (obj, calback, acc = 0) => {
    const keyvalue = Object.entries(obj)
    acc = keyvalue.reduce(calback, acc)
    return acc
}

const totalCalories = (cart) => {
    const res =  reduceEntries(cart, (acc, entrie) => {
        const key = entrie[0]
        const value = entrie[1]
        const coloriepar100 = nutritionDB[key].calories
        const totaleitem = (coloriepar100 / 100) * value
        return acc += totaleitem
    }, 0)
   return Number(res.toFixed(3))
}

const lowCarbs = (cart) => {
    return filterEntries(cart, (entrie) => {
        const key = entrie[0]
        const value = entrie[1]
         const coloriepar100 = nutritionDB[key].carbs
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

        return [nutrientName, Number(calculatedValue.toFixed(3))];
    });

   
    const newNutrientsObject = Object.fromEntries(newNutrientsEntries);

   
    return [key, newNutrientsObject];
  });
};