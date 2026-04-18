import styled from "styled-components"
import LikeSVG from "../../../../../../../../../../assets/img/main/like-black.svg?react"
const LikeCardContainer = ({ className }) => {
    return (
        <div className={className}>
            <LikeSVG className="like-svg" />
        </div>
    )
}


export const LikeCard = styled(LikeCardContainer)`
    width: 100%;
    display: flex;
    justify-content: end;
    padding: 10px 10px;

    .like-svg {
        cursor: pointer;
    }
`