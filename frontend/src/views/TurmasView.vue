<template>
  <div style="padding: 20px; font-family: sans-serif;">
    <button @click="$router.push('/dashboard')" style="margin-bottom: 20px; cursor: pointer;">⬅ Voltar</button>
    
    <div style="display: flex; justify-content: space-between; align-items: center; background: #e3f2fd; padding: 15px; border-radius: 8px;">
      <h1>Gestão de Turmas</h1>
      <button @click="mostrarForm = !mostrarForm" style="background: #2196f3; color: white; padding: 10px; border: none; border-radius: 5px; cursor: pointer;">
        {{ mostrarForm ? 'Cancelar' : '+ Nova Turma' }}
      </button>
    </div>

    <div v-if="mostrarForm" style="margin-top: 20px; padding: 20px; border: 1px solid #ddd; border-radius: 8px; background: white;">
      <h3>Cadastrar Turma de Libras</h3>
      <div style="display: flex; gap: 10px; flex-wrap: wrap;">
        <input v-model="form.nome" placeholder="Nome da Turma" style="padding: 8px; flex: 1;">
        <select v-model="form.nivel" style="padding: 8px; flex: 1;">
          <option value="">Selecione o Nível</option>
          <option value="Básico">Básico</option>
          <option value="Intermediário">Intermediário</option>
          <option value="Avançado">Avançado</option>
          <option value="Intérprete">Formação de Intérprete</option>
        </select>
        <input v-model="form.horario" placeholder="Horário (Ex: Terça 19:00)" style="padding: 8px; flex: 1;">
        <button @click="salvar" style="padding: 8px 20px; background: #2c3e50; color: white; border: none; cursor: pointer;">Salvar</button>
      </div>
    </div>

    <table border="1" style="width: 100%; border-collapse: collapse; margin-top: 20px; background: white;">
      <thead>
        <tr style="background: #2c3e50; color: white;">
          <th style="padding: 12px;">Turma</th>
          <th>Nível</th>
          <th>Horário</th>
          <th style="text-align: center;">Ações</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="turma in turmas" :key="turma._id">
          <td style="padding: 10px;">{{ turma.nome }}</td>
          <td>{{ turma.nivel }}</td>
          <td>{{ turma.horario }}</td>
          <td style="text-align: center;">
            <button @click="excluir(turma._id)" style="color: red; border: none; background: none; cursor: pointer; font-weight: bold;">Excluir</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import axios from 'axios';

const turmas = ref<any[]>([]);
const mostrarForm = ref(false);
const form = ref({ nome: '', nivel: '', horario: '' });

const carregar = async () => {
  try {
    const token = localStorage.getItem('token');
    const res = await axios.get('http://localhost:3000/api/turmas', {
      headers: { Authorization: `Bearer ${token}` }
    });
    turmas.value = res.data;
  } catch (err: any) {
    console.error("Erro ao carregar turmas:", err.response?.data);
  }
};

const salvar = async () => {
  if (!form.value.nome || !form.value.nivel) return alert("Preencha Nome e Nível!");
  try {
    const token = localStorage.getItem('token');
    await axios.post('http://localhost:3000/api/turmas', form.value, {
      headers: { Authorization: `Bearer ${token}` }
    });
    form.value = { nome: '', nivel: '', horario: '' };
    mostrarForm.value = false;
    carregar();
    alert("Turma salva com sucesso!");
  } catch (err: any) {
    alert("Erro ao salvar: " + (err.response?.data?.erro || "Erro desconhecido"));
  }
};

const excluir = async (id: string) => {
  if (confirm("Deseja excluir esta turma?")) {
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`http://localhost:3000/api/turmas/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      carregar();
    } catch (err) {
      alert("Erro ao excluir turma.");
    }
  }
};

onMounted(carregar);
</script>