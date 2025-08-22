function addTask() {
    const taskList = document.getElementById("taskList");
    const input = document.getElementById("inputTask");
    const inputValue = input.value.trim();

    if (inputValue === "") {
        alert("Please enter a task before adding.");
        return;
    }

    const newTask = document.createElement("li");

    const taskText = document.createElement("span");
    taskText.textContent = inputValue;

    const delBtn = document.createElement("buttons");
    delBtn.textContent = "Delete";
    delBtn.classList.add("deleteBtn");
    delBtn.onclick = function () {
        newTask.remove();
    };

    newTask.appendChild(taskText);
    newTask.appendChild(delBtn);

    taskList.insertBefore(newTask, taskList.querySelector(".deleteAllLi"));

    input.value = "";

    if (!document.querySelector(".deleteAllLi")) {
        addDeleteAllButton();
    }
}

function deleteAll() {
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";
}

function addDeleteAllButton() {
    const taskList = document.getElementById("taskList");

    const deleteAllLi = document.createElement("li");
    deleteAllLi.classList.add("deleteAllLi");
    deleteAllLi.style.justifyContent = "center";

    const deleteAllBtn = document.createElement("button");
    deleteAllBtn.textContent = "Delete All";
    deleteAllBtn.classList.add("buttondelete");
    deleteAllBtn.onclick = deleteAll;

    deleteAllLi.appendChild(deleteAllBtn);
    taskList.appendChild(deleteAllLi);
}
