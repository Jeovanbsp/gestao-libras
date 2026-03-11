import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '../views/LoginView.vue'
import DashboardView from '../views/DashboardView.vue'
import AlunosView from '../views/AlunosView.vue'

const router = createRouter({
  history: createWebHistory('/'), 
  routes: [
    {
      path: '/',
      name: 'login',
      component: LoginView
    },
    {
      path: '/dashboard',
      name: 'dashboard',
      component: DashboardView,
      meta: { requiresAuth: true }
    },
    {
      path: '/alunos',
      name: 'alunos',
      component: AlunosView,
      meta: { requiresAuth: true }
    },
    {
      path: '/turmas',
      name: 'turmas',
      // Aqui usamos o import dinâmico que também evita erros de leitura
      component: () => import('../views/TurmasView.vue'),
      meta: { requiresAuth: true }
    }
  ]
})

// Trava de segurança para o Login
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token');
  if (to.meta.requiresAuth && !token) {
    next('/');
  } else {
    next();
  }
});

export default router