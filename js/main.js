const API_URL = "https://old-dawn-48de.geta1972.workers.dev/api/notes";

async function loadNotes() {
  const response = await fetch(API_URL);
  const data = await response.json();

  const list = document.getElementById("notes");
  list.innerHTML = "";

  data.results.forEach(note => {
    const li = document.createElement("li");
    li.textContent = note.title;
    list.appendChild(li);
  });
}

async function addNote() {
  const title = document.getElementById("title").value;

  await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ title })
  });

  document.getElementById("title").value = "";
  loadNotes();
}

switch(document.readyState){
  case "complete":
  case "interactive":
    loadNotes();break;
  default:
    window.addEventListener("DOMContentLoaded", (()=>{loadNotes()}))
}
console.log(22)