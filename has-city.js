const hasCity = (country, arrcity) => (city) => {
     return (arrcity.includes(city)) ? `${city} is a city from ${country}` : `${city} is not a city from ${country}`
}