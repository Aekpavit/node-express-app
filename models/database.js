const mysql = require('mysql2')

const db = mysql.createConnection({
    host : "localhost" , 
    user : "root",
    password : "",
    database : "t_store"
})



db.connect(err =>{
    if(err) throw err
    console.log('db conect')
})

module.exports = db