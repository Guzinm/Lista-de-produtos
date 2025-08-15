import styled from "@emotion/styled";
import CardProdutos from "./CardProdutos";

const cores = {
    Principal: '#8cbce9ff',
    Secundaria: '#435ed679',
}

const Div = styled.div`
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 3rem;

    width: fit-content;
    margin: auto;
    padding: 2rem;

    background-color: ${cores.Secundaria};
    border: 2px solid ${cores.Principal};
    border-radius: 15px;
    
    color: ${cores.Principal};
`

const H1 = styled.h1`
    text-align: center;
    margin: 2rem;

    color: ${cores.Principal};
`

function Produtos() {

    const mock = [
        {nome: 'Prato de Porcelana', preco: 15},
        {nome: 'Caneca de Porcelana', preco: 8},
        {nome: 'Vaso de Porcelana', preco: 30},
      ];

    return (
        <>
            <H1>Produtos</H1>
            <Div>
                {mock.map(produto => (
                    <CardProdutos key={produto.nome} produto={produto}/>
                ))} 
            </Div>
        </>
    )
}

export default Produtos