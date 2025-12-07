const currify = (func) => {
  return  (...args) => {
    if (  args.length >=func.length ){
        return func(...args)
    }else {
        return (...nextargs)=> {
            let allargs = args.concat(...nextargs)
            return newcurrify(...allargs)
        }
    }
  }
}
