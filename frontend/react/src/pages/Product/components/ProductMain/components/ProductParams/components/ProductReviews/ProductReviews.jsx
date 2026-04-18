import styled from "styled-components"
import StarSVG from "../../../../../../../../assets/img/main/star-yellow.svg?react"
import ReviewsSVG from "../../../../../../../../assets/img/main/reviews.svg?react"

const ProductReviewsContainer = ({ className }) => {
    return (
        <div className={className}>
            <div className="star-block block">
                <StarSVG className="svg" />
                4.6
            </div>

            <div className="reviews-block block">
                {/* <ReviewsSVG className="svg" /> */}
                707 отзывов
            </div>
        </div>
    )
}


export const ProductReviews = styled(ProductReviewsContainer)`
    display: flex;   
    align-items: center; 
    gap: 15px;              
    font-size: 16px;
    align-self: flex-start;
    width: fit-content;
    color: #8b8b8b;
    font-weight: 600;
    cursor: pointer;

    &:hover {
        color: #005bff;
    }

    .block {
        display: flex;
        align-items: center;
        gap: 5px;        
    }

    .svg {
        width: 17px;
        height: 17px;
    }

`