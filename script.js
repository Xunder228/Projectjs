const CORRECT_EMAIL = "admin@mail.com";
const CORRECT_PASSWORD = "12345";

const searchInput = document.getElementById("search-input");
const statusSelect = document.getElementById("status-select");
const prioritySelect = document.getElementById("priority-select");

let isAuthorized = false;

class Visit {
    constructor(description) {
        this.id = Date.now();
        this.description = description;
    }
}

class VisitAPI {

    static getAll() {
        return JSON.parse(localStorage.getItem("visits")) || [];
    }

    static save(data) {
        localStorage.setItem("visits", JSON.stringify(data));
    }

    static add(visit) {
        const data = VisitAPI.getAll();
        data.push(visit);
        VisitAPI.save(data);
    }

    static delete(id) {
        const data = VisitAPI.getAll().filter(v => v.id !== id);
        VisitAPI.save(data);
    }
}

const loginBtn = document.getElementById("login-btn");
const createVisitBtn = document.getElementById("create-visit-btn");

const modal = document.getElementById("login-modal");

const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

const submitLoginBtn = document.getElementById("submit-login");

const visitsContainer = document.getElementById("visits-list");

const visitModal = document.getElementById("visit-modal");

const descInput = document.getElementById("visit-description");

const submitBtn = document.getElementById("create-visit-submit");

const kard = document.getElementById("kard");
const stom = document.getElementById("stom");
const tera = document.getElementById("tera");

const options1 = document.getElementById("options1");

const modalMore = document.getElementById("modal-more");

const editModal = document.getElementById("edit-modal");

let currentEditId = null;


searchInput.addEventListener("input", filterVisits);

statusSelect.addEventListener("change", filterVisits);

prioritySelect.addEventListener("change", filterVisits);



function filterVisits() {

    const searchValue = searchInput.value.toLowerCase().trim();

    const selectedStatus = statusSelect.value;

    const selectedPriority = prioritySelect.value;

    let visits = VisitAPI.getAll();

    visits = visits.filter(visit => {

        const matchesSearch =

            visit.description.toLowerCase().includes(searchValue)

            ||

            (visit.shortDesc || "")
                .toLowerCase()
                .includes(searchValue);

        const matchesStatus =

            selectedStatus === ""

            ||

            visit.status === selectedStatus;

        const matchesPriority =

            selectedPriority === ""

            ||

            visit.priority === selectedPriority;

        return (
            matchesSearch
            &&
            matchesStatus
            &&
            matchesPriority
        );
    });

    renderVisits(visits);
}

function renderVisits(visits = VisitAPI.getAll()) {

    visitsContainer.innerHTML = "";

    if (visits.length === 0) {

        visitsContainer.innerHTML = `
            <p class="empty-message">
                No items have been added.
            </p>
        `;

        return;
    }

    visits.forEach(v => {

        const card = document.createElement("div");

        card.className = "visit-card";

        card.innerHTML = `
            <p>${v.description}</p>

            <p class="card-fio">${v.fio}</p>

            <p>Статус: ${v.status}</p>

            <p>Терміновість: ${v.priority}</p>

            <button 
                class="delete-btn" 
                data-id="${v.id}"
            >
                ❌
            </button>

            <button
                class="more-btn"
                data-id="${v.id}"
            >
                Показати більше
            </button>

            <button
                class="edit-btn"
                data-id="${v.id}"
            >
                Редагувати
            </button>
        `;

        visitsContainer.appendChild(card);
    });

    attachDelete();
}

function attachDelete() {

    document.querySelectorAll(".delete-btn").forEach(btn => {

        btn.addEventListener("click", (e) => {

            const id = Number(e.target.dataset.id);

            VisitAPI.delete(id);

            filterVisits();
        });
    });
}

loginBtn.addEventListener("click", (e) => {

    e.preventDefault();

    modal.classList.add("active");
});



submitLoginBtn.addEventListener("click", () => {

    const email = emailInput.value.trim();

    const pass = passwordInput.value.trim();

    if (email === CORRECT_EMAIL && pass === CORRECT_PASSWORD) {

        isAuthorized = true;

        modal.classList.remove("active");

        loginBtn.style.display = "none";

        createVisitBtn.style.display = "inline-block";

        emailInput.value = "";

        passwordInput.value = "";

        filterVisits();

    } else {

        alert("Невірний логін/пароль");
    }
});

createVisitBtn.addEventListener("click", (e) => {

    e.preventDefault();

    visitModal.classList.add("active");
});

descInput.addEventListener("change", () => {

    options1.innerHTML = "";

    const inputAim = document.createElement("input");
    inputAim.type = "text";
    inputAim.placeholder = "Мета візиту";
    inputAim.classList.add("inputAim");

    const inputDescription = document.createElement("input");
    inputDescription.type = "text";
    inputDescription.placeholder = "Короткий опис візиту";
    inputDescription.classList.add("inputDescription");

    const termin = document.createElement("select");
    termin.classList.add("termin");

    const option1 = document.createElement("option");
    option1.textContent = "Звичайна";

    const option2 = document.createElement("option");
    option2.textContent = "Пріоритетна";

    const option3 = document.createElement("option");
    option3.textContent = "Невідкладна";

    termin.append(option1, option2, option3);

    const namePick = document.createElement("input");
    namePick.type = "text";
    namePick.placeholder = "ПІБ";
    namePick.classList.add("namePick");

    options1.append(
        inputAim,
        inputDescription,
        termin,
        namePick
    );

    if (kard.selected) {

        const pressure = document.createElement("input");

        pressure.type = "number";

        pressure.placeholder = "Звичайний тиск";

        pressure.classList.add("pressure");



        const index = document.createElement("input");

        index.type = "number";

        index.placeholder = "Індекс маси тіла";

        index.classList.add("index");



        const disease = document.createElement("input");

        disease.type = "text";

        disease.placeholder = "Перенесені захворювання";

        disease.classList.add("disease");



        const age = document.createElement("input");

        age.type = "number";

        age.placeholder = "Вік";

        age.classList.add("age");



        options1.append(
            pressure,
            index,
            disease,
            age
        );
    }

    if (stom.selected) {

        const label = document.createElement("label");

        label.textContent = "Дата останнього відвідування";



        const date = document.createElement("input");

        date.type = "date";

        date.classList.add("date");



        options1.append(label, date);
    }



    const filled = descInput.value.trim() !== "";

    if (filled) {

        submitBtn.classList.add("active");

    } else {

        submitBtn.classList.remove("active");
    }
});

