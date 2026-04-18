import styled from "styled-components"
import { AuxiliaryPanel, ProductMain } from "./components"

const ProductContainer = ({className}) => {
    return (
        <div className={className}>
            <AuxiliaryPanel />

            <ProductMain />
        </div>
    )
}

export const Product = styled(ProductContainer)`
    width: 1416px;

    display: flex;
    flex-direction: column;
    gap: 10px;
`