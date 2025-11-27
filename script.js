let todolist = [];

function addtoList() {
    const itemInput = document.getElementById("item");
    const prioritySelect = document.getElementById("type");
    const itemText = itemInput.value.trim();
    const priority = prioritySelect.value;

    if (itemText === "") {
        alert("Please enter a to-do item.");
        return;
    }

    todolist.push({ itemText, priority });
    itemInput.value = "";
    renderList(todolist);
}

function renderList(listToShow) {
    const display = document.getElementById("addEntry");
    display.innerHTML = "";

    listToShow.forEach((todo, index) => {
        const li = document.createElement("li");
        li.textContent = `${todo.itemText} [${todo.priority} Priority]`;

        if (todo.priority === "High") li.style.color = "red";
        else if (todo.priority === "Medium") li.style.color = "orange";
        else li.style.color = "green";

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.onclick = function () {
            todolist.splice(index, 1);
            renderList(todolist);
        };

        li.appendChild(deleteBtn);
        display.appendChild(li);
    });
}


