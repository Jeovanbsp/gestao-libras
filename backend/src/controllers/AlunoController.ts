import { Request, Response } from 'express';
import Aluno from '../models/Aluno';

// Função para criar um novo aluno no banco
export const criarAluno = async (req: Request, res: Response) => {
  try {
    const novoAluno = new Aluno(req.body);
    const alunoSalvo = await novoAluno.save();
    
    // Devolve o aluno salvo com o status 201 (Criado)
    res.status(201).json(alunoSalvo);
  } catch (erro) {
    res.status(400).json({ erro: 'Erro ao criar aluno. Verifique os dados enviados.', detalhes: erro });
  }
};

// Função para listar todos os alunos
export const listarAlunos = async (req: Request, res: Response) => {
  try {
    const alunos = await Aluno.find();
    res.status(200).json(alunos);
  } catch (erro) {
    res.status(500).json({ erro: 'Erro ao buscar alunos.' });
  }
};