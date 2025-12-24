const list = document.querySelector(".todolist");
const addbutton = document.querySelector(".addbutton");
const inputelement = document.querySelector(".inputelement");
const allBtn = document.querySelector(".all");
const activeBtn = document.querySelector(".active");
const completedBtn = document.querySelector(".completed");

let toDoArray = [];
let filter = "all"; // all | active | completed

addbutton.addEventListener("click", addTodoItems);
allBtn.addEventListener("click", () => { filter = "all"; render(); });
activeBtn.addEventListener("click", () => { filter = "active"; render(); });
completedBtn.addEventListener("click", () => { filter = "completed"; render(); });

function addTodoItems() {
    const input = inputelement.value.trim();
    if (input === "") return;
    toDoArray.push({ text: input, completed: false });
    inputelement.value = "";
    render();
}

function render() {
    list.innerHTML = "";

    // Apply filters
    const filtered = toDoArray.filter(item => {
        if (filter === "active") return !item.completed;
        if (filter === "completed") return item.completed;
        return true;
    });

    filtered.forEach((item, i) => {
        const divElement = document.createElement("div");
        const listElement = document.createElement("li");
        listElement.textContent = item.text;

        // strike-through if completed
        if (item.completed) {
            listElement.style.textDecoration = "line-through";
            listElement.style.color = "gray";
        }

        // complete button
        const completeButton = document.createElement("button");
        completeButton.textContent = "Complete";
        completeButton.addEventListener("click", () => {
            item.completed = true;
            render();
        });

        // delete button
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", () => {
            const index = toDoArray.indexOf(item);
            toDoArray = [
                ...toDoArray.slice(0, index),
                ...toDoArray.slice(index + 1)
            ];
            render();
        });

        divElement.appendChild(listElement);
        divElement.appendChild(completeButton);
        divElement.appendChild(deleteButton);
        list.appendChild(divElement);
    });
}
