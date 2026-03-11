<template>
  <div style="padding: 20px; font-family: sans-serif;">
    <button @click="$router.push('/dashboard')" style="margin-bottom: 20px; cursor: pointer;">⬅ Voltar ao Painel</button>
    
    <div style="display: flex; justify-content: space-between; align-items: center; background: #f1f8e9; padding: 15px; border-radius: 8px; border-left: 5px solid #4caf50;">
      <h1>Gestão de Profissionais</h1>
      <button @click="mostrarForm = !mostrarForm" style="background: #4caf50; color: white; padding: 10px 20px; border: none; border-radius: 5px; cursor: pointer; font-weight: bold;">
        {{ mostrarForm ? 'Cancelar' : '+ Novo Profissional' }}
      </button>
    </div>

    <div v-if="mostrarForm" style="margin-top: 20px; padding: 20px; border: 1px solid #ddd; border-radius: 8px; background: #fff;">
      <h3>Cadastrar Instrutor / Intérprete</h3>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
        <input v-model="form.nome" placeholder="Nome Completo" style="padding: 10px;">
        <select v-model="form.especialidade" style="padding: 10px;">
          <option value="">Selecione a Especialidade</option>
          <option value="Professor de Libras">Professor de Libras</option>
          <option value="Intérprete">Intérprete</option>
          <option value="Instrutor Surdo">Instrutor Surdo</option>
          <option value="Coordenador">Coordenador</option>
        </select>
        <input v-model="form.email" placeholder="E-mail" style="padding: 10px;">
        <input v-model="form.telefone" placeholder="Telefone/WhatsApp" style="padding: 10px;">
      </div>
      <button @click="salvar" style="margin-top: 15px; width: 100%; padding: 12px; background: #2c3e50; color: white; border: none; border-radius: 5px; cursor: pointer;">Salvar Profissional</button>
    </div>

    <table style="width: 100%; border-collapse: collapse; margin-top: 20px; background: white;">
      <thead>
        <tr style="background: #2c3e50; color: white; text-align: left;">
          <th style="padding: 12px;">Nome</th>
          <th>Especialidade</th>
          <th>Contato</th>
          <th style="text-align: center;">Ações</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="p in profissionais" :key="p._id" style="border-bottom: 1px solid #eee;">
          <td style="padding: 12px;">{{ p.nome }}</td>
          <td><span style="background: #e8f5e9; color: #2e7d32; padding: 4px 8px; border-radius: 4px; font-size: 0.9em;">{{ p.especialidade }}</span></td>
          <td>{{ p.email }}</td>
          <td style="text-align: center;">
            <button @click="excluir(p._id)" style="color: #d32f2f; border: none; background: none; cursor: pointer;">Excluir</button>
          </td>
        </tr>
        <tr v-if="profissionais.length === 0">
          <td colspan="4" style="text-align: center; padding: 20px; color: #666;">Nenhum profissional cadastrado.</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import axios from 'axios';

const profissionais = ref<any[]>([]);
const mostrarForm = ref(false);
const form = ref({ nome: '', especialidade: '', email: '', telefone: '' });

const carregar = async () => {
  try {
    const token = localStorage.getItem('token');
    const res = await axios.get('http://localhost:3000/api/profissionais', {
      headers: { Authorization: `Bearer ${token}` }
    });
    profissionais.value = res.data;
  } catch (err) {
    console.error("Erro ao carregar profissionais");
  }
};

const salvar = async () => {
  if (!form.value.nome || !form.value.especialidade) return alert("Nome e Especialidade são obrigatórios!");
  try {
    const token = localStorage.getItem('token');
    await axios.post('http://localhost:3000/api/profissionais', form.value, {
      headers: { Authorization: `Bearer ${token}` }
    });
    form.value = { nome: '', especialidade: '', email: '', telefone: '' };
    mostrarForm.value = false;
    carregar();
  } catch (err) {
    alert("Erro ao salvar profissional");
  }
};

const excluir = async (id: string) => {
  if (confirm("Deseja remover este profissional?")) {
    const token = localStorage.getItem('token');
    await axios.delete(`http://localhost:3000/api/profissionais/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    carregar();
  }
};

onMounted(carregar);
</script>