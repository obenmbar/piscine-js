

const findIP = (str) => {
  
    const regex = /(\d+)\.(\d+)\.(\d+)\.(\d+):?(\d*)/g;
    
    const bigarr = [];
    let match;

   
    while ((match = regex.exec(str)) !== null) {
       
        bigarr.push(match);
        
    }
    console.log(bigarr)
    const res = [];

   
    for (const matchArray of bigarr) {
        let isValid = true;
        
       
        for (let k = 1; k <= 4; k++) {
            const octet = matchArray[k];
            const num = Number(octet);
            
            
            if (octet.length > 1 && octet.startsWith('0')) {
                isValid = false;
                break;
            }
            
   
            if (num < 0 || num > 255) {
                isValid = false;
                break;
            }
        }
        
    
        const portString = matchArray[5];
        if (isValid && portString !== "") {
            const portNum = Number(portString);

        
            if (portString.length > 1 && portString.startsWith('0')) {
                 isValid = false;
            }
           
            else if (portNum < 0 || portNum > 65535) {
                isValid = false;
            }
        }
        
   
        if (isValid) {
            res.push(matchArray[0]);
        }
    }

    return res;
}
