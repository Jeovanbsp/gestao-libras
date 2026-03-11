<template>
  <div class="dashboard-container">
    <header class="top-bar">
      <div class="logo">
        <h2>Libras<span>Gestão</span></h2>
      </div>
      <div class="user-info">
        <span>Bem-vindo, Administrador</span>
        <button @click="efetuarLogout" class="btn-logout">Sair</button>
      </div>
    </header>

    <main class="content">
      <h1 class="title">Painel de Controle</h1>
      <p class="subtitle">Selecione uma categoria para gerenciar o sistema</p>

      <div class="grid-cards">
        <div class="card" @click="irPara('/alunos')">
          <div class="icon">👥</div>
          <h3>Alunos</h3>
          <p>Cadastros e consultas</p>
        </div>

        <div class="card" @click="irPara('/turmas')">
          <div class="icon">🏫</div>
          <h3>Turmas</h3>
          <p>Horários e níveis</p>
        </div>

        <div class="card" @click="irPara('/profissionais')">
          <div class="icon">👨‍🏫</div>
          <h3>Profissionais</h3>
          <p>Docentes e Intérpretes</p>
        </div>

        <div class="card" @click="irPara('/orcamentos')">
          <div class="icon">💰</div>
          <h3>Financeiro</h3>
          <p>Orçamentos e Notas</p>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';

const router = useRouter();

// Função para navegar entre as páginas
const irPara = (rota: string) => {
  router.push(rota);
};

// Função de Logout (Limpa o token e volta para o login)
const efetuarLogout = () => {
  localStorage.removeItem('token');
  router.push('/');
};
</script>

<style scoped>
.dashboard-container {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background-color: #f4f7f6;
  min-height: 100vh;
}

.top-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background-color: #2c3e50;
  color: white;
}

.logo h2 span {
  color: #42b983;
}

.btn-logout {
  background-color: #e74c3c;
  color: white;
  border: none;
  padding: 8px 15px;
  border-radius: 5px;
  cursor: pointer;
  margin-left: 15px;
  font-weight: bold;
}

.btn-logout:hover {
  background-color: #c0392b;
}

.content {
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

.title {
  color: #2c3e50;
  margin-bottom: 5px;
}

.subtitle {
  color: #7f8c8d;
  margin-bottom: 30px;
}

.grid-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}

.card {
  background: white;
  padding: 30px;
  border-radius: 12px;
  text-align: center;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
  cursor: pointer;
  transition: all 0.3s ease;
  border-bottom: 4px solid transparent;
}

.card:hover {
  transform: translateY(-5px);
  border-bottom: 4px solid #42b983;
  box-shadow: 0 8px 15px rgba(0,0,0,0.15);
}

.icon {
  font-size: 3rem;
  margin-bottom: 15px;
}

.card h3 {
  margin-bottom: 10px;
  color: #2c3e50;
}

.card p {
  color: #95a5a6;
  font-size: 0.9rem;
}
</style>