const express = require("express")
const cors = require("cors")
const fs = require("fs")
const path = require("path")

const app = express()

app.use(cors())
app.use(express.json())

const caminhoArquivo = path.join(__dirname, "data", "alunos.json")

function lerDados() {
  const dados = fs.readFileSync(caminhoArquivo)
  return JSON.parse(dados)
}

function salvarDados(dados) {
  fs.writeFileSync(
    caminhoArquivo,
    JSON.stringify(dados, null, 2)
  )
}
// gets para apresentar os dados
app.get("/alunos", (req, res) => {
  const alunos = lerDados()
  res.json(alunos)
})

app.get("/alunos/:id", (req, res) => {
  const alunos = lerDados()
  const id = Number(req.params.id)

  const aluno = alunos.find(a => a.id === id)

  if (!aluno)
    return res.status(404).json({ erro: "Aluno não encontrado" })

  res.json(aluno)
})
// e put para atualizar eles
app.put("/alunos/:id", (req, res) => {
  const alunos = lerDados()
  const id = Number(req.params.id)

  const index = alunos.findIndex(a => a.id === id)

  if (index === -1)
    return res.status(404).json({ erro: "Aluno não encontrado" })

  alunos[index] = req.body

  salvarDados(alunos)

  res.json(alunos[index])
})

app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000")
})
