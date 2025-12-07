const currify = (func) => {
  return newcurrify =(...args) => {
    if (  args.length >=func.length ){
        return func(...args)
    }else {
        return next =(...nextargs)=> {
            let allargs = args.concat(...nextargs)
            return newcurrify(...allargs)
        }
    }
  }
}
