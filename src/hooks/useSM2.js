export const SM2 = {
  update(card, rating) {
    const q = rating === 2 ? 5 : rating === 1 ? 3 : 1;
    if (q < 3) {
      card.reps = 0;
      card.interval = 1;
    } else {
      if (card.reps === 0) card.interval = 1;
      else if (card.reps === 1) card.interval = 6;
      else card.interval = Math.round(card.interval * card.easeFactor);
      card.reps++;
    }
    card.easeFactor = Math.max(1.3, card.easeFactor + 0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
    const d = new Date();
    d.setDate(d.getDate() + card.interval);
    card.nextReview = d.toISOString().slice(0, 10);
    return card;
  },
  isDue(card) {
    return !card || !card.nextReview || card.nextReview <= new Date().toISOString().slice(0, 10);
  },
  defaultCard() {
    return { interval: 1, easeFactor: 2.5, nextReview: '', reps: 0 };
  }
};
