<template>
  <div style="text-align: center; margin-top: 100px; font-family: sans-serif;">
    <h1>Sistema de Gestão - Libras</h1>
    <form @submit.prevent="handleLogin" style="display: inline-block; text-align: left; padding: 25px; border: 1px solid #ddd; border-radius: 12px; background: #f9f9f9;">
      <div style="margin-bottom: 15px;">
        <label>E-mail</label>
        <input type="email" v-model="email" required style="width: 100%; padding: 10px; margin-top: 5px;" />
      </div>
      <div style="margin-bottom: 15px;">
        <label>Senha</label>
        <input type="password" v-model="senha" required style="width: 100%; padding: 10px; margin-top: 5px;" />
      </div>
      <p v-if="erro" style="color: red;">{{ erro }}</p>
      <button type="submit" style="width: 100%; padding: 12px; background: #4CAF50; color: white; border: none; border-radius: 6px; cursor: pointer;">
        Entrar
      </button>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import axios from 'axios';

const email = ref('');
const senha = ref('');
const erro = ref('');
const router = useRouter();

const handleLogin = async () => {
  try {
    const res = await axios.post('http://localhost:3000/api/auth/login', {
      email: email.value,
      senha: senha.value
    });
    
    // Salva o token e redireciona
    localStorage.setItem('token', res.data.token);
    router.push('/dashboard');
  } catch (e: any) {
    erro.value = e.response?.data?.erro || 'Falha na conexão';
  }
};
</script>