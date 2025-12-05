function firstDayWeek(weekNumber, targetYear) {
 
  let dateObject = new Date("01-01-0001");


  dateObject.setFullYear(targetYear);

  
  dateObject.setDate(weekNumber * 7 - 6);

  while (dateObject.getDate() !== 1 && dateObject.getDay() !== 1) {
    dateObject.setDate(dateObject.getDate() - 1);
  }

 
  return (
    String(dateObject.getDate()).padStart(2, "0") +
    "-" +
    String(dateObject.getMonth() + 1).padStart(2, "0") +
    "-" +
    targetYear
  );
}

