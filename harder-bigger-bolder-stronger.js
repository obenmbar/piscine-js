
const getRandomLetter = () => {
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const randomindex = Math.floor(Math.random() * alphabet.length)
    return alphabet[randomindex]
}

export const generateLetters = () => {
    const container = document.body
    for (let i = 0; i < 120; i++) {
        const leterdiv = document.createElement('div')
        leterdiv.textContent = getRandomLetter()
        let weight;
        if (i < 40) {
            weight = 300
        } else if (i < 80) {
            weight = 400
        } else {
            weight = 600
        }
        leterdiv.style.fontWeight = weight

        let size = 11 + i
        leterdiv.style.fontSize = `${size}px`
        container.append(leterdiv)
    }
}
