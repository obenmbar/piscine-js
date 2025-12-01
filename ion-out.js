const ionOut = (str) => {
  const pattern = /ion/g
  const res = str.split(' ')
  const arr = []
  for (let val of res) {
   if (val.match(pattern)){
       arr.push(val.replace(pattern,''))
   }
  }
  return arr
}
console.log(ionOut('othmaion ionne ionhhh'))