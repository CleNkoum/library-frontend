const API_URL = "https://library-backend.onrender.com";

/* ========== ADD BOOK ========== */
function addBook() {
  const title = document.getElementById("addTitle").value.trim();
  const author = document.getElementById("addAuthor").value.trim();
  const classification = document.getElementById("addClass").value.trim();
  if (!title || !author || !classification) {
    alert("All fields are required");
    return;
  }
  fetch(`${API_URL}/api/books`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, author, classification })
  })
    .then(res => res.json())
    .then(() => {
      alert("Book added successfully");
      document.getElementById("addTitle").value = "";
      document.getElementById("addAuthor").value = "";
      document.getElementById("addClass").value = "";
    })
    .catch(err => alert("Error: " + err.message));
}

/* ========== SEARCH EDIT ========== */
function searchEdit() {
  const q = document.getElementById("editSearch").value.trim();
  fetch(`${API_URL}/api/search?q=${encodeURIComponent(q)}`)
    .then(res => res.json())
    .then(data => {
      const tbody = document.getElementById("editResults");
      tbody.innerHTML = "";
      if (data.length === 0) {
        tbody.innerHTML = "<tr><td colspan='4'>No results found</td></tr>";
        return;
      }
      data.forEach(row => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td><input class="edit-title" value="${row.title}"></td>
          <td><input class="edit-author" value="${row.author}"></td>
          <td><input class="edit-classification" value="${row.classification}"></td>
          <td><button onclick="updateBook(${row.rowid}, this)">Save</button></td>
        `;
        tbody.appendChild(tr);
      });
    })
    .catch(err => alert("Search error: " + err.message));
}

/* ========== SEARCH DELETE ========== */
function searchDelete() {
  const q = document.getElementById("deleteSearch").value.trim();
  fetch(`${API_URL}/api/search?q=${encodeURIComponent(q)}`)
    .then(res => res.json())
    .then(data => {
      const tbody = document.getElementById("deleteResults");
      tbody.innerHTML = "";
      if (data.length === 0) {
        tbody.innerHTML = "<tr><td colspan='4'>No results found</td></tr>";
        return;
      }
      data.forEach(row => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td>${row.title}</td>
          <td>${row.author}</td>
          <td>${row.classification}</td>
          <td><button onclick="deleteBook(${row.rowid}, this)">Delete</button></td>
        `;
        tbody.appendChild(tr);
      });
    })
    .catch(err => alert("Search error: " + err.message));
}

/* ========== UPDATE BOOK ========== */
function updateBook(id, btn) {
  const tr = btn.closest("tr");
  const title = tr.querySelector(".edit-title").value.trim();
  const author = tr.querySelector(".edit-author").value.trim();
  const classification = tr.querySelector(".edit-classification").value.trim();
  if (!title || !author || !classification) {
    alert("All fields are required");
    return;
  }
  fetch(`${API_URL}/api/books/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, author, classification })
  })
    .then(res => res.json())
    .then(() => {
      alert("Book updated successfully");
      searchEdit();
    })
    .catch(err => alert("Update error: " + err.message));
}

/* ========== DELETE BOOK ========== */
function deleteBook(id, btn) {
  if (!confirm("Are you sure you want to delete this book?")) return;
  fetch(`${API_URL}/api/books/${id}`, { method: "DELETE" })
    .then(res => res.json())
    .then(() => {
      alert("Book deleted successfully");
      searchDelete();
    })
    .catch(err => alert("Delete error: " + err.message));
}
