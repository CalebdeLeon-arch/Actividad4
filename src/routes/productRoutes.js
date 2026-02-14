const express = require('express');
const { authRequired } = require('../middlewares/auth');
const productController = require('../controllers/productController');

const router = express.Router();

router.use(authRequired);

router.get('/', productController.list);
router.get('/:id', productController.getById);
router.post('/', productController.create);
router.put('/:id', productController.update);
router.delete('/:id', productController.remove);

module.exports = router;
