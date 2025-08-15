import { useState } from "react";
import Carrinho from "./components/Carrinho";
import { ProdutosContext } from "./contexts/ProdutosContext";
import Produtos from "./components/Produtos";
import "./App.css";

function App() {

  const [itemsCarrinho, setItemsCarrinho] = useState([]);

  return (
    <ProdutosContext.Provider value={{itemsCarrinho, setItemsCarrinho}}>
      <Produtos/>
      <Carrinho/>
    </ProdutosContext.Provider>
  );
};

export default App;
