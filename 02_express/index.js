
import express from 'express'

const app = express()
const port = 3000

app.use(express.json())

let teaData = []
let nextId = 1

// ADD A NEW TEA (POST)
app.post('/teas', (req, res) => {
    const { name, price } = req.body

    const newTea = {
        id: nextId++,
        name,
        price
    }

    teaData.push(newTea)

    res.status(201).send(newTea)
})

// GET ALL TEAS
app.get('/teas', (req, res) => {
    res.status(200).send(teaData)
})

// GET TEA BY ID
app.get('/teas/:id', (req, res) => {
    const tea = teaData.find(
        t => t.id === parseInt(req.params.id)
    )

    if (!tea) {
        return res.status(404).send('Tea not found')
    }

    res.status(200).send(tea)
})

// UPDATE TEA (PUT)
app.put('/teas/:id', (req, res) => {
    const tea = teaData.find(
        t => t.id === parseInt(req.params.id)
    )

    if (!tea) {
        return res.status(404).send('Tea not found')
    }

    const { name, price } = req.body

    tea.name = name
    tea.price = price

    res.status(200).send(tea)
})

// DELETE TEA
app.delete('/teas/:id', (req, res) => {
    const index = teaData.findIndex(
        t => t.id === parseInt(req.params.id)
    )

    if (index === -1) {
        return res.status(404).send('Tea not found')
    }

    teaData.splice(index, 1)

    return res.status(200).send('Tea deleted successfully')
})

app.listen(port, () => {
    console.log(`Server is running at port: ${port}`)
})
