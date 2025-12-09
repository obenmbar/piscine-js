import { styles } from "./pimp-my-style.data.js"
let index = 0
let isPimping = true
export const pimp = () => {
    const button = document.querySelector('.button')
    const totalstyle = styles.length
    if (index === totalstyle) {
        isPimping = false
        index--
    } else if (index === 0 && !isPimping) {
        isPimping = true
    }

    if (isPimping) {
        button.classList.toggle('unpimp', false)
        button.classList.add(styles[index])
        index++
    } else {
          if (index > 0) {
            index--
        } else {

            isPimping = true
        }
        button.classList.toggle('unpimp', true)
        button.classList.remove(styles[index])

      
    }
}