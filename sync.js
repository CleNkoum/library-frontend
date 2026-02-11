const API_URL = "https://library-backend.onrender.com";

async function checkForUpdates() {
    const localVersion = localStorage.getItem("version") || 0;

    try {
        const res = await fetch(`${API_URL}/api/version`);
        const server = await res.json();

        if (server.version > localVersion) {
            const booksRes = await fetch(`${API_URL}/api/books`);
            const books = await booksRes.json();

            localStorage.setItem("books", JSON.stringify(books));
            localStorage.setItem("version", server.version);

            console.log("Library updated.");
        }
    } catch (e) {
        console.log("Offline mode.");
    }
}

window.addEventListener("load", checkForUpdates);
window.addEventListener("online", checkForUpdates);
