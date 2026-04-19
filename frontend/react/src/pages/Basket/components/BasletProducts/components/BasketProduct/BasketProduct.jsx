import styled from "styled-components"
import { AvatarTitleProduct, PriceCountProduct } from "./components"

const BasketProductContainer = ({ className }) => {
    return (
        <div className={className}>
            <AvatarTitleProduct />
            <PriceCountProduct />
        </div>
    )
}


export const BasketProduct = styled(BasketProductContainer)`
    background-color: white;
    padding: 20px;
    border-radius: 25px;
    display: flex;
    justify-content: space-between;
    align-items: center;
`