import styled from "styled-components"
import StartSVG from "../../../../../../assets/img/main/star-yellow.svg?react"
import QuestionIMG from "../../../../../../assets/img/main/question.png"
import { Review } from "./components"
const ProducReviewsAllContainer = ({ className }) => {
    return (
        <div className={className}>
            <div className="title">Отзывы о товаре</div>
            <div className="list-reviews">
                <Review />
                <Review />
                <Review />
                <Review />
                <Review />
                <Review />
            </div>
        </div>
    )
}


export const ProducReviewsAll = styled(ProducReviewsAllContainer)`
    width: 815px;
    display: flex;
    flex-direction: column;
    gap: 20px;

    .title {
        font-size: 32px;
        font-weight: 600;
    }

    .list-reviews {
        display: flex;
        flex-direction: column;
        gap: 25px;
    }
`