// helper functions for the memory game and testing

export function getAverage(total, count) {
    if (count === 0) return 0;
    return total / count;
}

export function checkWin(matches, totalMatches) {
    return matches === totalMatches;
}
