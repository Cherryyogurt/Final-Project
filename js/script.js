const calcBtn = document.getElementById("calc-btn");
const pageSelect = document.getElementById("page-select");

function divideHours(hours, classes) {
  const minutes = hours * 60;
  return (minutes / classes) / 60;
}

function addListItem(list, text) {
  const li = document.createElement("li");
  li.textContent = text;
  list.appendChild(li);
}

function calculate() {
  const hoursInput = document.getElementById("total-hours");
  const classesInput = document.getElementById("subjects");
  const msg = document.getElementById("error-msg");
  const list = document.getElementById("result-list");

  hoursInput.classList.remove("invalid-input");
  classesInput.classList.remove("invalid-input");
  msg.classList.remove("error-text");
  msg.textContent = "";
  list.textContent = "";

  const hours = Number(hoursInput.value);
  const classes = Number(classesInput.value);

  if (hoursInput.value === "" || isNaN(hours) || hours <= 0) {
    hoursInput.classList.add("invalid-input");
    msg.classList.add("error-text");
    msg.textContent = "enter a number greater than 0.";
    return;
  }

  if (classesInput.value === "" || isNaN(classes) || classes <= 0) {
    classesInput.classList.add("invalid-input");
    msg.classList.add("error-text");
    msg.textContent = " enter a  number greater than 0.";
    return;
  }

  const result = divideHours(hours, classes);

  if (result >= 2) {
    msg.textContent = "remember to take breaks and go to bed early";
  } 

  for (let i = 1; i <= classes; i++) {
    addListItem(list, "Subject " + i + ": " + result.toFixed(1) + " hours");
  }
}

calcBtn.addEventListener("click", calculate);

if (pageSelect) {
  pageSelect.addEventListener("change", function () {
    window.location.href = pageSelect.value;
  });
}
