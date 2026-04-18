import styled from "styled-components"
import StarSVG from "../../../../../../../../../../assets/img/main/star-yellow.svg?react"
import ReviewsSVG from "../../../../../../../../../../assets/img/main/reviews.svg?react"

const ReviewsCardContainer = ({ className }) => {
    return (
        <div className={className}>
            <div className="star-block block">
                <StarSVG className="svg" />
                4.6
            </div>

            <div className="reviews-block block">
                <ReviewsSVG className="svg"/>
                707 отзывов
            </div>
        </div>
    )
}


export const ReviewsCard = styled(ReviewsCardContainer)`
    display: flex;
    justify-content: start;
    align-items: center;
    gap: 10px;
    font-size: 13px;

    .block {
        display: flex;
        justify-content: center;
        align-items: center;
    }

    .svg {
        width: 17px;
        height: 17px;
        display: flex;
        justify-content: center;
        align-items: center;
        margin-right: 5px;
    }
`