import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

// Importação das Rotas
import authRoutes from './routes/authRoutes';
import alunoRoutes from './routes/alunoRoutes';
import turmaRoutes from './routes/turmaRoutes';
import orcamentoRoutes from './routes/orcamentoRoutes'; // Agora ativado!
import profissionalRoutes from './routes/profissionalRoutes'; // Agora ativado!
import matriculaRoutes from './routes/matriculaRoutes'; // Agora ativado!

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// ATIVAÇÃO DAS ROTAS NA API
app.use('/api/auth', authRoutes);
app.use('/api', alunoRoutes);
app.use('/api', turmaRoutes);
app.use('/api', orcamentoRoutes);
app.use('/api', profissionalRoutes);
app.use('/api', matriculaRoutes);

const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/sistema-libras';

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB Conectado!');
    app.listen(PORT, () => {
      console.log(`🚀 Servidor rodando na porta ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ Erro de conexão:', err);
  });