// Selecting elements
let input = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");
let taskList = document.getElementById("taskList");

// Add task when button is clicked
addBtn.addEventListener("click", function() {
    let task = input.value.trim();

    // Prevent empty task
    if (task === "") {
        alert("Task cannot be empty!");
        return;
    }

    // Create list item
    let li = document.createElement("li");

    // Task text
    let span = document.createElement("span");
    span.textContent = task;

    // Complete button
    let completeBtn = document.createElement("button");
    completeBtn.textContent = "Complete";
    completeBtn.style.marginRight = "10px";

    // Delete button
    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.style.background = "red";
    deleteBtn.style.color = "white";

    // Append elements
    li.append(span, completeBtn, deleteBtn);
    taskList.append(li);

    // Clear input
    input.value = "";

    // Complete task functionality
    completeBtn.addEventListener("click", function() {
        span.classList.toggle("completed");
    });

    // Delete task functionality
    deleteBtn.addEventListener("click", function() {
        li.remove();
    });
});
