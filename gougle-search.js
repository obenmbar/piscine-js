const queryServers = async (serverName, q) => {
    const p1 = getJSON(`/${serverName}?q=${q}`)
    const p2 = getJSON(`/${serverName}_backup?q=${q}`)
    const winner = await Promise.race([p1, p2])
    return winner
}


const gougleSearch = async (q) => {
    const web = queryServers("web",q)
    const video =  queryServers("video",q)
    const image =  queryServers("image",q)
     const all = Promise.all([web,video,image])
      const settime =  new Promise((_,reject)=> {
        setTimeout(()=> {
         reject(new Error('timeout'))
        },80)
      })
       const result =  await Promise.race([all,settime])
       return {
        web:result[0],
        image:result[2],
        video: result[1]
       }
  }