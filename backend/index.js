import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import pkg from "pg"
dotenv.config()
const {Pool} = pkg

const pool = new Pool({
    connectionString:process.env.CONNECTION_STRING
})

const app = express()
app.use(express.json())
app.use(cors())

app.listen(3000,
    ()=>{
        console.log("backend rodando")
    }
)
const r = await pool.query("select current_database() db, current_schema() schema");
console.log("DB INFO:", r.rows[0]);
export default pool;