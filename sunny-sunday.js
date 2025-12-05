const sunnySunday = (date) => {
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  
    const start = new Date('0001-01-01');


    const diffMs = date - start;

   
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));


    const index = ((diffDays % 6) + 6) % 6;

    return days[index];
};

