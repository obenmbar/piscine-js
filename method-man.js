const words = (chaine) =>  chaine.split(" "); 
const  sentence = (arr) =>   arr.join(' ');

const yell = (char) => char.toUpperCase();

const whisper = (chaine) => "*"+ chaine.toLowerCase() +"*";

const capitalize = (char) => char.charAt(0).toUpperCase() + char.slice(1).toLowerCase();
