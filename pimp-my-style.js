import { styles } from "./pimp-my-style.data.js";


let count = 0;
let step = 1;

export const pimp = () => {
    const button = document.querySelector('.button');
    const totalstyle = styles.length;

    if (step === 1) {

        button.classList.remove('unpimp');

        button.classList.add(styles[count]);

    } else {
        button.classList.add('unpimp');
        button.classList.remove(styles[count]);
    }

    count += step;

    if (count === totalstyle) {
        step = -1;
        count = totalstyle - 1;

        button.classList.add('unpimp');
    }


    else if (count < 0) {
        step = 1;
        count = 0;

        button.classList.remove('unpimp');
    }
};


