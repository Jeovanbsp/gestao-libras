import mongoose, { Schema, Document } from 'mongoose';

export interface IMatricula extends Document {
  aluno: mongoose.Types.ObjectId;
  turma: mongoose.Types.ObjectId;
  status: string;
}

const MatriculaSchema: Schema = new Schema(
  {
    // Relacionamento com a tabela 'Aluno'
    aluno: { type: Schema.Types.ObjectId, ref: 'Aluno', required: true },
    // Relacionamento com a tabela 'Turma'
    turma: { type: Schema.Types.ObjectId, ref: 'Turma', required: true },
    status: { type: String, default: 'Ativa', enum: ['Ativa', 'Cancelada', 'Concluída'] }
  },
  { timestamps: true }
);

export default mongoose.model<IMatricula>('Matricula', MatriculaSchema);