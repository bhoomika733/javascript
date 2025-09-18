const title = document.getElementById("title");
consttextBtn = document.getElementById("textBtn");
constcolorBtn = document.getElementById("colorBtn");

textBtn.addEventListener("click", () => {
title.innerText = "Hello Engineer!";
});

colorBtn.addEventListener("click", () => {
document.body.style.backgroundColor = "lightblue";
});
