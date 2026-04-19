import styled from "styled-components"
import { StarCountAnalytic, StarInfoAnalytic } from "./components"

const ProductAnalitycReviewsContainer = ({ className }) => {
    return (
        <div className={className}>
            <StarCountAnalytic />
            <StarInfoAnalytic />
        </div>
    )
}


export const ProductAnalitycReviews = styled(ProductAnalitycReviewsContainer)`
    display: flex;
    flex-direction: column;
    width: 388px;
    gap: 20px;
    
`