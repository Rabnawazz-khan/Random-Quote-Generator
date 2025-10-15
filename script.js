const quoteEl = document.getElementById("quote");
const authorEl = document.getElementById("author");
const btn = document.getElementById("new-quote");

async function getQuote() {
  quoteEl.innerText = "Loading...";
  authorEl.innerText = "";

  try {
    //API
    const response = await fetch("https://api.quotable.io/random");
    const data = await response.json();

    quoteEl.innerText = `"${data.content}"`;
    authorEl.innerText = `- ${data.author}`;
  } catch (error) {
    quoteEl.innerText = "Failed to load quote 😞";
    authorEl.innerText = "";
    console.error("Error fetching quote:", error);
  }
}

btn.addEventListener("click", getQuote);

// Load first quote automatically
getQuote();
