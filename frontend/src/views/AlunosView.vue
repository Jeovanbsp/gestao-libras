<template>
  <div style="padding: 20px; font-family: sans-serif;">
    <button @click="$router.push('/dashboard')" style="margin-bottom: 20px; cursor: pointer;">⬅ Voltar</button>
    
    <div style="display: flex; justify-content: space-between; align-items: center; background: #eee; padding: 15px; border-radius: 8px;">
      <h1>Alunos Cadastrados</h1>
      <button @click="mostrarForm = !mostrarForm" style="background: #42b983; color: white; padding: 10px; border: none; border-radius: 5px; cursor: pointer;">
        {{ mostrarForm ? 'Cancelar' : '+ Novo Aluno' }}
      </button>
    </div>

    <div v-if="mostrarForm" style="margin-top: 20px; padding: 20px; border: 1px solid #ddd; border-radius: 8px;">
      <h3>Novo Cadastro</h3>
      <input v-model="form.nome" placeholder="Nome" style="margin-right: 10px; padding: 8px;">
      <input v-model="form.email" placeholder="E-mail" style="margin-right: 10px; padding: 8px;">
      <input v-model="form.telefone" placeholder="Telefone" style="margin-right: 10px; padding: 8px;">
      <button @click="salvar" style="padding: 8px 20px; background: #2c3e50; color: white; border: none; cursor: pointer;">Salvar</button>
    </div>

    <table border="1" style="width: 100%; border-collapse: collapse; margin-top: 20px;">
      <thead>
        <tr style="background: #2c3e50; color: white;">
          <th style="padding: 10px;">Nome</th>
          <th>E-mail</th>
          <th>Telefone</th>
          <th>Ações</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="aluno in alunos" :key="aluno._id">
          <td style="padding: 8px;">{{ aluno.nome }}</td>
          <td>{{ aluno.email }}</td>
          <td>{{ aluno.telefone }}</td>
          <td style="text-align: center;">
            <button @click="excluir(aluno._id)" style="color: red; border: none; background: none; cursor: pointer;">Excluir</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import axios from 'axios';

const alunos = ref<any[]>([]);
const mostrarForm = ref(false);
const form = ref({ nome: '', email: '', telefone: '' });

const carregar = async () => {
  const token = localStorage.getItem('token');
  const res = await axios.get('http://localhost:3000/api/alunos', {
    headers: { Authorization: `Bearer ${token}` }
  });
  alunos.value = res.data;
};

const salvar = async () => {
  try {
    const token = localStorage.getItem('token');
    await axios.post('http://localhost:3000/api/alunos', form.value, {
      headers: { Authorization: `Bearer ${token}` }
    });
    form.value = { nome: '', email: '', telefone: '' };
    mostrarForm.value = false;
    carregar();
    alert("Aluno salvo!");
  } catch (err: any) {
    alert("Erro: " + (err.response?.data?.erro || "Falha no servidor"));
  }
};

const excluir = async (id: string) => {
  if (confirm("Excluir aluno?")) {
    const token = localStorage.getItem('token');
    await axios.delete(`http://localhost:3000/api/alunos/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    carregar();
  }
};

onMounted(carregar);
</script>