import { useState } from 'react'
import './App.css'

function App() {
  // Estados para os inputs
  const [descricao, setDescricao] = useState('')
  const [quantidade, setQuantidade] = useState('')
  const [valorUnitario, setValorUnitario] = useState('')
  
  // Estado para a lista de itens
  const [itens, setItens] = useState([])

  // Função para adicionar item
  const adicionarItem = () => {
    if (!descricao || !quantidade || !valorUnitario) {
      alert('Preencha todos os campos!')
      return
    }

    const novoItem = {
      id: Date.now(),
      descricao,
      quantidade: parseInt(quantidade),
      valorUnitario: parseFloat(valorUnitario),
      valorTotal: parseInt(quantidade) * parseFloat(valorUnitario)
    }

    setItens([...itens, novoItem])
    
    // Limpar inputs
    setDescricao('')
    setQuantidade('')
    setValorUnitario('')
  }

  // Função para remover item
  const removerItem = (id) => {
    setItens(itens.filter(item => item.id !== id))
  }

  // Calcular total geral
  const totalGeral = itens.reduce((total, item) => total + item.valorTotal, 0)

  return (
    <div className="app">
      <h1>Orçamento</h1>
      
      {/* Formulário para adicionar itens */}
      <div className="formulario">
        <input
          type="text"
          placeholder="Descrição do item"
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
        />
        <input
          type="number"
          placeholder="Quantidade"
          value={quantidade}
          onChange={(e) => setQuantidade(e.target.value)}
          min="1"
        />
        <input
          type="number"
          placeholder="Valor Unitário"
          value={valorUnitario}
          onChange={(e) => setValorUnitario(e.target.value)}
          step="0.01"
          min="0"
        />
        <button onClick={adicionarItem}>Adicionar</button>
      </div>

      {/* Tabela de itens */}
      {itens.length > 0 ? (
        <>
          <table className="tabela-orcamento">
            <thead>
              <tr>
                <th>Descrição</th>
                <th>Qtd</th>
                <th>Unitário</th>
                <th>Total</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {itens.map(item => (
                <tr key={item.id}>
                  <td>{item.descricao}</td>
                  <td>{item.quantidade}</td>
                  <td>R$ {item.valorUnitario.toFixed(2)}</td>
                  <td>R$ {item.valorTotal.toFixed(2)}</td>
                  <td>
                    <button 
                      className="btn-remover"
                      onClick={() => removerItem(item.id)}
                    >
                      Remover
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Total Geral */}
          <div className="total-geral">
            <strong>Total Geral: R$ {totalGeral.toFixed(2)}</strong>
          </div>
        </>
      ) : (
        <p className="lista-vazia">Nenhum item adicionado ao orçamento.</p>
      )}
    </div>
  )
}

export default App