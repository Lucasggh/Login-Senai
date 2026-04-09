import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import pkg from "pg"
import route from "./src/routes/routes.js"
import {createClient} from "redis"
dotenv.config()
const {Pool} = pkg

const pool = new Pool({
    host:process.env.HOST,
    database:process.env.DATABASE,
    port:process.env.PORT,
    password:process.env.PG_PASSWORD,
    user:process.env.USER
})

const redisClient = createClient({
    url:"redis://localhost:6379"
})
redisClient.connect()
  .then(() => console.log("Redis conectado!"))
  .catch((err) => console.error("Erro ao conectar no Redis:", err));

const app = express()
app.use(express.json())
app.use(cors())
app.use('/api',route)
app.listen(3000,
    ()=>{
        console.log("backend rodando")
    }
)   
const r = await pool.query("select current_database() db, current_schema() schema");
console.log("DB INFO:", r.rows[0]);
export default pool;
export {redisClient};