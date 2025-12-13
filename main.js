import {ShapeCard} from './shapecard.js';
import {MemoryGame} from './memorygame.js';
import { db } from './firebase-config.js';
import { collection, getDocs } from 'firebase/firestore';
import { getAverage }  from './functions.js'; //imports helper function for getting the average clicks

//'Show Average Clicks' button click listener
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('avgButton').addEventListener('click', showAverageClicks);
});

//get all click results from firebase and calculate the average click count
async function showAverageClicks() {
    const snapshot = await getDocs(collection(db, 'gameClicks'));
    
    if (snapshot.empty) {
        alert('No games played yet.');
        return;
    }

    let total = 0;
    let count = 0;

    //adds all clicks from all the games
    snapshot.forEach((doc) => {
        total += doc.data().clicks;
        count++;
    });

    //gets the average clicks and displays it
    //now uses the getAverage functions for calculation - testing
    let avg = getAverage(total,count)
    alert('Average clicks: ' + avg.toFixed(2) + '\nGames played: ' + count);
}