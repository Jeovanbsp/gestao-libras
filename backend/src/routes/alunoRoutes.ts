import { Router, Response } from 'express';
import Aluno from '../models/Aluno';
import { verificarToken, AuthRequest } from '../middlewares/authMiddleware';

const router = Router();

// LISTAR ALUNOS
router.get('/alunos', verificarToken, async (req: AuthRequest, res: Response) => {
  try {
    const alunos = await Aluno.find();
    res.json(alunos);
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao buscar alunos' });
  }
});

// CADASTRAR ALUNO
router.post('/alunos', verificarToken, async (req: AuthRequest, res: Response) => {
  try {
    const { nome, email, telefone } = req.body;

    // Criando o novo documento
    const novoAluno = new Aluno({ nome, email, telefone });
    
    // Tentando salvar no MongoDB
    await novoAluno.save();
    
    res.status(201).json(novoAluno);
  } catch (error: any) {
    // ⚠️ OLHE O TERMINAL DO VS CODE SE DER ERRO ⚠️
    console.error("❌ ERRO DETALHADO NO BACKEND:", error);

    // Se o erro for de e-mail repetido
    if (error.code === 11000) {
      return res.status(400).json({ erro: 'Este e-mail já está cadastrado.' });
    }

    res.status(400).json({ erro: 'Erro ao salvar: ' + error.message });
  }
});

// EXCLUIR ALUNO
router.delete('/alunos/:id', verificarToken, async (req: AuthRequest, res: Response) => {
  try {
    await Aluno.findByIdAndDelete(req.params.id);
    res.json({ mensagem: 'Aluno removido' });
  } catch (error) {
    res.status(400).json({ erro: 'Erro ao excluir' });
  }
});

export default router;