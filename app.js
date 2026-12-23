
const quotes = [{
    q: "Seeking knowledge is an obligation upon every Muslim.",
    a: "Hadith"
},

{
    q: "Learning to code teaches the mind how to think.",
    a: "Steve Jobs"
},

{
    q: "Practice makes a person perfect.",
    a: "Proverb"
}];

document.querySelector("#newQuote").addEventListener("click", () => {
    const r = quotes[Math.floor(Math.random() * quotes.length)];
    document.querySelector("#quote").textContent = r.q;
    document.querySelector("#author").textContent = "- " + r.a;
});

