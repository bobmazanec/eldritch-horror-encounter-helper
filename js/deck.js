// Eldritch Horror Encounter Helper
// Present Eldritch Horror encounters step-by-step
// Copyright (C) 2026 Bob Mazanec
// This program is free software; you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation; either version 2 of the License, or
// (at your option) any later version.
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
// You should have received a copy of the GNU General Public License along
// with this program; if not, write to the Free Software Foundation, Inc.,
// 51 Franklin Street, Fifth Floor, Boston, MA 02110-1301 USA.

class deck {
  discardPile = [];
  drawStack = [];
  name = "";

  constructor(name, cards) {
    this.name = name;
    this.drawStack = cards;
    this.shuffle();
  }

  discard(card) {
    this.discardPile.push(card);
  }

  drawCard() {
    if (this.isEmpty()) {
      this.drawStack = this.discardPile;
      this.discardPile = [];
      this.shuffle();
    }

    const card = this.drawStack.shift();
    this.discard(card);
    return card;
  }

  isEmpty() {
    return this.drawStack.length === 0;
  }

  map(callback) {
    return this.drawStack.map(callback);
  }

  putCardOnTop(card) {
    if (card) {
      this.drawStack.unshift(card);
    }
  }

  removeCardsFromDrawStack(callback) {
    const lengthBefore = this.drawStack.length;

    // Callback identifies cards to be *removed* from the draw stack
    // So negate the callback's return value to keep cards that do *not* match
    // Removed cards are not added to the discard pile
    this.drawStack = this.drawStack.filter(card => !callback(card));

    return this.drawStack.length < lengthBefore;
  }

  reset() {
    this.drawStack = this.drawStack.concat(this.discardPile);
    this.discardPile = [];
    this.shuffle();
  }

  searchArray(array, callback) {
    return array.findLastIndex(callback);
  }

  searchForCard(callback, discardIfFound = true) {
    // Per the rules, "Search" means to start at the *bottom* of the deck
    // Then search the discard pile if not found in the draw stack

    let cards = this.drawStack;
    let cardIndex = this.searchArray(cards, callback);

    if (cardIndex === -1) {
      cards = this.discardPile;
      cardIndex = this.searchArray(cards, callback);
    }

    if (cardIndex === -1) {
      // Not in the draw stack or the discard pile
      // (splice(-1, 1) would remove the last card of the discard pile instead)
      return undefined;
    }

    const card = cards.splice(cardIndex, 1)[0];

    if (card && discardIfFound) {
      this.discard(card);
    }

    return card;
  }

  shuffle() {
    for (let i = this.drawStack.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [this.drawStack[i], this.drawStack[j]] = [this.drawStack[j], this.drawStack[i]];
    }
  }

  splitDeckInTwo() {
    const halfwayPoint = Math.ceil(this.drawStack.length / 2);
    const firstHalf = this.drawStack.slice(0, halfwayPoint);
    const secondHalf = this.drawStack.splice(halfwayPoint);
    return [firstHalf, secondHalf];
  }

  topCard() {
    if (this.isEmpty()) {
      this.reset();
    }

    return this.drawStack[0];
  }
}
