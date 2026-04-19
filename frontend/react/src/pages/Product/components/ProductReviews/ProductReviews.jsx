import styled from "styled-components"
import { ProducReviewsAll, ProductAnalitycReviews } from "./components"
const ProductReviewsContainer = ({ className }) => {
    return (
        <div className={className}>
            <ProducReviewsAll />
            <ProductAnalitycReviews />
        </div>
    )
}


export const ProductReviews = styled(ProductReviewsContainer)`
    width: 1416px;
    display: flex;
    justify-content: space-between;

`