const orbitale = {
    earth: 1.0,
    earth_second: 31557600,
    mercury: 0.2408467,
    venus: 0.61519726,
    mars: 1.8808158,
    jupiter: 11.862615,
    saturn: 29.447498,
    uranus: 84.016846,
    neptune: 164.79132,
}

const dogYears = (nom, age) => {
    const anne = age / orbitale.earth_second
    const agechien = anne * orbitale[nom] * 7
    const res = agechien.toFixed(2)
    return Number(res)

}
