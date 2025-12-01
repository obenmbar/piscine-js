const letterSpaceNumber =(str)=> {
    const patern = /[a-zA-Z]\s\d(?![a-zA-Z])/g
   return  str.match(patern)
}
