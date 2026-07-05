export function checkNum(num) {
    if (typeof num !== "number" && num <= 0) {
        return false
    }
    return true
}

export function checkRace(race) {
    if (!race) {
        return false
    }
    return true
}

export function checkLap(current, total) {
    if (current > total) {
        return false
    }
    return true
}