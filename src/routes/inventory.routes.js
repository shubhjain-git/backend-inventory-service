const router = require('express').Router();
const h = require('../handlers/inventory.handler');

router.post('/', h.create);
router.get('/:productId', h.getStock);
router.post('/:productId/decrease', h.decrease);
router.post('/:productId/increase', h.increase);
router.get('/alerts/low-stock', h.lowStock);

module.exports = router;
