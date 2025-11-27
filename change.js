const sourceObject = {
  num: 42,
  bool: true,
  str: 'some text',
  log: console.log,
}
 const get =(key) => sourceObject[key]
 const set =(keey, value) => {
    sourceObject[keey]=value
    return sourceObject[keey]
 }
