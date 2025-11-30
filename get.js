const get = (src, path) => {
 const slice = path.split('.')
 let current = src
 for (let key of slice){
    if (current[key] === undefined) {
        return undefined
    }
    current = current[key]
 }
 return current 
}
