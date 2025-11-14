let modal = document.getElementById("modal");
let modalTitle = document.getElementById("modal-title");
let modalImg = document.getElementById("modal-img");

let currentMovie = { title: "", img: "" };

function openModal(title, img) {
    modal.style.display = "flex";
    modalTitle.textContent = title;
    modalImg.src = img;

    currentMovie = { title, img };
}

function closeModal() {
    modal.style.display = "none";
}

function addFromModal() {
    addToList(currentMovie.title, currentMovie.img);
}

function addToList(title, img) {
    let list = JSON.parse(localStorage.getItem("lista")) || [];

    if (!list.find(item => item.title === title)) {
        list.push({ title, img });
        localStorage.setItem("lista", JSON.stringify(list));
        alert("Adicionado à lista!");
    }
}

function watchMovie() {
    alert("🎬 Você assistiu: " + currentMovie.title);
}

function loadList() {
    let container = document.getElementById("lista-container");
    if (!container) return;

    let list = JSON.parse(localStorage.getItem("lista")) || [];

    container.innerHTML = "";

    list.forEach(item => {
        container.innerHTML += `
        <div class="card">
            <img src="${item.img}">
            <div class="overlay">
                <p onclick="watchSaved('${item.title}')">▶ Assistir</p>
                <p onclick="removeItem('${item.title}')">❌ Remover</p>
            </div>
        </div>`;
    });
}

function removeItem(title) {
    let list = JSON.parse(localStorage.getItem("lista")) || [];
    list = list.filter(item => item.title !== title);
    localStorage.setItem("lista", JSON.stringify(list));
    loadList();
}

function watchSaved(title) {
    alert("🎬 Você assistiu: " + title);
}

loadList();
