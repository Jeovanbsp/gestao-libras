import { Router } from 'express';
import { criarProfissional, listarProfissionais } from '../controllers/ProfissionalController';
import { verificarToken } from '../middlewares/authMiddleware';

const router = Router();

router.post('/profissionais', verificarToken, criarProfissional);
router.get('/profissionais', verificarToken, listarProfissionais);

export default router;  