const mult2 =(a) => (b)=> a*b
const add3 = (a) => {
    return (b)=> {
        return (c)=>{
            return a+b+c
        }
    }
}

const sub4 = (a) => (b) => (c) => (d) => a-b-c-d