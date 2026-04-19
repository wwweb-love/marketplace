import styled from "styled-components"
import StarSVG from "../../../../../../../../assets/img/main/star-yellow.svg?react"

const StarCountAnalyticContainer = ({ className }) => {
    return (
        <div className={className}>
            <div className="star-visual-count">
                <div className="block-star">
                    <StarSVG className="star-svg" />
                    <StarSVG className="star-svg" />
                    <StarSVG className="star-svg" />
                    <StarSVG className="star-svg" />
                    <StarSVG className="star-svg" />
                </div>
                <div className="block-number">4.5 / 5</div>
            </div>
            <div className="description">Рейтинг формируется на основе актуальных отзывов</div>
        </div>
    )
}


export const StarCountAnalytic = styled(StarCountAnalyticContainer)`
    width: 388px;
    display: flex;
    flex-direction: column;
    gap: 20px;

    .star-visual-count {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding-bottom: 15px;
        border-bottom: 1px solid silver;
    }

    .block-star {
        display: flex;
        align-items: center;
        gap: 5px;
    }

    .star-svg {
        width: 40px;
        height: 40px;
    }

    .block-number {
        font-weight: 600;
        font-size: 24px;
    }

    .description {
        color: #8b8b8b;
    }
`