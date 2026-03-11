import mongoose, { Schema, Document } from 'mongoose';
import bcrypt from 'bcryptjs';

export interface IUsuario extends Document {
  nome: string;
  email: string;
  senha: string;
}

const UsuarioSchema: Schema = new Schema({
  nome: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  senha: { type: String, required: true }
});

// Removendo o 'next' e deixando apenas o 'async' para o TypeScript ficar feliz
UsuarioSchema.pre('save', async function (this: any) {
  if (!this.isModified('senha')) return; // Substituímos o 'return next()' por apenas 'return;'
  
  this.senha = await bcrypt.hash(this.senha, 10);
});

export default mongoose.model<IUsuario>('Usuario', UsuarioSchema);