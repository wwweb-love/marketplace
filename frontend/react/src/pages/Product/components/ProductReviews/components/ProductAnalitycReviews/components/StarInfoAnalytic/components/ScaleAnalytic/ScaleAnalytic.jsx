import styled from "styled-components"

const ScaleAnalyticContainer = ({ className }) => {
    return (
        <div className={className}>
            <div className="title-param">5 звезд</div>
            <div className="scale-reviews"></div>
            <div className="count-reviews">445</div>
        </div>
    )
}


export const ScaleAnalytic = styled(ScaleAnalyticContainer)`
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    
    .title-param {
        color: #8b8b8b;
    }    

    .scale-reviews {
        width: 225px;
        height: 6px;
        background-color: #8b8b8b;
    }

    .count-reviews {

    }
`