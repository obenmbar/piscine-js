const citiesOnly = (arr) => {
  const result = arr.map((element) => element.city)
  return result
}

const upperCasingStates = (str) => {
  const result = str.map((value) => value[0].toUpperCase() + value.slice(1))
  return result
}
console.log(upperCasingStates(["othmane", "othmane"]))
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
