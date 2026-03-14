// 1. Carregar dados ao abrir a página
let db = JSON.parse(localStorage.getItem('minhaPlanilha')) || [];
renderTable();

function addData() {
    const task = document.getElementById('task').value;
    const priority = document.getElementById('priority').value;
    const deadline = document.getElementById('deadline').value;

    if (!task || !deadline) return alert("Preencha tudo!");

    // Criar um objeto para a nova linha
    const newData = {
        id: Date.now(),
        task,
        priority,
        deadline
    };

    db.push(newData); // Adiciona na lista
    saveAndRender();  // Salva e atualiza a tela
    
    // Limpar campos
    document.getElementById('task').value = '';
}

function renderTable() {
    const tbody = document.getElementById('table-body');
    tbody.innerHTML = '';

    db.forEach(item => {
        tbody.innerHTML += `
            <tr>
                <td>${item.task}</td>
                <td>${item.priority}</td>
                <td>${item.deadline}</td>
                <td><button class="btn-delete" onclick="deleteItem(${item.id})">X</button></td>
            </tr>
        `;
    });
}

function deleteItem(id) {
    db = db.filter(item => item.id !== id);
    saveAndRender();
}

function saveAndRender() {
    localStorage.setItem('minhaPlanilha', JSON.stringify(db)); // Salva no navegador
    renderTable();
}

function clearAll() {
    if(confirm("Deseja apagar tudo?")) {
        db = [];
        saveAndRender();
    }
}