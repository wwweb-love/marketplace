import styled from "styled-components"
import { AuxiliaryPanel, ProductMain, ProductsFromTheCategory, ProductDescription, ProductInfo, ProductReviews } from "./components"

const ProductContainer = ({className}) => {
    return (
        <div className={className}>
            <AuxiliaryPanel />

            <ProductMain />

            <ProductsFromTheCategory />

            <ProductDescription />

            <ProductInfo />

            <ProductReviews />
        </div>
    )
}

export const Product = styled(ProductContainer)`
    width: 1416px;

    display: flex;
    flex-direction: column;
    gap: 50px;
`