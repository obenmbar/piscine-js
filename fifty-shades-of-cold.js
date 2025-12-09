import { colors } from "./fifty-shades-of-cold.data.js";

 export const generateClasses = () => {
    const styletag = document.createElement('style')
    let cssText = ''
    colors.forEach(element => {
        cssText += `.${element} {background: ${element}; }\n`
    });
    styletag.textContent = cssText

    document.head.appendChild(styletag)
}

 export const generateColdShades = () => {
    const coldKeywords = ['aqua', 'blue', 'turquoise', 'green', 'cyan', 'navy', 'purple'];
    const container = document.body;
    colors.forEach((colorname) => {
        const isCold = coldKeywords.some((keywords) => colorname.includes(keywords))
        if (isCold) {
            const div = document.createElement('div')
            div.className = colorname
            div.textContent = colorname
            div.onclick = () => choseShade(colorName);
            container.appendChild(div)
        }
    })
}
 export const choseShade = (shades) => {
    const alldiv = document.querySelectorAll('div')
    alldiv.forEach((element) => {
        if (element.classList.contains(shades)) {
            return;
        }
        colors.forEach((oldcolor)=> {
            if (element.classList.contains(oldcolor)){
                element.classList.replace(oldcolor,shades)
            }
        })
    })
}