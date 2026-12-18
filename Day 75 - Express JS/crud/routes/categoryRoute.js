const express =require('express')
const catControllers = require('../controllers/categoryController')

const router = express.Router()

router.get('/get-categories', catControllers.getCategories)

module.exports = router