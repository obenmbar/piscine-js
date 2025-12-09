const build = (amount) => {
    let i = 1
    const container = document.body
    const intervalId = setInterval(() => {
        if (i > amount) {
            clearInterval(intervalId)
            return;
        }
        const brick = document.createElement('div')
        brick.id = `brick-${i}`
        const column = (i - 1) % 3
        if (column === 1) {
            brick.dataset.foundation = 'true'
        }
        container.append(brick)
        i++
    }, 100)
}

const repair = (...ids) => {
    ids.forEach((id) => {
        const brick = document.getElementById(id)
        if (brick) {
            if (brick.hasAttribute('data-foundation')) {
                brick.dataset.repaired = 'in progress'
            }else {
                  brick.dataset.repaired = 'true'
            }
        }
    })
}

const destroy = () => {
    const allbrick = document.querySelectorAll('div[id^=brick-]')
    if (allbrick.length > 0) {
        const lastbrick = allbrick[allbrick.length - 1]
        lastbrick.remove()
    }
}
export {build,repair,destroy}