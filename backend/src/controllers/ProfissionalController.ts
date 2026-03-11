import { Request, Response } from 'express';
import Profissional from '../models/Profissional';

// Função para cadastrar um novo profissional
export const criarProfissional = async (req: Request, res: Response) => {
  try {
    const novoProfissional = new Profissional(req.body);
    const profissionalSalvo = await novoProfissional.save();
    
    res.status(201).json(profissionalSalvo);
  } catch (erro) {
    res.status(400).json({ erro: 'Erro ao cadastrar profissional. Verifique os dados.', detalhes: erro });
  }
};

// Função para listar o banco de talentos
export const listarProfissionais = async (req: Request, res: Response) => {
  try {
    const profissionais = await Profissional.find();
    res.status(200).json(profissionais);
  } catch (erro) {
    res.status(500).json({ erro: 'Erro ao buscar profissionais.' });
  }
};