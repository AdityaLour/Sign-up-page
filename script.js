const registerBtn = document.getElementById("register");
const loginBtn = document.getElementById("sign-in-button");
const container = document.getElementById("container");

registerBtn.addEventListener("click", () => {
  container.classList.add("active");
});

loginBtn.addEventListener("click", () => {
  container.classList.remove("active");
});
