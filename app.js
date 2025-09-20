const express = require('express')
const app = express()
const PORT = 3000
const fs = require('fs')// manipulaçao de arquivos e pastas do sistema operacional - fs: file system

app.get("/produtos", (req, res) => {
    try {
        //lendo o arquivo JSON
        const data = fs.readFileSync("./produtos.json", "utf-8")
        //transformando o JSON em objeto JS
        let produtos = JSON.parse(data)

        const { nomeProduto, vMax, vMin } = req.query

        if (nomeProduto) {
            produtos = produtos.filter(produto =>
                produto.nome.toLowerCase().includes(nomeProduto.toLowerCase())
            )
        }

        if (isNaN(vMax) || vMax == null) {
            return res.status(400).send('Entrada invalida do vMax')
        }
        if (isNaN(vMin) || vMin == null) {
            return res.status(400).send('Entrada invalida vMin')
        }

        if (vMin) {
            produtos = produtos.filter(produto => 
                produto.preco >= vMin
            )
        }
        if (vMax) {
            produtos = produtos.filter(produto =>
                produto.preco <= vMax
            )
        }

        res.status(200).json(produtos)
    } catch (error) {
        console.error("Erro ao ler arquivo JSON: ", error)
        res.status(500).json({ message: "Erro interno no servidor" })
    }
})

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`)
})