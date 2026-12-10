let num = Math.floor(Math.random() * 10) + 1;

const user = document.querySelector("#gn");
const check = document.querySelector("#check");
const restart = document.querySelector("#restart");
const result = document.querySelector("#result");

check.addEventListener("click", () => {
  if (user.value.trim() === "" || isNaN(user.value)) {
    result.innerText = "❌ Please Enter a Valid Number";
  } else if (Number(user.value) === num) {
    result.innerText = "🎉 Correct Number";
  } else if (Number(user.value) > num) {
    result.innerText = "Too High";
  } else {
    result.innerText = "Too Low";
  }
});
restart.addEventListener("click", () => {
  num = Math.floor(Math.random() * 10) + 1;

  user.value = "";
  result.innerText = "";
});
