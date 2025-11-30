const chunk = (arr, size)=>{
    const arrall = []
    const arrr = []
let index =0
for (let i = 0 ; i < arr.length; i++ ){
    if (i%size === 0 && i !== 0){
        arrall[index]= [...arrr]
        arrr.length = 0
        index++
    }
    arrr.push(arr[i])
}
if (arrr.length !== 0) {
    arrall[index] =[...arrr]
}
return arrall
}

