import styled from "styled-components"
import { ProductImages, ProductParams, ProductActions } from "./components"
const ProductMainContainer = ({ className }) => {
    return (
        <div className={className}>
            <ProductImages />
            <ProductParams />
            <ProductActions />
        </div>
    )
}


export const ProductMain = styled(ProductMainContainer)`
    display: flex;
    justify-content: space-between;
`