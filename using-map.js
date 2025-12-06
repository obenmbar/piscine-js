const citiesOnly = (arr) => {
  const result = arr.map((element) => element.city)
  return result
}



const upperCasingStates = (str) => {
  const result = str.map((value) => {
    const res = value.split(' ')
    let resu =''
    for (let va = 0 ; va <res.length ; va++) {
      if (va !== res.length -1){
        resu += res[va][0].toUpperCase() + res[va].slice(1) +' '
      }else {
         resu += res[va][0].toUpperCase() + res[va].slice(1) 
      }
     
    }
    return resu
  })
  return result
}
console.log(upperCasingStates([
    'Alabama',
    'New Jersey',
    'Alaska',
    'New York',
    'California',
    'New Hampshire',
    'Ohio',
    'Texas',
    'West Virginia',
  ]))


const fahrenheitToCelsius = (arr) => {
  const result = arr.map((value) => {
    const f = parseInt(value)
    const temp = (f - 32) * 5 / 9
    const c = Math.round(temp)
    return `${c}°C`
  })
  return result
}


const trimTemp = (arrobj) => {
  return arrobj.map((value) => {

    value.temperature = value.temperature.replace(/\s+/g, '')
    return value
  })


}


const tempForecasts = (arr) => {
  const newarr = trimTemp(arr)
  return newarr.map((value) => `${fahrenheitToCelsius([value.temperature])}elsius in ${value.city}, ${value.state}`)
}
