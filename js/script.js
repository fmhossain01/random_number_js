let num = Math.floor(Math.random() * 10) + 1;

const user = document.querySelector("#gn");
const check = document.querySelector("#check");
const restart = document.querySelector("#restart");
const result = document.querySelector("#result");
let inputTime = 3;
check.addEventListener("click", () => {
  if (!user.value.trim() || isNaN(user.value)) {
    user.style.background = "red";
    result.innerText = " Please Enter a Valid Number";
    return;
  } else {
    inputTime--;
    if (Number(inputTime) === 0) {
      user.style.pointerEvents = "none";
      user.style.opacity = "0.5";
      user.style.cursor = "not-allowed";
      check.style.pointerEvents = "none";
      check.style.opacity = "0.5";
      check.style.cursor = "not-allowed";
      result.innerText = " Loose to play again please Restart the Game ";
    } else if (Number(user.value) === num) {
      user.style.background = "green";
      user.style.color = "white";

      result.innerText = "Correct Number";
    } else if (Number(user.value) > num) {
      result.innerText = "Too High";
    } else {
      result.innerText = "Too Low";
    }
  }
});
restart.addEventListener("click", () => {
  num = Math.floor(Math.random() * 10) + 1;

  user.value = "";
  result.innerText = "";
  user.style.pointerEvents = "";
  user.style.opacity = "";
  user.style.cursor = "";
  check.style.pointerEvents = "";
  check.style.opacity = "";
  check.style.cursor = "";
  result.innerText = "Good Luck this time";
  user.style.background = "";
  user.style.color = "";
});
