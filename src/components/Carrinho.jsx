import { useContext } from "react"
import { ProdutosContext } from "../contexts/ProdutosContext"
import styled from "@emotion/styled";

const cores = {
    Principal: '#8cbce9ff',
    Secundaria: '#435ed679',
}


const Div = styled.div`

    text-align: center;

    display: flex;
    flex-direction: column;
    align-items: center;

    width: fit-content;
    padding: 2rem;

    background-color: ${cores.Secundaria};
    border: 2px solid ${cores.Principal};
    border-radius: 15px;

    color: ${cores.Principal};

`

function Carrinho() {
    
    const {itemsCarrinho} = useContext(ProdutosContext);

    return (
        <Div>
            <h1>Carrinho: {itemsCarrinho.length} Items</h1>
            <p>{itemsCarrinho.map(produto => (
                <>
                    ( {produto.nome} ) R${produto.preco}<br/>
                </>
            ))}</p>
        </Div>
    )
}

export default Carrinho