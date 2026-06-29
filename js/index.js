// Exempel 1
// const user = {
//   name: "Anna",
//   age: 25,
// };

// localStorage.setItem("user", JSON.stringify(user));

// // När du hämtar tillbaka datan använder du JSON.parse().
// const savedUser = JSON.parse(localStorage.getItem("user"));
// console.log(savedUser.name); // Anna
// console.log(savedUser.age); // 25

// Exempel 2
// Läs namn från användaren och spara det i localStorage.
// När sidan laddas, hämta namnet och visa det på sidan.
const nameInput = document.querySelector("#nameInput");
const saveButton = document.querySelector("#saveButton");
const message = document.querySelector("#message");

// 1. Hämta sparat namn när sidan laddas
const savedName = localStorage.getItem("name");

if (savedName !== null) {
  message.textContent = `Välkommen tillbaka, ${savedName}!`;
}

// 2. Spara nytt namn när användaren klickar
saveButton.addEventListener("click", () => {
  const name = nameInput.value;
  localStorage.setItem("name", name);
  message.textContent = `Namnet ${name} har sparats.`;
});
