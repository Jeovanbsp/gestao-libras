import mongoose, { Schema, Document } from 'mongoose';

export interface IOrcamento extends Document {
  cliente: string;
  tipoEvento: string;
  horasEstimadas: number;
  valorHora: number;
  custoDeslocamento: number;
  valorTotal: number;
  status: string;
}

const OrcamentoSchema: Schema = new Schema(
  {
    cliente: { type: String, required: true },
    tipoEvento: { type: String, required: true, enum: ['Jurídico', 'Saúde', 'Eventos', 'Corporativo'] },
    horasEstimadas: { type: Number, required: true },
    valorHora: { type: Number, required: true },
    custoDeslocamento: { type: Number, default: 0 },
    valorTotal: { type: Number }, // Calculado automaticamente
    status: { type: String, default: 'Rascunho', enum: ['Rascunho', 'Enviado', 'Aprovado', 'Recusado'] }
  },    
  { timestamps: true }
);

// Usando async nós eliminamos a necessidade do 'next'
// O TypeScript vai parar de dar o erro de 'SaveOptions' imediatamente
OrcamentoSchema.pre('save', async function(this: any) {
  const horas = this.horasEstimadas || 0;
  const valor = this.valorHora || 0;
  const deslocamento = this.custoDeslocamento || 0;

  this.valorTotal = (horas * valor) + deslocamento;
});

export default mongoose.model<IOrcamento>('Orcamento', OrcamentoSchema);    