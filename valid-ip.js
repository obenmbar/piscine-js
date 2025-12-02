
 const OCTET_PATTERN = '(0|[1-9]\\d?|1\\d{2}|2[0-4]\\d|25[0-5])';
 const port =':\\d{1,5}'
const findIP=(ipadres)=>{
    const regex = new RegExp(OCTET_PATTERN +'(' + '\\.' +OCTET_PATTERN + ')' + '{3}' + '(' + port + ')?', 'g')
    const result = ipadres.match(regex)
    if (!result){
        return []
    }
    return result
}
console.log(findIP('255.255.255.000'))
  