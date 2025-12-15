async function isWinner(CountryName) {
    try {
        const contry = await db.getWinner(CountryName)
        if (contry.continent !== 'Europe') {
            return `${CountryName} is not what we are looking for because of the continent`;
        }
        const result = await db.getResults(contry.id)

        if (result.length < 3) {
            return `${CountryName} is not what we are looking for because of the number of times it was champion`;
        }


        const years = result.map(r => r.year).join(', ');

        const scores = result.map(r => r.score).join(', ');

        return `${CountryName} won the FIFA World Cup in ${years} winning by ${scores}`;
    } catch (error) {
        if (error.message === 'Country Not Found') {
            return `${CountryName} never was a winner`;
        }
        throw error
    }

}
