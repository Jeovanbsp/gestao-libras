import { Request, Response } from 'express';
import Matricula from '../models/Matricula';

// Criar nova matrícula
export const criarMatricula = async (req: Request, res: Response) => {
  try {
    const novaMatricula = new Matricula(req.body);
    const matriculaSalva = await novaMatricula.save();
    
    res.status(201).json(matriculaSalva);
  } catch (erro) {
    res.status(400).json({ erro: 'Erro ao realizar matrícula. Verifique os IDs enviados.', detalhes: erro });
  }
};

// Listar matrículas (trazendo o nome do aluno e da turma para facilitar a visualização)
export const listarMatriculas = async (req: Request, res: Response) => {
  try {
    const matriculas = await Matricula.find()
      .populate('aluno', 'nome email')
      .populate('turma', 'nome nivel');
    res.status(200).json(matriculas);
  } catch (erro) {
    res.status(500).json({ erro: 'Erro ao buscar matrículas.' });
  }
};