modal.addEventListener("click", (e) => {

    if (e.target === modal) {

        modal.classList.remove("active");
    }
});



visitModal.addEventListener("click", (e) => {

    if (e.target === visitModal) {

        visitModal.classList.remove("active");
    }
});



const closeVisitModal = document.getElementById("close-visit-modal");

closeVisitModal.addEventListener("click", () => {

    visitModal.classList.remove("active");
});

submitBtn.addEventListener("click", () => {

    const text = descInput.value.trim();

    const inputs = options1.querySelectorAll("input");

    for (const input of inputs) {

        if (input.value.trim() === "") {

            alert("Заповни всі поля");

            return;
        }
    }

    if (!text) {

        alert("Заповни опис");

        return;
    }

    const visit = new Visit(text);

    visit.status = "open";

    visit.priority = document.querySelector(".termin")?.value || "";

    visit.fio = document.querySelector(".namePick")?.value || "";

    visit.aim = document.querySelector(".inputAim")?.value || "";

    visit.shortDesc = document.querySelector(".inputDescription")?.value || "";

    visit.pressure = document.querySelector(".pressure")?.value || "";

    visit.index = document.querySelector(".index")?.value || "";

    visit.disease = document.querySelector(".disease")?.value || "";

    visit.age = document.querySelector(".age")?.value || "";

    visit.date = document.querySelector(".date")?.value || "";

    VisitAPI.add(visit);

    const fields = options1.querySelectorAll("input, select");

    fields.forEach(field => field.value = "");

    descInput.value = "";

    visitModal.classList.remove("active");

    filterVisits();
});

document.addEventListener("click", (e) => {

    if (e.target.classList.contains("more-btn")) {

        const id = Number(e.target.dataset.id);

        const visits = VisitAPI.getAll();

        const visit = visits.find(v => v.id === id);

        modalMore.classList.add("active");

        modalMore.innerHTML = `
            <div id="moreContent">
               <div id="moreContentText">
                <h2>${visit.description}</h2>

                <p>ПІБ: ${visit.fio}</p>

                ${visit.aim ? `<p>Мета: ${visit.aim}</p>` : ""}

                ${visit.shortDesc ? `<p>Опис: ${visit.shortDesc}</p>` : ""}

                ${visit.priority ? `<p>Терміновість: ${visit.priority}</p>` : ""}

                ${visit.pressure ? `<p>Тиск: ${visit.pressure}</p>` : ""}

                ${visit.index ? `<p>Індекс маси тіла: ${visit.index}</p>` : ""}

                ${visit.disease ? `<p>Хвороби: ${visit.disease}</p>` : ""}

                ${visit.age ? `<p>Вік: ${visit.age}</p>` : ""}

                ${visit.date ? `<p>Дата: ${visit.date}</p>` : ""}
                </div>
            </div>
        `;
    }
});



modalMore.addEventListener("click", (e) => {

    if (e.target === modalMore) {

        modalMore.classList.remove("active");
    }
});

document.addEventListener("click", (e) => {

    if (e.target.classList.contains("edit-btn")) {

        const id = Number(e.target.dataset.id);

        const visits = VisitAPI.getAll();

        const visit = visits.find(v => v.id === id);

        currentEditId = id;

        editModal.innerHTML = `
            <div class="modal-content">

                <h2>Редагування</h2>

                <input id="edit-fio" value="${visit.fio || ""}">

                <input id="edit-aim" value="${visit.aim || ""}">

                <input id="edit-desc" value="${visit.shortDesc || ""}">

                <select id="edit-priority">

                    <option value="Звичайна">Звичайна</option>

                    <option value="Пріоритетна">Пріоритетна</option>

                    <option value="Невідкладна">Невідкладна</option>

                </select>

                <button id="save-edit">
                    Зберегти
                </button>

                <button id="close-edit">
                    Закрити
                </button>

            </div>
        `;

        editModal.classList.add("active");
    }

    if (e.target.id === "save-edit") {

        const visits = VisitAPI.getAll();

        const visit = visits.find(v => v.id === currentEditId);

        visit.fio = document.getElementById("edit-fio").value;

        visit.aim = document.getElementById("edit-aim").value;

        visit.shortDesc = document.getElementById("edit-desc").value;

        visit.priority = document.getElementById("edit-priority").value;

        VisitAPI.save(visits);

        editModal.classList.remove("active");

        filterVisits();
    }

    if (e.target.id === "close-edit") {

        editModal.classList.remove("active");
    }

    if (e.target === editModal) {

        editModal.classList.remove("active");
    }
});

document.addEventListener("DOMContentLoaded", () => {

    filterVisits();
});