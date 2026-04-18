import styled from "styled-components"
import { ProductCardImage, ProductCardDescription } from "./components"

const ProductCardContainer = ({ className }) => {

    return (
        <div className={className}>
            <ProductCardImage />
            <ProductCardDescription />
        </div>
    )
}

export const ProductCard = styled(ProductCardContainer)`
    width: 264px;
    height: 466px;
    border-radius: 23px;
    overflow: hidden;
`