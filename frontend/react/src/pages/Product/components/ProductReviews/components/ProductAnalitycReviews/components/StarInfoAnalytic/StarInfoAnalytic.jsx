import styled from "styled-components"
import { ScaleAnalytic } from "./components"

const StarInfoAnalyticContainer = ({ className }) => {
    return (
        <div className={className}>
            <div className="info-analytic-list">
                <ScaleAnalytic />
                <ScaleAnalytic />
                <ScaleAnalytic />
                <ScaleAnalytic />
                <ScaleAnalytic />
            </div>
            <div className="description">Отзывы могут оставлять только те, кто купил товар. Так мы формируем честный рейтинг</div>
        </div>
    )
}


export const StarInfoAnalytic = styled(StarInfoAnalyticContainer)`
    width: 388px;

    display: flex;
    flex-direction: column;
    gap: 20px;

    .info-analytic-list {
        display: flex;
        flex-direction: column;
        gap: 15px;
    }

    .info-analytic {
        width: 100%;
        display: flex;
        justify-content: space-between;

        align-items: center;
    }


    .description {
        color: #8b8b8b;
    }
`