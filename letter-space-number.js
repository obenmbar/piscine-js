const letterSpaceNumber =(str)=> {
    const patern = /[a-zA-Z]\s\d(?![a-zA-Z0-9])/g
   return  str.match(patern) || []
}
