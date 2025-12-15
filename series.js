const series = async (asyc = [])=> {
 const result = []
 for (let func of asyc){
    const val =  await func()
    result.push(val)
 }
return result
}