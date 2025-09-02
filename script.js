function createList(inputVal) {
  let li = document.createElement("li");
  let checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  let span = document.createElement("span");
  span.innerText = inputVal;
  let close = document.createElement("span");
  close.innerText = "❌";
  // let label = document.createElement("label");

  let ul = document.getElementById("todoList");
  ul.appendChild(li);
  // li.appendChild(label);
  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(close);
  // return li;
}

function setUpEventDelegation(todoArr) {
  let ul = document.getElementById("todoList");

  ul.addEventListener("change", function (e) {
    if (e.target && e.target.type === "checkbox") {
      let li = e.target.closest("li");
      let span = li.querySelector("span");
      span.style.textDecoration = e.target.checked ? "line-through" : "none";
    }
  });

  ul.addEventListener("click", function (e) {
    if (e.target && e.target.textContent === "❌") {
      let li = e.target.closest("li");
      let span = li.querySelector("span");
      let removedTodo = span.innerText;
      li.remove();
      todoArr = todoArr.filter((todo) => todo !== removedTodo);
      localStorage.setItem("todo", JSON.stringify(todoArr));
    }
  });
}

function addTodo() {
  let existingTodo = JSON.parse(localStorage.getItem("todo")) || [];
  let input = document.getElementById("todo");
  if (input.value.trim() === "") return;
  createList(input.value);

  existingTodo.push(input.value); //pushing item to arr for localstorage
  localStorage.setItem("todo", JSON.stringify(existingTodo));

  setUpEventDelegation(existingTodo);

  input.value = "";
}

window.onload = function () {
  let todoArr = [];
  todoArr = JSON.parse(localStorage.getItem("todo")) || [];

  for (let i in todoArr) {
    createList(todoArr[i]);
  }
  setUpEventDelegation(todoArr);
};
