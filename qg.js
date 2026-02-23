const quoteText = document.querySelector(".quote-text");
const quoteAuthor = document.querySelector(".quote-author");
const generateBtn = document.querySelector(".generator");
const addQuoteBtn = document.querySelector(".add-quotes");

const newQuoteInput = document.getElementById("new-quote");
const newAuthorInput = document.getElementById("new-quote-author");

let quotes;
try {
  quotes =
    JSON.parse(localStorage.getItem("quotes")) ||
    [
      // {
      //     text: "Be kind, for everyone you meet is fighting a hard battle.",
      //     author:"Plato"
      // },
      // {
      //     text: "Believe you can and you're halfway there.",
      //     author:"Theodore Roosevelt"
      // },
      // {
      //     text: "If you are going through hell,keep going.",
      //     author:"Wiston Churchill"
      // },
      // {
      //     text: "It always seems impossible until it's done.",
      //     author:"Nelson Mandela"
      // },
      // {
      //     text: "The unexamined life is not worth living.",
      //     author:"Socrates"
      // }
    ];
} catch (error) {
  localStorage.removeItem("quotes");
  // quotes = [
  //      {
  //     text: "Be kind, for everyone you meet is fighting a hard battle.",
  //     author:"Plato"
  // },
  // {
  //     text: "Believe you can and you're halfway there.",
  //     author:"Theodore Roosevelt"
  // },
  // {
  //     text: "If you are going through hell,keep going.",
  //     author:"Wiston Churchill"
  // },
  // {
  //     text: "It always seems impossible until it's done.",
  //     author:"Nelson Mandela"
  // },
  // {
  //     text: "The unexamined life is not worth living.",
  //     author:"Socrates"
  // }
  //     ]
}

generateBtn.addEventListener("click", function () {
  const randomNum = Math.floor(Math.random() * quotes.length);
  const randomQuote = quotes[randomNum];

  quoteText.textContent = `"${randomQuote.text}"`;
  quoteAuthor.textContent = `- ${randomQuote.author}`;
});

addQuoteBtn.addEventListener("click", function () {
  const newText = newQuoteInput.value.trim();
  const newAuthor = newAuthorInput.value.trim();

  if (newText === "" || newAuthor === "") {
    alert("Plese enter both quote and author.");
    return;
  }

  quotes.push({
    text: newText,
    author: newAuthor,
  });
  localStorage.setItem("quotes", JSON.stringify(quotes));

  alert("Quote added successfully!");

  newQuoteInput.value = "";
  newAuthorInput.value = "";
});
