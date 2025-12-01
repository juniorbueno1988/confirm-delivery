# Sistema de Confirmação de Entrega -- React + Vite + Bootstrap

Este projeto é uma tela simples onde **fornecedor** e **cliente** podem
confirmar uma entrega e liberar o pagamento.\
Foi desenvolvido usando **React**, **Vite** e **Bootstrap**.

------------------------------------------------------------------------

## 🚀 Tecnologias usadas

-   **React**
-   **Vite**
-   **JavaScript (ES6+)**
-   **Bootstrap 5**

------------------------------------------------------------------------

## 📁 Estrutura inicial do projeto (limpa)

Após limpar os arquivos desnecessários, sua estrutura deve ficar assim:

    project/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── /public
    ├── /src
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── /assets (opcional)
    └── /node_modules

Itens que você **pode apagar**: - `src/assets/react.svg` -
`public/vite.svg` - Qualquer imagem que o template cria

Itens que você **NÃO pode apagar**: - `vite.config.js` - `main.jsx` -
`index.html`

------------------------------------------------------------------------

## ⚙️ Como rodar o projeto

Na pasta do projeto:

``` bash
npm install
npm run dev
```

------------------------------------------------------------------------

## 🧱 Tela criada no projeto

A tela contém:

-   Título com nome da empresa
-   Checkbox para **Fornecedor confirmar entrega**
-   Checkbox para **Cliente liberar pagamento**
-   Botão finalizando a operação
-   Alertas visuais do Bootstrap

------------------------------------------------------------------------

## 🧩 Código usado na tela (App.jsx)

``` jsx
import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [entregaConfirmada, setEntregaConfirmada] = useState(false);
  const [pagamentoLiberado, setPagamentoLiberado] = useState(false);

  const handleConfirmar = () => {
    if (entregaConfirmada && pagamentoLiberado) {
      alert("Entrega confirmada e pagamento liberado!");
    } else {
      alert("Confirme todos os passos antes de continuar.");
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Confirmação de Entrega</h2>

      <div className="card p-4 shadow">
        <div className="form-check mb-3">
          <input
            className="form-check-input"
            type="checkbox"
            id="entregaFornecedor"
            checked={entregaConfirmada}
            onChange={() => setEntregaConfirmada(!entregaConfirmada)}
          />
          <label className="form-check-label" htmlFor="entregaFornecedor">
            Fornecedor confirmou a entrega
          </label>
        </div>

        <div className="form-check mb-4">
          <input
            className="form-check-input"
            type="checkbox"
            id="pagamentoCliente"
            checked={pagamentoLiberado}
            onChange={() => setPagamentoLiberado(!pagamentoLiberado)}
          />
          <label className="form-check-label" htmlFor="pagamentoCliente">
            Cliente liberou o pagamento
          </label>
        </div>

        <button className="btn btn-primary w-100" onClick={handleConfirmar}>
          Finalizar
        </button>
      </div>
    </div>
  );
}

export default App;
```

------------------------------------------------------------------------

## 🧼 Como deixar o projeto limpo

Você pode remover:

-   Imagens padrão (react.svg / vite.svg)
-   Código comentado
-   CSS padrão gerado pelo template

E manter somente a estrutura essencial para seu projeto.

------------------------------------------------------------------------

## 📝 Próximos passos (opcional)

Você pode adicionar:

-   Integração com API real
-   Login de fornecedor e cliente
-   Upload de foto da entrega
-   Modal de confirmação
-   Layout mais completo com Bootstrap

------------------------------------------------------------------------

## 👤 Autor

Projeto desenvolvido durante orientação passo a passo via ChatGPT.

------------------------------------------------------------------------
