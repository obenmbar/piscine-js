const fusion = (obj1, obj2) => {
  const result = {}
  const allkey = [...new Set([...Object.keys(obj1), ...Object.keys(obj2)])]
  allkey.forEach((key) => {
    let val1 = obj1[key]
    let val2 = obj2[key]
    if (obj1.hasOwnProperty(key) && !obj2.hasOwnProperty(key)) {
      result[key] = val1
    } else if (!obj1.hasOwnProperty(key) && obj2.hasOwnProperty(key)) {
      result[key] = val2
    } else {
      if (typeof (val1) === "string"&& typeof (val2) === "string") {
        result[key] = val1 + " " + val2
      } else if (Array.isArray(val1) && Array.isArray(val2)) {
        result[key] = val1.concat(val2)
      } else if (typeof(val1)==='number'&& typeof(val2)==="number") {
        result[key]= val1+val2
      } else if (!Array.isArray(val1) && typeof (val1) === "object" && !Array.isArray(val2) && typeof (val2) === "object") {
        result[key] = fusion(val1, val2)
      } else {
        result[key] = val2
      }
    }
  })
  return result
}