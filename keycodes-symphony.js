export const compose = (event) => {
    const pressedKey = event.key
    const container = document.body;
    if (pressedKey === "Escape") {
        document.querySelectorAll('.note').forEach((note) => note.remove())
        return;
    }
    if (pressedKey === 'Backspace') {
        const last = document.querySelector('.note:last-child')
        if (last) {
            last.remove()
        }
        return;
    }
    if (pressedKey.match(/^[a-z]$/i)) {
        const finalKey = pressedKey.toLowerCase();
        const charcode = finalKey.charCodeAt(0)
        const hue = charcode * 10
        const color = `hsl(${hue % 360},100%,50%)`
        const notediv = document.createElement('div')
        notediv.className = 'note';
        notediv.textContent = finalKey;
        notediv.style.background = color
        container.appendChild(notediv)
    }
}