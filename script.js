const todoInput = document.querySelector('.todo-input');
const addbtn = document.querySelector('.add-btn');
const todoList = document.querySelector('.todo-list');
const progressBar = document.querySelector('#progress-bar');
const tasksCompletedText = document.querySelector('#tasks-completed');
const historyList = document.querySelector('.history-list');

let taskArray = [];
let historyArray = [];
let completedCount = 0;

// Remove the hardcoded fake task from HTML when the JS loads
todoList.innerHTML = '';
historyList.innerHTML = ''; // Clean slate for history list too

// ==========================================
// 1. LOADING FROM THE SAFE (When page opens)
// ==========================================

// A. Load Active Tasks
const loadedTasks = localStorage.getItem('savedTasks');
if (loadedTasks !== null) {
    taskArray = JSON.parse(loadedTasks);
    taskArray.forEach(task => {
        renderTaskOnScreen(task);
    });
}

// B. Load History Tasks
const loadedHistory = localStorage.getItem('savedHistory');
if (loadedHistory !== null) {
    historyArray = JSON.parse(loadedHistory);
    historyArray.forEach(task => {
        renderHistoryOnScreen(task);
        completedCount++; // Restore our progress count based on old history!
    });
    
    // Restore the Progress Bar visuals to match our history!
    tasksCompletedText.textContent = completedCount;
    let newWidth = completedCount * 10;
    if (newWidth > 100) newWidth = 100;
    progressBar.style.width = newWidth + '%';
}


// ==========================================
// 2. ADDING A BRAND NEW TASK
// ==========================================
addbtn.addEventListener('click', () => {
    const todoText = todoInput.value;
    
    if (todoText === '') {
        alert('ruona needs u to input something');
    } else {
        taskArray.push(todoText);
        localStorage.setItem('savedTasks', JSON.stringify(taskArray));
        renderTaskOnScreen(todoText);
        todoInput.value = '';
    }
});


// ==========================================
// 3. THE MAIN HTML FACTORY (Active Tasks)
// ==========================================
function renderTaskOnScreen(taskText) {
    const li = document.createElement('li');
    const span = document.createElement('span');
    const btn = document.createElement('button');

    span.textContent = taskText;
    btn.textContent = 'Done'; // Changed this from 'Delete' to 'Done'!

    li.classList.add('todo-item');
    span.classList.add('todo-text');
    btn.classList.add('delete-btn');

    li.appendChild(span);
    li.appendChild(btn);
    todoList.appendChild(li);

    // Give the 'Done' button its brain
    btn.addEventListener('click', () => {
        // 1. Wipe it off the active screen
        li.remove();
        
        // 2. Erase it from the Active Array
        taskArray = taskArray.filter(t => t !== taskText);
        localStorage.setItem('savedTasks', JSON.stringify(taskArray));

        // 3. ✨ NEW: PUSH TO HISTORY ARRAY ✨
        historyArray.push(taskText);
        localStorage.setItem('savedHistory', JSON.stringify(historyArray));
        renderHistoryOnScreen(taskText);

        // 4. Update the Progress Bar
        completedCount++;
        tasksCompletedText.textContent = completedCount;
        
        let newWidth = completedCount * 10;
        if (newWidth > 100) newWidth = 100; 
        progressBar.style.width = newWidth + '%';
    });
}


// ==========================================
// 4. THE HISTORY HTML FACTORY (Faded items)
// ==========================================
function renderHistoryOnScreen(taskText) {
    // History items just need the box (li) and the text (span), no buttons!
    const li = document.createElement('li');
    const span = document.createElement('span');
    
    span.textContent = taskText;
    li.classList.add('history-item'); // This gives it the faded look
    
    li.appendChild(span);
    historyList.appendChild(li);
}
