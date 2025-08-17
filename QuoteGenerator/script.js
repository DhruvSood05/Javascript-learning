const api_url = "https://quotes-api-self.vercel.app/quote";

const quote = document.getElementById("quote");
const author = document.getElementById("author");
const newBtn = document.getElementById("newBtn");
const tweetBtn = document.getElementById("tweetBtn");

async function getQuote(url) {
  const response = await fetch(url);
  var data = await response.json();
  console.log(data);
  quote.innerHTML = `" ${data.quote} "`;
  author.innerHTML = `-- ${data.author}`;
}

function tweet() {
  window.open(
    `https://twitter.com/intent/tweet?text= ${quote.innerHTML} \n\n\n by ${author.innerHTML}`,
    "Tweet Window",
    "width=600, height=300"
  );
}

newBtn.addEventListener("click", async () => {
  await getQuote(api_url);
});

tweetBtn.addEventListener("click", () => {
  tweet();
});

getQuote(api_url);
