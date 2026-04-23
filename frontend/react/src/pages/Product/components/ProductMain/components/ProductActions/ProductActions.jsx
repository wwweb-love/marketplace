import styled from "styled-components"
import { ProductSale, ProductPay, ProductDelivery, ProductMarket } from "./components"

const ProductActionsContainer = ({ className }) => {
    return (
        <div className={className}>
            {/* <ProductSale /> */}
            <ProductPay />
            {/* <ProductDelivery /> */}
            <ProductMarket />
        </div>
    )
}


export const ProductActions = styled(ProductActionsContainer)`
    width: 388px;
    display: flex;
    flex-direction: column;

    gap: 20px;
`