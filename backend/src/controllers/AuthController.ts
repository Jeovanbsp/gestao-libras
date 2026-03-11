import { Request, Response } from 'express';
import Usuario from '../models/Usuario';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

// Função para criar a conta
export const registrar = async (req: Request, res: Response) => {
  try {
    const { nome, email, senha } = req.body;
    
    // Verifica se o e-mail já existe no banco
    const usuarioExistente = await Usuario.findOne({ email });
    if (usuarioExistente) {
      res.status(400).json({ erro: 'E-mail já cadastrado.' });
      return;
    }

    const novoUsuario = new Usuario({ nome, email, senha });
    await novoUsuario.save();

    res.status(201).json({ mensagem: 'Usuário criado com sucesso!' });
  } catch (erro) {
    res.status(500).json({ erro: 'Erro ao registrar usuário.' });
  }
};

// Função para entrar no sistema
export const login = async (req: Request, res: Response) => {
  try {
    const { email, senha } = req.body;

    // Procura o usuário pelo e-mail
    const usuario = await Usuario.findOne({ email });
    if (!usuario) {
      res.status(400).json({ erro: 'E-mail ou senha inválidos.' });
      return;
    }

    // Compara a senha digitada com a senha criptografada do banco
    const senhaValida = await bcrypt.compare(senha, usuario.senha);
    if (!senhaValida) {
      res.status(400).json({ erro: 'E-mail ou senha inválidos.' });
      return;
    }

    // Puxa a chave secreta do arquivo .env (ou usa uma padrão de segurança)
    const secret = process.env.JWT_SECRET || 'chave_reserva_segura';
    
    // Cria o Token (o crachá virtual) válido por 1 dia
    const token = jwt.sign({ id: usuario._id }, secret, { expiresIn: '1d' });

    res.status(200).json({ 
      mensagem: 'Login realizado com sucesso!',
      nome: usuario.nome,
      token: token 
    });
  } catch (erro) {
    res.status(500).json({ erro: 'Erro ao fazer login.' });
  }
};