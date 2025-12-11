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
// prettier-ignore
const personnel = {
    lukeSkywalker: { id: 5, pilotingScore: 98, shootingScore: 56, isForceUser: true },
    sabineWren: { id: 82, pilotingScore: 73, shootingScore: 99, isForceUser: false },
    zebOrellios: { id: 22, pilotingScore: 20, shootingScore: 59, isForceUser: false },
    ezraBridger: { id: 15, pilotingScore: 43, shootingScore: 67, isForceUser: true },
    calebDume: { id: 11, pilotingScore: 71, shootingScore: 85, isForceUser: true },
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