const button = document.querySelector(".firstEvent");
console.log(button);

button.addEventListener("click", () => {
  console.log("hello world");
});

const words = ["existing", "word"];
const wordList = document.querySelector(".list");

const render = () => {
  const wordElements = words.map((word) => {
    return `<span>${word}</span>`;
  });
  wordList.innerHTML = wordElements.join("");
};

const form = document.querySelector("form");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const word = data.get("word");
  console.log(word);
  words.push(word);
  console.log("my array of words --> ", words);
  form.reset();
  render();
});

render();

const darkMode = document.querySelector(".dark");
darkMode.addEventListener("click", () => {
  console.log(darkMode.checked);
  const body = document.querySelector("body");
  if (darkMode.checked) {
    body.classList.add("darkMode");
    body.classList.remove("lightMode");
  } else {
    body.classList.add("lightMode");
    body.classList.remove("darkMode");
  }
});
