const API_URL = "http://localhost:3000";
async function buscarAlunos() {
  const container = document.getElementById("lista-alunos");
  try {
    const response = await fetch(`${API_URL}/alunos`);
    const alunos = await response.json();

    container.innerHTML = ""; // Limpa o carregando
    alunos.forEach((aluno) => {
      const div = document.createElement("div");
      div.className = "list-item";
      div.innerHTML = `
                <h3>${aluno.nome}</h3>
                <p>${aluno.email}</p>
            `;
      container.appendChild(div);
    });
  } catch (error) {
    container.innerHTML = `<p class="loading">Erro ao carregar alunos.</p>`;
    console.error("Erro:", error);
  }
}
async function buscarProfessores() {
  const container = document.getElementById("lista-professores");
  try {
    const response = await fetch(`${API_URL}/professores`);
    const professores = await response.json();

    container.innerHTML = ""; // Limpa o carregando

    professores.forEach((prof) => {
      const div = document.createElement("div");
      div.className = "list-item";
      div.innerHTML = `
                <h3>${prof.nome}</h3>
                <p>${prof.disciplina}</p>
            `;
      container.appendChild(div);
    });
  } catch (error) {
    container.innerHTML = `<p class="loading">Erro ao carregar professores.</p>`;
    console.error("Erro:", error);
  }
}

// Inicia as chamadas ao carregar a páginadocument.addEventListener("DOMContentLoaded", () => {
buscarAlunos();
buscarProfessores();
