const ionOut = (str) => {
   const pattern = /(?<=t)ion/g

  const res = str.split(/(?![a-zA-Z]+)/)
  const arr = []
  for (let val of res) {
   if (val.match(pattern)){
       arr.push(val.replace(pattern,''))
   }
  }
  return arr
}
