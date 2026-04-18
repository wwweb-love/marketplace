import styled from "styled-components"
import { ProductReviews, PanelColors, PanelSize, ProductDescription } from "./components"

const ProductParamsContainer = ({ className }) => {
    return (
        <div className={className}>
            <div className="product-title">Бейсболка Головные уборы</div>
            <ProductReviews />
            <PanelColors />
            <PanelSize />
            <ProductDescription />
        </div>
    )
}


export const ProductParams = styled(ProductParamsContainer)`
    width: 410px;
    display: flex;
    flex-direction: column;
    gap: 10px;

    .product-title {
        font-size: 24px;
        font-weight: 600;
    }

    
`
