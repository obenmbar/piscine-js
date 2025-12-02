const findIP=(ipadres)=>{
    const result = ipadres.match(/[1-255]+(\.[0-255]+){3}(:[0-65535]+)*/g)
    if (!result){
        return []
    }
    return result
}
