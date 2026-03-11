import { Request, Response } from 'express';
import Orcamento from '../models/Orcamento';

export const criarOrcamento = async (req: Request, res: Response) => {
  try {
    const novoOrcamento = new Orcamento(req.body);
    const orcamentoSalvo = await novoOrcamento.save();
    res.status(201).json(orcamentoSalvo);
  } catch (erro) {
    res.status(400).json({ erro: 'Erro ao gerar orçamento.', detalhes: erro });
  }
};

export const listarOrcamentos = async (req: Request, res: Response) => {
  try {
    const orcamentos = await Orcamento.find();
    res.status(200).json(orcamentos);
  } catch (erro) {
    res.status(500).json({ erro: 'Erro ao buscar orçamentos.' });
  }
};