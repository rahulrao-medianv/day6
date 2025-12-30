const express = require('express')
const dotenv = require('dotenv')
const cors = require('cors')
const pool = require('./database/db')
const initdb = require('./database/initdb')
const userRouter = require('./routes/user')
const loginRouter = require('./routes/login')

dotenv.config()

const app = express()

app.use(cors())
app.use(express.json())

app.use('/client',userRouter);
app.use('/del',userRouter)
app.use('/all',userRouter)
app.use('/reset',userRouter)
app.use('/login',loginRouter)



const port = process.env.PORT || 5000;

app.listen(port,async()=>{
    console.log(`server is running at http://localhost:${port}`)
    await initdb()
});


