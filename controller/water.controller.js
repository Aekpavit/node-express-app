const db = require('../models/database')


exports.getWarter = (req,res) =>{
    const sql = "SELECT * FROM warter" ;
    db.query(sql,(err,result)=>{
        if(err) return res.status(500).json({error: err.message})
            res.json({warter : result})
    })
}

exports.getWarterByID = (req,res) =>{
    const {id} = req.params
    const sql = "SELECT * FROM warter WHERE id = ?";
    db.query(sql,[id],(err,result)=>{
        if(err) return res.status(500).json({err : err.message})
            res.json({warter : result})
    })
}


exports.deleteWater = (req,res) =>{
    const {id} = req.params
    const sql = "DELETE FROM warter WHERE id = ?"
    db.query(sql,[id],(err,result)=>{
        if(err) return res.status(500).json({err : err.message})
            res.json({succes : true})
    })
}

exports.addWarter = (req,res) =>{
    const {name,price,stock,des} = req.body
    const sql = "INSERT INTO warter(name,price,stock,des)VALUES (?,?,?,?) "
    db.query(sql,[name,price,stock,des],(err,result)=>{
        if(err) return res.status(500).json({err : err.message})
            res.json({name : name , price : price ,stock : stock ,des : des})
    })
}

exports.UpdateWarter = (req,res) =>{
    const {name,price,stock,des} = req.body
    const {id} = req.params
    const sql = `UPDATE warter 
                 SET name=? , price=? ,stock=?
                 WHERE id = ?`
    db.query(sql,[name,price,stock,id,des],(err,result)=>{
        if(err) return res.status(500).json({err : err.message})
            res.json({result : result , name : name ,price : price ,  stock : stock ,des : des})
    })
}

exports.searchWater = (req,res) =>{
    let {keyword} = req.query;
    if(!keyword || keyword.trim() === ''){
        return res.json([]);
    }
    const searchTerm = `%${keyword}%`
    const sql = `
        SELECT * FROM warter 
        WHERE LOWER(name) LIKE ?
        OR CAST(price AS CHAR) LIKE ?
        OR CAST(des AS CHAR) LIKE ?
        ORDER by name ASC
    `
    db.query(sql,[searchTerm,searchTerm,searchTerm],(err,result)=>{
        if(err) return res.status(500).json({err : err.message})
            res.json({warter : result})
    })

}


exports.count = (req,res) =>{
   sql = ("SELECT COUNT(*) FROM warter;")
   db.query(sql,(err,result)=>{
    if(err) return res.status(500).json({err : err.message})
        res.json({total : result[0]})
   })
}