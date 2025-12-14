const STORAGE_KEY = "books";

document.addEventListener("DOMContentLoaded", init);

function init() {
  getFromLocalStorage();
  normalizeBooks();
  renderBooks();
}

// --- Render ---
function renderBooks() {
  const root = document.getElementById("book-container");
  root.innerHTML = "";
  for (let i = 0; i < books.length; i++) {
    root.insertAdjacentHTML("beforeend", getBookTemplate(i));
    // zielgenaue Initial-Updates (IDs existieren erst ab jetzt):
    renderLikes(i);
    // Kommentare sind bereits im Template via commentsHTML(i) enthalten
  }
}

// --- Likes ---
function toggleLikes(i) {
  const b = books[i];
  b.liked = !b.liked;
  b.likes += b.liked ? 1 : -1;
  saveToLocalStorage();
  renderLikes(i); // nur diese Karte updaten
}

function renderLikes(i) {
  const likesRef = document.getElementById(`likes_${i}`);
  const heartRef = document.getElementById(`heart_${i}`);
  if (!likesRef || !heartRef) return;
  likesRef.textContent = books[i].likes;
  heartRef.textContent = getHeartIcon(i);
}

// --- Kommentare ---
function addComment(i) {
  const input = document.getElementById(`comment_input_${i}`);
  const text = (input?.value ?? "").trim();
  if (!text) return;

  books[i].comments.push({ name: "Guest", comment: text });
  saveToLocalStorage();

  const box = document.getElementById(`comments_${i}`);
  if (box) box.innerHTML = commentsHTML(i);
  if (input) input.value = "";
}

// --- Storage ---
function saveToLocalStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
}

function getFromLocalStorage() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return;
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) books = parsed;
  } catch {
    // defektes JSON ignorieren -> mit Default weiter
  }
}

// --- Daten säubern/auffüllen ---
function normalizeBooks() {
  if (!Array.isArray(books)) books = [];
  books.forEach(b => {
    b.price = Number.isFinite(b.price) ? b.price : 0;
    b.likes = Number.isFinite(b.likes) ? b.likes : 0;
    b.liked = !!b.liked;
    b.comments = Array.isArray(b.comments) ? b.comments : [];
  });
}
