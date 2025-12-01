import React from "react";
import ConfirmDelivery from "./components/ConfirmDelivery";

export default function App() {
  const pedido = {
    id: "ORD-20251201-001",
    cliente: "João Silva",
    fornecedor: "Acme Distribuidora",
    itens: [
      { nome: "Parafuso M6", qtd: 100 },
      { nome: "Porca M6", qtd: 100 },
    ],
    valor: 450.0,
    endereco: "Av. Paulista, 1000 - São Paulo, SP",
  };

  return (
    <div className="container py-5">
      <h1 className="mb-4 text-center">Confirmação de Entrega</h1>
      <ConfirmDelivery pedido={pedido} />
    </div>
  );
}
