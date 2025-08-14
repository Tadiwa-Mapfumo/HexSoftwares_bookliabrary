const books = [
  { id: 1, title: "1984", author: "George Orwell", category: "fiction", read: false },
  { id: 2, title: "A Brief History of Time", author: "Stephen Hawking", category: "science", read: false },
  { id: 3, title: "Sapiens", author: "Yuval Noah Harari", category: "history", read: false },
  { id: 4, title: "The Great Gatsby", author: "F. Scott Fitzgerald", category: "fiction", read: false },
  { id: 5, title: "Educated", author: "Tara Westover", category: "nonfiction", read: false },
  { id: 6, title: "Ulysses", author: "James Joyce", category: "fiction", read: false },
  { id: 7, title: "In Search of Lost Time", author: "Marcel Proust", category: "fiction", read: false },
  { id: 8, title: "The Catcher in the Rye", author: "J.D. Salinger", category: "fiction", read: false },
  { id: 9, title: "Don Quixote", author: "Miguel de Cervantes", category: "fiction", read: false },
  { id: 10, title: "One Hundred Years of Solitude", author: "Gabriel García Márquez", category: "fiction", read: false },
  { id: 11, title: "Crime and Punishment", author: "Fyodor Dostoevsky", category: "fiction", read: false },
  { id: 12, title: "Moby-Dick", author: "Herman Melville", category: "fiction", read: false },
  { id: 13, title: "War and Peace", author: "Leo Tolstoy", category: "fiction", read: false },
  { id: 14, title: "Pride and Prejudice", author: "Jane Austen", category: "fiction", read: false },
  { id: 15, title: "To Kill a Mockingbird", author: "Harper Lee", category: "fiction", read: false },
  { id: 16, title: "The Hobbit", author: "J.R.R. Tolkien", category: "fantasy", read: false },
  { id: 17, title: "Brave New World", author: "Aldous Huxley", category: "fiction", read: false },
  { id: 18, title: "The Brothers Karamazov", author: "Fyodor Dostoevsky", category: "fiction", read: false },
  { id: 19, title: "Les Misérables", author: "Victor Hugo", category: "fiction", read: false },
  { id: 20, title: "Anna Karenina", author: "Leo Tolstoy", category: "fiction", read: false },
  { id: 21, title: "Meditations", author: "Marcus Aurelius", category: "philosophy", read: false },
  { id: 22, title: "The Art of War", author: "Sun Tzu", category: "philosophy", read: false },
  { id: 23, title: "The Divine Comedy", author: "Dante Alighieri", category: "poetry", read: false },
  { id: 24, title: "The Odyssey", author: "Homer", category: "poetry", read: false },
  { id: 25, title: "The Iliad", author: "Homer", category: "poetry", read: false },
  { id: 26, title: "Fahrenheit 451", author: "Ray Bradbury", category: "fiction", read: false },
  { id: 27, title: "Jane Eyre", author: "Charlotte Brontë", category: "fiction", read: false },
  { id: 28, title: "Wuthering Heights", author: "Emily Brontë", category: "fiction", read: false },
  { id: 29, title: "Frankenstein", author: "Mary Shelley", category: "fiction", read: false },
  { id: 30, title: "The Road", author: "Cormac McCarthy", category: "fiction", read: false },
  { id: 31, title: "Dracula", author: "Bram Stoker", category: "fiction", read: false },
  { id: 32, title: "The Picture of Dorian Gray", author: "Oscar Wilde", category: "fiction", read: false },
  { id: 33, title: "Slaughterhouse-Five", author: "Kurt Vonnegut", category: "fiction", read: false },
  { id: 34, title: "The Old Man and the Sea", author: "Ernest Hemingway", category: "fiction", read: false },
  { id: 35, title: "Lolita", author: "Vladimir Nabokov", category: "fiction", read: false },
  { id: 36, title: "The Grapes of Wrath", author: "John Steinbeck", category: "fiction", read: false },
  { id: 37, title: "The Sound and the Fury", author: "William Faulkner", category: "fiction", read: false },
  { id: 38, title: "A Tale of Two Cities", author: "Charles Dickens", category: "fiction", read: false },
  { id: 39, title: "Great Expectations", author: "Charles Dickens", category: "fiction", read: false },
  { id: 40, title: "Catch-22", author: "Joseph Heller", category: "fiction", read: false }
];


const bookListEl = document.getElementById("bookList");
const searchInput = document.getElementById("search");
const categoryFilter = document.getElementById("categoryFilter");
const historyListEl = document.getElementById("historyList");

let readHistory = [];

function renderBooks() {
  const searchTerm = searchInput.value.toLowerCase();
  const category = categoryFilter.value;

  bookListEl.innerHTML = "";

  const filteredBooks = books.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchTerm) || book.author.toLowerCase().includes(searchTerm);
    const matchesCategory = category === "all" || book.category === category;
    return matchesSearch && matchesCategory;
  });

  if (filteredBooks.length === 0) {
    bookListEl.innerHTML = "<p>No books found.</p>";
    return;
  }

  filteredBooks.forEach((book, index) => {
    const bookCard = document.createElement("div");
    bookCard.classList.add("book-card", "fade-in");

    // Stagger fade-in animation
    bookCard.style.animationDelay = `${index * 100}ms`;

    if (book.read) {
      bookCard.style.opacity = "0.5";
      bookCard.style.cursor = "default";
    }

    bookCard.innerHTML = `
      <div class="book-title">${book.title}</div>
      <div class="book-author">by ${book.author}</div>
      <div class="book-category">${book.category.charAt(0).toUpperCase() + book.category.slice(1)}</div>
      <button ${book.read ? "disabled" : ""}>${book.read ? "Read" : "Mark as Read"}</button>
    `;

    const readBtn = bookCard.querySelector("button");
    readBtn.addEventListener("click", () => {
      if (!book.read) {
        book.read = true;
        readHistory.push(`${book.title} by ${book.author} (Category: ${book.category})`);
        renderReadHistory();
        renderBooks();
      }
    });

    bookListEl.appendChild(bookCard);
  });
}

function renderReadHistory() {
  historyListEl.innerHTML = "";
  if (readHistory.length === 0) {
    historyListEl.innerHTML = "<li>No books read yet.</li>";
    return;
  }

  readHistory.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    historyListEl.appendChild(li);
  });
}

// Filters event listeners
searchInput.addEventListener("input", renderBooks);
categoryFilter.addEventListener("change", renderBooks);

// Navbar smooth scrolling & active link toggling
const navLinks = document.querySelectorAll('nav a');

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navLinks.forEach(l => l.classList.remove('active'));
    link.classList.add('active');
  });
});

// Initial render
renderBooks();
renderReadHistory();
