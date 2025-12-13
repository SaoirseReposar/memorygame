import { getAverage, checkWin } from './functions.js';

// test 1: average clicks calculation
test('calculates average clicks correctly', () => {
    // checks if average is calculated right with hardcoded data
    expect(getAverage(50, 5)).toBe(10);
    expect(getAverage(100, 2)).toBe(50);
});

test('handles zero games', () => {
    // returns 0 if no games are played
    expect(getAverage(0, 0)).toBe(0);
});


// test 2: checks if the game is won
test('knows when game is won', () => {
    // returns true when all card pairs match
    expect(checkWin(6, 6)).toBe(true);
});

test('knows when game is not won', () => {
    // returns false if not all cards are matched
    expect(checkWin(3, 6)).toBe(false);
});