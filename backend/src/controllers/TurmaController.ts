import { Request, Response } from 'express';
import Turma from '../models/Turma';

// Cadastrar nova turma
export const criarTurma = async (req: Request, res: Response) => {
  try {
    const novaTurma = new Turma(req.body);
    const turmaSalva = await novaTurma.save();
    
    res.status(201).json(turmaSalva);
  } catch (erro) {
    res.status(400).json({ erro: 'Erro ao criar turma. Verifique os dados e se o ID do professor é válido.', detalhes: erro });
  }
};

// Listar turmas (trazendo os dados do professor junto!)
export const listarTurmas = async (req: Request, res: Response) => {
  try {
    // O .populate('professor') substitui o ID de referência pelos dados reais do Profissional
    const turmas = await Turma.find().populate('professor', 'nome especialidade');
    res.status(200).json(turmas);
  } catch (erro) {
    res.status(500).json({ erro: 'Erro ao buscar turmas.' });
  }
};