const retry = (count, calback) =>{
    return async function (...args) {
        try {
           return await calback(...args)
        }catch (error) {
            if (count>0){
             
               return retry(count-1,calback)(...args)
            }else{
                throw error;
            }
        }
    }
}

 const timeout = (delay,callback) => {
    return  async function (...args) {
        const timelimit =  new Promise((resolve,reject)=> {
            setTimeout(()=> {
                reject(new Error("timeout"))
            },delay)
        })
       return  Promise.race([callback(...args),timelimit])
    }
 }