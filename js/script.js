let num = Math.floor(Math.random() * 10) + 1;

const user = document.querySelector("#gn");
const check = document.querySelector("#check");
const restart = document.querySelector("#restart");
const result = document.querySelector("#result");
let inputTime = 3;
let gameResult = "";

check.addEventListener("click", () => {
  if (!user.value.trim() || isNaN(user.value)) {
    user.style.background = "red";
    user.style.color = "white";
    result.innerText = " Please Enter a Valid Number";
    result.style.color = "red";
    user.addEventListener("click", () => {
      user.style.background = "";
      user.style.color = "";
      user.value = "";
      result.innerText = "";

      result.innerText = "";
    });
    return;
  } else {
    inputTime--;
    if (Number(user.value) === num) {
      user.style.background = "green";
      user.style.color = "white";
      check.style.pointerEvents = "none";
      check.style.opacity = "0.5";
      check.style.cursor = "not-allowed";
      user.style.pointerEvents = "none";
      result.style.color = "Green";
      result.innerText = "Correct Number";
      gameResult = "win";
    } else if (Number(inputTime) === 0) {
      user.style.pointerEvents = "none";
      user.style.opacity = "0.5";
      user.style.cursor = "not-allowed";
      check.style.pointerEvents = "none";
      check.style.opacity = "0.5";
      check.style.cursor = "not-allowed";
      result.innerText = " Loose to play again please Restart the Game ";
      gameResult = "lose";
    } else if (Number(user.value) > num) {
      result.innerText = "Too High";
    } else {
      result.innerText = "Too Low";
    }
  }
});
restart.addEventListener("click", () => {
  num = Math.floor(Math.random() * 10) + 1;
  inputTime = 3;
  user.value = "";
  result.innerText = "";
  user.style.pointerEvents = "";
  user.style.opacity = "";
  user.style.cursor = "";
  check.style.pointerEvents = "";
  check.style.opacity = "";
  check.style.cursor = "";
  user.style.background = "";
  user.style.color = "";
  if (gameResult === "win") {
    result.innerText = "Good Luck Again Winner";
  } else {
    result.innerText = "Good Luck this time";
  }
  gameResult = "";
});
