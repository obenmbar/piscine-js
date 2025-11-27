const person = {
  name: 'Rick',
  age: 77,
  country: 'US',
};
const clone1 = {...person};
const clone2 = Object.assign({},person);
const samePerson = person;
person.age++
person.country='FR'
console.log(clone1)
console.log(clone2)
console.log(samePerson)
console.log(person)