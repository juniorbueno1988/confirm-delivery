import React, { useState } from 'react'

export default function ConfirmDelivery({ pedido }) {
  const [clienteConfirmou, setClienteConfirmou] = useState(false)
  const [pagamentoLiberado, setPagamentoLiberado] = useState(false)
  const [loading, setLoading] = useState(false)

  function handleConfirmDelivery() {
    setLoading(true)
    setTimeout(() => {
      setClienteConfirmou(true)
      setLoading(false)
    }, 700)
  }

  function handleReleasePayment() {
    if (!clienteConfirmou) {
      alert('O cliente precisa confirmar a entrega antes de liberar o pagamento.')
      return
    }
    setLoading(true)
    setTimeout(() => {
      setPagamentoLiberado(true)
      setLoading(false)
    }, 700)
  }

  return (
    <div className="card">
      <div className="card-body">
        <h5 className="card-title">Pedido: {pedido.id}</h5>
        <p className="card-text"><strong>Cliente:</strong> {pedido.cliente}</p>
        <p className="card-text"><strong>Fornecedor:</strong> {pedido.fornecedor}</p>
        <p className="card-text"><strong>Endereço:</strong> {pedido.endereco}</p>

        <div className="mb-3">
          <strong>Itens:</strong>
          <ul>
            {pedido.itens.map((it, i) => (
              <li key={i}>{it.qtd} x {it.nome}</li>
            ))}
          </ul>
        </div>

        <p className="h5">Total: R$ {pedido.valor.toFixed(2)}</p>

        <div className="d-flex gap-2 mt-4">
          <button
            className={`btn btn-primary ${clienteConfirmou ? 'disabled' : ''}`}
            onClick={handleConfirmDelivery}
            disabled={clienteConfirmou || loading}
          >
            {clienteConfirmou ? 'Entrega Confirmada' : 'Confirmar Entrega (Cliente)'}
          </button>

          <button
            className={`btn btn-success ${pagamentoLiberado ? 'disabled' : ''}`}
            onClick={handleReleasePayment}
            disabled={pagamentoLiberado || loading}
          >
            {pagamentoLiberado ? 'Pagamento Liberado' : 'Liberar Pagamento (Fornecedor)'}
          </button>

          <button
            className="btn btn-outline-secondary ms-auto"
            onClick={() => {
              setClienteConfirmou(false)
              setPagamentoLiberado(false)
            }}
            disabled={loading}
          >
            Reset
          </button>
        </div>

        {clienteConfirmou && (
          <div className="alert alert-info mt-3">Cliente confirmou a entrega.</div>
        )}

        {pagamentoLiberado && (
          <div className="alert alert-success mt-3">Pagamento liberado para o fornecedor.</div>
        )}

      </div>
    </div>
  )
}
