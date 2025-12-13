import { ShapeCard } from './shapecard.js';
import { db } from './firebase-config.js';
import { collection, addDoc } from 'firebase/firestore';
import { checkWin } from './functions.js'; //importd helper function for checking Win


//setup the initial game state 
export class MemoryGame extends HTMLElement {
    constructor() {
        super();
        this.flipped = [];
        this.matches = 0;
        this.clicks = 0;
    }

    //creates the game board when element is added to the page
    connectedCallback() {
        const size = this.getAttribute('size');
        const parts = size.split('x');
        const rows = parseInt(parts[0]);
        const cols = parseInt(parts[1]);
        
        const pairs = (rows * cols) / 2;
        this.totalMatches = pairs;
        
        this.innerHTML = `
            <div style="
                display: grid;
                grid-template-columns: repeat(${cols}, 110px);
                gap: 10px;
            ">
                ${ShapeCard.getUniqueRandomCardsAsHTML(pairs, true)}
            </div>
        `;
        
        //click listener for each card
        this.querySelectorAll('shape-card').forEach(card => {
            card.addEventListener('click', () => this.cardClicked(card));
        });
    }

    //function that handles whenever a card is clicked
    cardClicked(card) {
        if (card.dataset.matched || card.isFaceUp()) {
            return;
        }

        if (this.flipped.length >= 2) {
            return;
        }

        card.flip();
        this.flipped.push(card);
        this.clicks++;

        //checks for a match when 2 cards are flipped
        //now uses the checkWin function to check matches card pairs - testing
        if (this.flipped.length === 2) {
            setTimeout(() => this.check(), 700);
        }
    }

    //checks if the 2 cards match
    check() {
        let first = this.flipped[0];
        let second = this.flipped[1];
        
        if (first.getAttribute('type') == second.getAttribute('type') && 
            first.getAttribute('colour') == second.getAttribute('colour')) {
            first.dataset.matched = 'true';
            second.dataset.matched = 'true';
            this.matches++;
            
            //checks if the user matched all the cards and outputs a 'You Won' message
            if (checkWin(this.matches, this.totalMatches)) {
                this.saveClicks();
                setTimeout(() => alert('You won!'), 300);
            }
        } else {
            first.flip();
            second.flip();
        }

        this.flipped = [];
    }

    //saves the game clicks to firebase
    async saveClicks() {
        await addDoc(collection(db, 'gameClicks'), {
            clicks: this.clicks,
            timestamp: new Date()
        });
    }
}

customElements.define('memory-game', MemoryGame);