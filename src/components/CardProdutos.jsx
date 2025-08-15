import { memo, useCallback, useContext} from "react";
import { ProdutosContext } from "../contexts/ProdutosContext";
import styled from "@emotion/styled";

const cores = {
    Principal: '#8cbce9ff',
    Secundaria: '#636c9779',
    DentroCarrinho: '#198754',
    ForaCarrinho: '#6c757d',
}

const Div = styled.div`

    display: flex;
    flex-direction: column;
    gap: 1rem;

    width: fit-content;
    margin: auto;
    padding: 2rem;

    background-color: ${cores.Secundaria};
    border: 2px solid ${cores.Principal};
    border-radius: 15px;
    
    color: ${cores.Principal};
`;

const Button = styled.button`
    width: fit-content;
    padding: .5rem;
    margin: auto;

    background-color: ${({noCarrinho}) => noCarrinho ? cores.DentroCarrinho : cores.ForaCarrinho};

    border: 2px solid ${cores.Principal};
    border-radius: 15px;
`

function CardProdutos({produto}) {

    const {itemsCarrinho, setItemsCarrinho} = useContext(ProdutosContext);

    const noCarrinho = itemsCarrinho.some(item => item.nome === produto.nome);

    const handlerAdicaoCarrinho = useCallback(() => {
        if (!noCarrinho) {
            setItemsCarrinho(prev => [...prev, produto]);
            return;
        }

        setItemsCarrinho(prev => prev.filter(item => item.nome !== produto.nome));

    }, [noCarrinho,itemsCarrinho, produto]);

    return (
        <Div>
            <h1>{produto.nome}</h1>
            <h3>R$ {produto.preco}</h3>
            <Button onClick={handlerAdicaoCarrinho} noCarrinho={noCarrinho}>{noCarrinho ? 'item adicionado' : 'Adicionar ao carrinho'}</Button>
        </Div>
    );
};

export default memo(CardProdutos);