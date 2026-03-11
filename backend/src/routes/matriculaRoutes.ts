import { Router } from 'express';
import { criarMatricula, listarMatriculas } from '../controllers/MatriculaController';
import { verificarToken } from '../middlewares/authMiddleware';

const router = Router();

router.post('/matriculas', verificarToken, criarMatricula);
router.get('/matriculas', verificarToken, listarMatriculas);

export default router;