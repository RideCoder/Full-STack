const express = require('express')
const cors = require('cors')
const app = express()
const port = 3000
const sql = require('./db')


app.use(cors())

async function getUsers(){
    const response = await sql`select * from characters`
    return response
}

app.get('/message', async (req,res) => {
    const response = await getUsers()
    res.json(response);
})

app.listen(port, () => {
    console.log(`Listening on port: ${port}`)
})