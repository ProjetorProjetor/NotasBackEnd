const fs = require("fs")
const path = require("path")
const caminhoArquivo = path.join(__dirname, "../data/alunos.json")


router.get("/", (req, res) => {
   res.json(alunos)
})

router.put("/:id", (req, res) => {
  const id = Number(req.params.id)
  const novosDados = req.body

  const index = alunos.findIndex(a => a.id === id) 

  if (index === -1) {
    return res.status(404).json({ erro: "Aluno não encontrado" })
  }

  alunos[index] = novosDados 

  salvarArquivo(alunos) 

  res.json(alunos[index])
})


function salvarArquivo(dados) { //modifica o arquivo .json depois que o usuário clica em salvar
  fs.writeFileSync(
    caminhoArquivo,
    JSON.stringify(dados, null, 2)
  )
}
