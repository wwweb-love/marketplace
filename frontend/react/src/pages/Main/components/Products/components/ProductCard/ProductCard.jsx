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
    height: 367px;
    border-radius: 23px;
    overflow: hidden;
    cursor: pointer;
    border: 1px solid #fff;

    &:hover {
        border: 1px solid silver;
        box-shadow: 10px 10px 10px silver;
    }
`