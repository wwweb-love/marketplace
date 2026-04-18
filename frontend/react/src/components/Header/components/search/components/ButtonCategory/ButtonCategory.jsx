import styled from "styled-components"
import ArrowSVG from "../../../../../../assets/img/header/arrow.svg?react"

const ButtonCategoryContainer = ({ className }) => {
    return (
        <div className={className}>
            Везде
            {<ArrowSVG className="btn-arrow-svg" />}
        </div>
    )
}


export const ButtonCategory = styled(ButtonCategoryContainer)`
    display: flex;
    justify-content: center;
    align-items: center;
    border: 0;
    border-radius: 10px;
    width: 76px;
    height: 36px;
    color: #8b8b8b;
    background-color: #f6f7fb;
    cursor: pointer;

    .btn-arrow-svg {
        
    }
`