import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

// Estendendo o tipo Request para podermos guardar o ID do usuário que fez o login
export interface AuthRequest extends Request {
  usuarioId?: string;
}

export const verificarToken = (req: AuthRequest, res: Response, next: NextFunction): void => {
  // O token geralmente é enviado no cabeçalho (header) com a palavra "Bearer " antes
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; 

  if (!token) {
    res.status(401).json({ erro: 'Acesso negado. Token não fornecido.' });
    return;
  }

  try {
    const secret = process.env.JWT_SECRET || 'chave_reserva_segura';
    
    // Tenta abrir o token. Se ele foi alterado ou expirou, vai dar erro e cair no "catch"
    const payload = jwt.verify(token, secret) as { id: string };
    
    req.usuarioId = payload.id; // Salva o ID do seu usuário na requisição
    next(); // Comando mágico que diz: "O token é válido, pode deixar passar!"
  } catch (erro) {
    res.status(403).json({ erro: 'Token inválido ou expirado.' });
  }
};  