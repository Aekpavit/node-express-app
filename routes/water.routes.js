const express = require('express')
const router = express.Router()
const contrller = require('../controller/water.controller')

router.get('/seacrh',contrller.searchWater)
router.get('/warter',contrller.getWarter)
router.get('/warter/:id',contrller.getWarterByID)
router.get('/countwarter',contrller.count)
router.post('/warter',contrller.addWarter)
router.delete('/warter/:id',contrller.deleteWater)
router.put('/warter/:id',contrller.UpdateWarter)

module.exports = router




