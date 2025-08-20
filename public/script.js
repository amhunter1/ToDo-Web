let todos = [];
let notes = [];
let editingNoteId = null;

const todoInput = document.getElementById('todoInput');
const addTodoBtn = document.getElementById('addTodoBtn');
const todoList = document.getElementById('todoList');
const completedCount = document.getElementById('completedCount');
const totalCount = document.getElementById('totalCount');

const addNoteBtn = document.getElementById('addNoteBtn');
const noteForm = document.getElementById('noteForm');
const noteTitle = document.getElementById('noteTitle');
const noteContent = document.getElementById('noteContent');
const saveNoteBtn = document.getElementById('saveNoteBtn');
const cancelNoteBtn = document.getElementById('cancelNoteBtn');
const notesList = document.getElementById('notesList');

addTodoBtn.addEventListener('click', addTodo);
todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTodo();
});

addNoteBtn.addEventListener('click', () => {
    noteForm.classList.remove('hidden');
});

saveNoteBtn.addEventListener('click', saveNote);
cancelNoteBtn.addEventListener('click', () => {
    noteForm.classList.add('hidden');
    clearNoteForm();
});

function addTodo() {
    const text = todoInput.value.trim();
    if (!text) return;

    const todo = {
        id: Date.now(),
        text: text,
        completed: false,
        createdAt: new Date()
    };

    todos.push(todo);
    todoInput.value = '';
    renderTodos();
    updateCounter();
}

function toggleTodo(id) {
    todos = todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    renderTodos();
    updateCounter();
}

function deleteTodo(id) {
    todos = todos.filter(todo => todo.id !== id);
    renderTodos();
    updateCounter();
}

function renderTodos() {
    if (todos.length === 0) {
        todoList.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">⏰</div>
                <p>Henüz görev eklenmemiş.</p>
                <p class="empty-subtitle">Yukarıdan yeni bir görev ekleyebilirsin!</p>
            </div>
        `;
        return;
    }

    todoList.innerHTML = todos.map(todo => `
        <div class="todo-item">
            <div class="todo-checkbox ${todo.completed ? 'completed' : ''}" onclick="toggleTodo(${todo.id})"></div>
            <span class="todo-text ${todo.completed ? 'completed' : ''}">${todo.text}</span>
            <span class="todo-time">${todo.createdAt.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}</span>
            <button class="todo-delete" onclick="deleteTodo(${todo.id})">🗑️</button>
        </div>
    `).join('');
}

function updateCounter() {
    const completed = todos.filter(todo => todo.completed).length;
    completedCount.textContent = completed;
    totalCount.textContent = todos.length;
}

function saveNote() {
    const title = noteTitle.value.trim();
    const content = noteContent.value.trim();
    
    if (!title || !content) return;

    if (editingNoteId) {
        notes = notes.map(note =>
            note.id === editingNoteId
                ? { ...note, title, content, updatedAt: new Date() }
                : note
        );
        editingNoteId = null;
    } else {
        const note = {
            id: Date.now(),
            title,
            content,
            createdAt: new Date(),
            updatedAt: new Date()
        };
        notes.unshift(note);
    }

    noteForm.classList.add('hidden');
    clearNoteForm();
    renderNotes();
}

function editNote(id) {
    const note = notes.find(n => n.id === id);
    if (!note) return;

    editingNoteId = id;
    noteTitle.value = note.title;
    noteContent.value = note.content;
    noteForm.classList.remove('hidden');
}

function deleteNote(id) {
    notes = notes.filter(note => note.id !== id);
    renderNotes();
}

function clearNoteForm() {
    noteTitle.value = '';
    noteContent.value = '';
    editingNoteId = null;
}

function renderNotes() {
    if (notes.length === 0) {
        notesList.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">📝</div>
                <p>Henüz not eklenmemiş.</p>
                <p class="empty-subtitle">Yukarıdan yeni bir not ekleyebilirsin!</p>
            </div>
        `;
        return;
    }

    notesList.innerHTML = notes.map(note => `
        <div class="note-item">
            <div class="note-header">
                <h3 class="note-title">${note.title}</h3>
                <div class="note-actions-small">
                    <button class="edit-btn" onclick="editNote(${note.id})">✏️</button>
                    <button class="delete-btn" onclick="deleteNote(${note.id})">🗑️</button>
                </div>
            </div>
            <p class="note-content">${note.content}</p>
            <div class="note-dates">
                <span>Oluşturuldu: ${note.createdAt.toLocaleDateString('tr-TR')} ${note.createdAt.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}</span>
                ${note.updatedAt > note.createdAt ? `<span>Güncellendi: ${note.updatedAt.toLocaleDateString('tr-TR')} ${note.updatedAt.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}</span>` : ''}
            </div>
        </div>
    `).join('');
}
renderTodos();
renderNotes();
updateCounter();
