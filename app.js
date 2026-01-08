import express from 'express'
import session from 'express-session'
import dotenv from 'dotenv'

dotenv.config()

const app = express()

app.set('view engine', 'ejs')
app.set('views', 'src/views')

app.use(express.urlencoded({ extended: true }))
app.use(express.static('public'))

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false
}))

import menuRoutes from './routes/menu.routes.js'
app.use('/menus', menuRoutes)

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000')
})
