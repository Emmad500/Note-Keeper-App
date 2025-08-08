let notes = []

function addNote() {
    const noteInput = document.getElementById('noteInput');
    const text = noteInput.value.trim();
    if (text) {
        notes.push(text);
        noteInput.value = '';
        renderNotes(true);
    }
}

function deleteNotes(index) {
    notes.splice(index, 1);
    renderNotes();
}

window.onload = () => {
    const saved = localStorage.getItem('notes');
    if (saved) {
        notes = JSON.parse(saved);
    }
    renderNotes();
};

function renderNotes() {
    localStorage.setItem('notes', JSON.stringify(notes));
    const container = document.getElementById('notesContainer');
    container.innerHTML = '';
    notes.forEach((note, index) => {
        container.innerHTML += `
        <div class="note">
            <p>${note}</p>
            <button onclick="deleteNotes(${index})">Delete</button>
        </div>
    `;
    });
}