const express = require('express');
// import prisma
const prisma = require('./prisma/prismaClient')

const server = express()


server.get('/', (req, res) => {
    res.send("Server is live and ready to give you the data")
})

// Get all quotes
server.get('/quotes', async (req, res) => {
    try{
        let quotes = await prisma.quote.findMany()
        res.send(quotes)
    }

    catch(error){
        res.send(error)
    }
    
})

// Get all authors
server.get('/authors', async (req, res) => {
    try{
        let authors = await prisma.author.findMany()
        res.send(authors)
    }

    catch(error){
        res.send(error)
    }
    
})





const PORT = 4001;

server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    
})
