import styled from "styled-components"
import { PriceCard, TitleCard, ReviewsCard } from "./components"
const ProductCardDescriptionContainer = ({ className }) => {

    return (
        <div className={className}>
            <PriceCard />
            <TitleCard />
            <ReviewsCard /> 
        </div>
    )
}

export const ProductCardDescription = styled(ProductCardDescriptionContainer)`
    width: 264px;
    height: 102px;
    padding: 10px;

    background-color: white;

    display: flex;
    flex-direction: column;
    justify-content: space-around;
    
`