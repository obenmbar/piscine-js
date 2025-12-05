const isFriday=(date)=> {
 return date.getDay() === 5
}
const isWeekend = (date)=>{
return date.getDay()=== 0 || date.getDay()===6
}
const isLeapYear= (date) => {
const year =  date.getFullYear()
return (year %4 === 0 && year  % 100 !== 0) || year %400 ===0
}

function isLastDayOfMonth(date) {

  const currentMonth = date.getMonth();


  const nextDay = new Date(date);


  nextDay.setDate(date.getDate() + 1);


  return nextDay.getMonth() !== currentMonth;
}