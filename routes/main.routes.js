const express  = require('express')
const router = express.Router()


router.get('/',(req,res)=>{
     res.render(`./pages/overviews`,{
        title : "หน้าหลัก",
        name : "หน้าหลัก" ,
        secrth : ""
     })
})

router.get('/warter',(req,res)=>{
    res.render('./pages/warter',{
        title : "เครื่องดื่ม",
        secrth : "เครื่องดื่ม"
    })
})


router.get('/add',(req,res)=>{
    res.render('./pages/add',{
        title : "จัดการ",
        secrth : ""
    })
})
router.get('/addwarter',(req,res)=>{
    res.render('./pages/addwarter',{
        title : "จัดการ เพิ่ม / เครื่องดื่ม",
        secrth : ""
    })
})

module.exports = router
