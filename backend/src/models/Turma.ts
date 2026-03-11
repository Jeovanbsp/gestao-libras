import mongoose, { Schema, Document } from 'mongoose';

export interface ITurma extends Document {
  nome: string;
  nivel: string;
  horario: string;
}

const TurmaSchema: Schema = new Schema({
  nome: { type: String, required: true },
  nivel: { type: String, required: true }, // Ex: Básico, Avançado
  horario: { type: String, required: true } // Ex: Segunda e Quarta, 19h
}, { timestamps: true });

export default mongoose.model<ITurma>('Turma', TurmaSchema);