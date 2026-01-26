import { Router } from 'express';
import * as h from '../handlers/inventory.handler.js';

const router = Router();

router.post('/', h.create);
router.get('/:productId', h.getStock);
router.post('/:productId/decrease', h.decrease);
router.post('/:productId/increase', h.increase);
router.get('/alerts/low-stock', h.lowStock);

export default router;
