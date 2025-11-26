const person = {
  name: 'Rick',
  age: 77,
  country: 'US',
};
const colone1 = {...person};
const colon2 = Object.assign({},person);
const samePerson = person;
person.age++
person.country='FR'
