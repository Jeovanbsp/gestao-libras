import { Router } from 'express';
import { criarOrcamento, listarOrcamentos } from '../controllers/OrcamentoController';
import { verificarToken } from '../middlewares/authMiddleware';

const router = Router();

router.post('/orcamentos', verificarToken, criarOrcamento);
router.get('/orcamentos', verificarToken, listarOrcamentos);

export default router;