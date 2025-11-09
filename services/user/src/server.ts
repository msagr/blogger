import express from 'express'
import connectDB from './utils/db.js'
import userRouter from './routes/user.js'
import 'dotenv/config'

const app = express()

const PORT =  process.env.PORT || 3000

connectDB()

app.use('/api/v1', userRouter)

app.get('/', (req, res) => {
    res.write('Hello, Welcome to Blogger')
    res.end()
})

app.listen(PORT, () => {
    console.log(`App running on ${PORT}`)
})