const quotes = [
  {
    quote: "The future depends on what you do today.",
    author: "Mahatma Gandhi"
  },
  {
    quote: "Success is not final, failure is not fatal.",
    author: "Winston Churchill"
  },
  {
    quote: "Dream big and dare to fail.",
    author: "Norman Vaughan"
  },
  {
    quote: "Believe you can and you're halfway there.",
    author: "Theodore Roosevelt"
  },
  {
    quote: "Stay hungry, stay foolish.",
    author: "Steve Jobs"
  }
];

const quote = document.getElementById("quote");
const author = document.getElementById("author");
const newQuoteBtn = document.getElementById("btn");
const deleteBtn = document.getElementById("deleteBtn");

let currentIndex = -1;

// Generate Quote
newQuoteBtn.addEventListener("click", () => {

    if(quotes.length === 0){
        quote.textContent = "No quotes available!";
        author.textContent = "";
        return;
    }

    currentIndex = Math.floor(Math.random() * quotes.length);

    quote.textContent = quotes[currentIndex].quote;
    author.textContent = "- " + quotes[currentIndex].author;
});

// Delete Current Quote
deleteBtn.addEventListener("click", () => {

    if(currentIndex === -1){
        alert("Generate a quote first!");
        return;
    }

    // Remove quote from array
    quotes.splice(currentIndex, 1);

    // Remove quote from screen
    quote.textContent = "";
    author.textContent = "";

    currentIndex = -1;

    if(quotes.length === 0){
        quote.textContent = "All quotes deleted!";
    }
});