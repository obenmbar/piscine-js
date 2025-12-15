const all = (obj = {}) => {

   return new Promise((resolve, reject) => {
      const key = Object.keys(obj)
      const newobject = {}

      if (key.length === 0) {
         resolve({})
         return
      }

      let count = 0
      key.forEach(kayy => {
         Promise.resolve(obj[kayy])
            .then(val => {
               newobject[kayy] = val
               count++
               if (count === key.length) {
                  resolve(newobject)
               }
            })
            .catch(err => {
               reject(err)
            })
      });
   })
}