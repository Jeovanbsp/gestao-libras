import mongoose, { Schema, Document } from 'mongoose';

export interface IAluno extends Document {
  nome: string;
  email: string;
  telefone: string;
}

const AlunoSchema: Schema = new Schema({
  nome: { type: String, required: true },
  email: { type: String, required: true, unique: true }, // O erro sugere que este e-mail já existe
  telefone: { type: String }
}, { timestamps: true });

export default mongoose.model<IAluno>('Aluno', AlunoSchema);