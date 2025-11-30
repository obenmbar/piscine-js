const get = (src, path) => {
 const slice = path.split('.')
 let current = src
 for (let key of slice){
  
    current = current[key]
 }
 return current 
}
