const HEALTH_QUOTES = [
  { text: "Your body hears everything your mind says. Keep it positive.", author: "Naomi Judd" },
  { text: "It is health that is real wealth and not pieces of gold and silver.", author: "Mahatma Gandhi" },
  { text: "A healthy outside starts from the inside.", author: "Robert Urich" },
  { text: "The greatest of follies is to sacrifice health for any other kind of happiness.", author: "Arthur Schopenhauer" },
  { text: "To keep the body in good health is a duty... otherwise we shall not be able to keep our mind strong and clear.", author: "Buddha" },
  { text: "Happiness is the highest form of health.", author: "Dalai Lama" },
  { text: "An ounce of prevention is worth a pound of cure.", author: "Benjamin Franklin" },
  { text: "Invest in your health today. It pays the best interest tomorrow.", author: "Unknown" },
  { text: "The groundwork of all happiness is health.", author: "Leigh Hunt" }
];

export const getRandomQuote = () => {
  const index = Math.floor(Math.random() * HEALTH_QUOTES.length);
  return HEALTH_QUOTES[index];
};

export default HEALTH_QUOTES;
