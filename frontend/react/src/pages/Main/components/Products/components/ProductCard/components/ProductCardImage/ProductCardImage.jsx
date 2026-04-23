import styled from "styled-components"
import SaleSVG from "../../../../../../../../assets/img/main/sale.svg?react"
import { LikeCard, SaleCard } from "./components"

const ProductCardImageContainer = ({ className }) => {

    return (
        <div className={className}>

            {/* <LikeCard /> */}

            <img className="product-card-img" src="https://ir.ozone.ru/s3/multimedia-p/wc300/6590093317.jpg" alt="Товар" />
        
            {/* <SaleCard /> */}
        
        </div>
    )
}

export const ProductCardImage = styled(ProductCardImageContainer)`
    width: 265px;
    height: 265px;
    background-color: white;

    display: flex;
    flex-direction: column;
    justify-content: space-around;

    cursor: pointer;
    

    .product-card-img {
        width: 265px;
    }
`