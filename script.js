
const profesionales = [
    { id: 1, nombre: "Juan Pérez", especialidad: "fontanero", rating: 5, localizacion: "A 2km", telefono: "600000001" },
    { id: 2, nombre: "Carlos Ruiz", especialidad: "electricista", rating: 4, localizacion: "A 5km", telefono: "600000002" },
    { id: 3, nombre: "María García", especialidad: "jardinero", rating: 5, localizacion: "A 1km", telefono: "600000003" },
    { id: 4, nombre: "Luis López", especialidad: "fontanero", rating: 3, localizacion: "A 8km", telefono: "600000004" },
    { id: 5, nombre: "Ana Martínez", especialidad: "electricista", rating: 5, localizacion: "A 3km", telefono: "600000005" }
];

const grid = document.getElementById('profesionalesGrid');
const modal = document.getElementById('requestModal');
const closeBtn = document.getElementsByClassName('close')[0];
function displayProfessionals(filter = "todos") {
    grid.innerHTML = "";
    const filtered = filter === "todos" ? profesionales : profesionales.filter(p => p.especialidad === filter);

    filtered.forEach(p => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <div class="especialidad">${p.especialidad}</div>
            <h3>${p.nombre}</h3>
            <div class="rating">${'★'.repeat(p.rating)}${'☆'.repeat(5-p.rating)}</div>
            <p><i class="fas fa-map-marker-alt"></i> ${p.localizacion}</p>
            <p><i class="fas fa-phone"></i> ${p.telefono}</p>
            <button class="btn-request" onclick="openModal('${p.nombre}')">Solicitar Servicio</button>
        `;
        grid.appendChild(card);
    });
}

function filterProfessionals() {
    const cat = document.getElementById('categorySelect').value;
    displayProfessionals(cat);
}

function openModal(name) {
    document.getElementById('profName').innerText = name;
    modal.style.display = "block";
    document.getElementById('successMessage').style.display = "none";
    document.getElementById('requestForm').style.display = "block";
}

closeBtn.onclick = () => modal.style.display = "none";
window.onclick = (event) => { if (event.target == modal) modal.style.display = "none"; }

document.getElementById('requestForm').onsubmit = function(e) {
    e.preventDefault();
    document.getElementById('requestForm').style.display = "none";
    document.getElementById('successMessage').style.display = "block";
    
    setTimeout(() => {
        modal.style.display = "none";
    }, 2000);
};
displayProfessionals();