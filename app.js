let taskList = document.getElementById("taskList");
let taskInput = document.getElementById("taskInput");

window.onload = () => {
let savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
savedTasks.forEach(task => createTaskElement(task.text, task.completed));
};

function addTask() {
let taskText = taskInput.value.trim();
if (taskText === "") return;

createTaskElement(taskText, false);

saveTasks();
taskInput.value = "";
}

function createTaskElement(text, completed) {
let li = document.createElement("li");
li.textContent = text;

if (completed) li.classList.add("completed");
  // Göreve tıklayınca tamamlandı yapacak
li.onclick = () => {
li.classList.toggle("completed");
saveTasks();
};

// Silme butonum
let deleteBtn = document.createElement("span");
deleteBtn.textContent = "Sil";
deleteBtn.classList.add("delete-btn");
deleteBtn.onclick = (e) => {
e.stopPropagation(); 
li.remove();
  };

li.appendChild(deleteBtn);
taskList.appendChild(li);
}

function saveTasks() {
let tasks = [];
document.querySelectorAll("li").forEach(li => {
tasks.push({
text: li.childNodes[0].textContent.trim(),
completed: li.classList.contains("completed")
});
});
localStorage.setItem("tasks", JSON.stringify(tasks));
}
saveTasks();
