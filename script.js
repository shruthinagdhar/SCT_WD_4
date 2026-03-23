let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function save(){
localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask(){

let text = document.getElementById("taskInput").value.trim();
let time = document.getElementById("taskTime").value;
let priority = document.getElementById("priority").value;
let category = document.getElementById("category").value;

if(text === ""){
alert("Enter task");
return;
}

tasks.push({
text,
time,
priority,
category,
completed:false
});

save();
renderTasks();

document.getElementById("taskInput").value="";
document.getElementById("taskTime").value="";
document.getElementById("category").value="";
}

function renderTasks(){

let list = document.getElementById("taskList");
let search = document.getElementById("search").value.toLowerCase();
let filter = document.getElementById("filter").value;

list.innerHTML="";

let completedCount = 0;

tasks.forEach((task,index)=>{

if(!task.text.toLowerCase().includes(search)) return;

if(filter==="completed" && !task.completed) return;
if(filter==="pending" && task.completed) return;

let li = document.createElement("li");

if(task.completed) li.classList.add("completed");

let header = document.createElement("div");
header.className="task-header";

let title = document.createElement("span");
title.innerText=task.text;

let pr = document.createElement("span");
pr.innerText=task.priority;
pr.className="priority-"+task.priority.toLowerCase();

header.appendChild(title);
header.appendChild(pr);

let info = document.createElement("small");
info.innerText = `${task.category} | ${task.time}`;

let btns = document.createElement("div");
btns.className="buttons";

let done = document.createElement("button");
done.innerText="✔";
done.className="done";
done.onclick=()=>toggle(index);

let edit = document.createElement("button");
edit.innerText="Edit";
edit.className="edit";
edit.onclick=()=>editTask(index);

let del = document.createElement("button");
del.innerText="Delete";
del.className="delete";
del.onclick=()=>deleteTask(index);

btns.append(done,edit,del);

li.append(header,info,btns);
list.appendChild(li);

if(task.completed) completedCount++;

});

updateProgress(completedCount);
}

function toggle(i){
tasks[i].completed = !tasks[i].completed;
save();
renderTasks();
}

function deleteTask(i){
tasks.splice(i,1);
save();
renderTasks();
}

function editTask(i){
let newText = prompt("Edit task", tasks[i].text);
if(newText){
tasks[i].text = newText;
save();
renderTasks();
}
}

function updateProgress(done){
let total = tasks.length;
let percent = total ? (done/total)*100 : 0;
document.getElementById("progressBar").style.width = percent + "%";
}

renderTasks();