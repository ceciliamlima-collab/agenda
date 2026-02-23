

const form = document.getElementById("agendaForm");
const list = document.getElementById("appointmentsList");

// Carrega do LocalStorage
let appointments = JSON.parse(localStorage.getItem("appointments")) || [];

/**
 * Salva no LocalStorage
 */
function saveToStorage() {
  localStorage.setItem("appointments", JSON.stringify(appointments));
}

/**
 * Valida data futura
 */
function isFutureDate(date) {
  const today = new Date().toISOString().split("T")[0];
  return date >= today;
}

/**
 * Renderiza compromissos
 */
function renderAppointments() {
  list.innerHTML = "";

  if (appointments.length === 0) {
    list.innerHTML = "<li>Nenhum compromisso cadastrado.</li>";
    return;
  }

  appointments.forEach(item => {
    const li = document.createElement("li");
    li.className = "appointments__item";

    li.innerHTML = `
      <strong>${item.title}</strong><br>
      ${item.date} às ${item.time}
      ${item.description ? `<div class="appointments__description">${item.description}</div>` : ""}
    `;

    list.appendChild(li);
  });
}

/**
 * Evento Submit
 */
form.addEventListener("submit", function(e) {
  e.preventDefault();

  const title = document.getElementById("title").value.trim();
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;
  const description = document.getElementById("description").value.trim();

  if (!title || !date || !time) {
    alert("Preencha todos os campos obrigatórios.");
    return;
  }

  if (!isFutureDate(date)) {
    alert("Não é permitido cadastrar datas passadas.");
    return;
  }

  const newAppointment = {
    id: Date.now(),
    title,
    date,
    time,
    description
  };

  appointments.push(newAppointment);
  saveToStorage();
  renderAppointments();
  form.reset();
});

