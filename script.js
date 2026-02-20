let books = [
  { title: "The Great Gatsby", author: "F. Scott Fitzgerald" },
  { title: "To Kill a Mockingbird", author: "Harper Lee" }
];

const bookList = document.getElementById("bookList");
const searchInput = document.getElementById("searchInput");

function displayBooks(filteredBooks = books) {
  bookList.innerHTML = "";

  filteredBooks.forEach((book, index) => {
    const bookCard = document.createElement("div");
    bookCard.className = "book-card";

    bookCard.innerHTML = `
      <div>
        <h2>${book.title}</h2>
        <p>by ${book.author}</p>
      </div>
      <button class="remove-btn" onclick="removeBook(${index})">Remove</button>
    `;

    bookList.appendChild(bookCard);
  });
}

function addBook() {
  const titleInput = document.getElementById("titleInput");
  const authorInput = document.getElementById("authorInput");

  const title = titleInput.value.trim();
  const author = authorInput.value.trim();

  if (title === "" || author === "") {
    alert("Please enter both title and author.");
    return;
  }

  books.push({ title, author });

  titleInput.value = "";
  authorInput.value = "";

  displayBooks();
}

function removeBook(index) {
  books.splice(index, 1);
  displayBooks();
}

searchInput.addEventListener("input", function () {
  const searchText = searchInput.value.toLowerCase();

  const filtered = books.filter(book =>
    book.title.toLowerCase().includes(searchText) ||
    book.author.toLowerCase().includes(searchText)
  );

  displayBooks(filtered);
});

displayBooks();
