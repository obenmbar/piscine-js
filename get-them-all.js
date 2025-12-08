 export const getArchitects = () => {
    const architecture = document.getElementsByTagName('a')
    const nonarchitecture = document.querySelectorAll('*:not(a)')
    return [architecture , nonarchitecture]
}

export const getClassical = () => {
    const classe =  document.getElementsByClassName('classical')
    const nonclass =  document.querySelectorAll('a:not(.classical)')
    return [classe, nonclass]
}

export const getActive = () => {
    const activeclasicalarchitectue = document.querySelectorAll('.classical.active')
    const nonactiveclassical = document.querySelectorAll('.classical:not(.active)')
    return [activeclasicalarchitectue,nonactiveclassical]
}

export const getBonannoPisano =()=> {
    const bonannoPisano = document.getElementById('BonannoPisano')
    const allclasicalactivze =  document.querySelectorAll('.classical.active')
    const arr = Array.from(allclasicalactivze).filter((element)=> element.id !=  'BonannoPisano')
    return [bonannoPisano,arr]
}