import { Router, Response } from 'express';
import Turma from '../models/Turma';
import { verificarToken, AuthRequest } from '../middlewares/authMiddleware';

const router = Router();

// Listar Turmas
router.get('/turmas', verificarToken, async (req: AuthRequest, res: Response) => {
  try {
    const turmas = await Turma.find();
    res.json(turmas);
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao buscar turmas' });
  }
});

// Cadastrar Turma
router.post('/turmas', verificarToken, async (req: AuthRequest, res: Response) => {
  try {
    const novaTurma = new Turma(req.body);
    await novaTurma.save();
    res.status(201).json(novaTurma);
  } catch (error: any) {
    res.status(400).json({ erro: 'Erro ao salvar turma' });
  }
});

// Excluir Turma
router.delete('/turmas/:id', verificarToken, async (req: AuthRequest, res: Response) => {
  try {
    await Turma.findByIdAndDelete(req.params.id);
    res.json({ mensagem: 'Turma removida' });
  } catch (error) {
    res.status(400).json({ erro: 'Erro ao excluir turma' });
  }
});

export default router;