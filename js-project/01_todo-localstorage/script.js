document.addEventListener('DOMContentLoaded', () => {
  const todoInput = document.getElementById("todo-input");
  const addTaskBtn = document.getElementById("add-task-btn");
  const todoList = document.getElementById("todo-list");

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach(task =>renderTask(task))

  addTaskBtn.addEventListener("click", () => {
    const taskText = todoInput.value.trim(); // it removes extra spaces from input
    if (taskText === "") return;// it removes empty input

    const newTask = { // new object is created
      id: Date.now(),
      text: taskText,
      completed: false,
    };
    tasks.push(newTask);
    saveTasks();
    renderTask(newTask);
    todoInput.value = ""; // clears input from
    console.log(tasks);
  });
  function renderTask(task) {
    const li = document.createElement("li");// it creates <li></li>
    li.setAttribute("data-id", task.id);// it adds custom attributes like data-id = 1234 
    li.innerHTML = `
    <span>${task.text}</span>
    <button>delete</button>`; // it creates the html inside li
    li.addEventListener('click',(e)=>{
      if (e.target.tagName == "BUTTON") return;
      task.completed = ! task.completed; // it change the boolean value of task
      li.classList.toggle("completed"); // it removes the css class
      saveTasks();
    })
    li.querySelector("button").addEventListener("click", (e) => {
      e.stopPropagation();// it stops removing of task when clicking on button. stops toggler
      tasks = tasks.filter(t => t.id !== task.id); // it matches t.id with current task id and filter it
      // filte keeps the task expect matching one
      li.remove();
      saveTasks();
    });

    todoList.appendChild(li);
  }

  function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks)); // we can store data locally in this
  } //  JSON.stringify = it converts object into string
})