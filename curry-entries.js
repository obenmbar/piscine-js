const defaultCurry = (obj1) => {
    return (obj2) => {
        return { ...obj1, ...obj2 }
    }
}
const mapCurry = (func) => {
    return (obj) => {
        const arrobj = Object.entries(obj)
        const newarr = arrobj.map(func)
        return Object.fromEntries(newarr)
    }
}

const reduceCurry = (func) => {
    return (obj, acc = 0) => {
        const arrobj = Object.entries(obj)
        return arrobj.reduce(func, acc)
    }
}

const filterCurry = (func) => {
    return (obj) => {
        const arrobj = Object.entries(obj)
        const res = arrobj.filter(func)
        return Object.fromEntries(res)
    }
}


const reduceScore = (personnel, initial = 0) => {
    return reduceCurry((acc, [k, v]) => { 

        if (v.isForceUser === true) { 
           return acc + v.pilotingScore + v.shootingScore
        }
        return acc

    })(personnel, initial) 
}


const filterForce = (personnel) => {
    return filterCurry(([key, val]) => {
        return val.shootingScore >= 80 && val.isForceUser === true
    })(personnel)
}


const mapAverage = (personnel) => {
    return mapCurry(([key, val]) => {
        const avredge = (val.pilotingScore + val.shootingScore) / 2
        const newVal = {
            ...val,
            averageScore: avredge
        };
        return[key,newVal]
    })(personnel)
}