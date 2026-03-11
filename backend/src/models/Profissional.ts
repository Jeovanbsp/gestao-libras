import mongoose, { Schema, Document } from 'mongoose';

export interface IProfissional extends Document {
  nome: string;
  email: string;
  especialidade: string;
  certificacao: string;
  disponibilidadeAgenda: boolean;
}

const ProfissionalSchema: Schema = new Schema(
  {
    nome: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    especialidade: { type: String, required: true, enum: ['Jurídico', 'Saúde', 'Eventos', 'Geral'] },
    certificacao: { type: String, required: true, enum: ['Prolibras', 'CAS', 'Nenhuma'] },
    disponibilidadeAgenda: { type: Boolean, default: true }
  },
  { timestamps: true }
);

export default mongoose.model<IProfissional>('Profissional', ProfissionalSchema);