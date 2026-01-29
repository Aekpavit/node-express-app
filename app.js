const express = require('express')
const PORT = 3000
const path = require('path')
const app = express()


app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.set(`view engine`,`ejs`)
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
const mianRouter = require('./routes/main.routes')
const waterRouter = require('./routes/water.routes')

app.use('/',mianRouter)
app.use('/api',waterRouter)

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`)
})
