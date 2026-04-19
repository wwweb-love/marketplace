import styled from "styled-components"
import { BasketProduct } from "./components"

const BasketProductsContainer = ({ className }) => {
    return (
        <div className={className}>
            <BasketProduct />
            <BasketProduct />
            <BasketProduct />
            <BasketProduct />
        </div>
    )
}


export const BasketProducts = styled(BasketProductsContainer)`
    width: 935px;
    display: flex;
    flex-direction: column;
    gap: 20px;
`