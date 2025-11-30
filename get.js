const get = (src, path) => {
 let kay1 =''
 let key2 =''
 const slic = path.split('.')
 kay1 = slic[0]
  key2 = slic[1]
  return src[kay1][key2]
}
