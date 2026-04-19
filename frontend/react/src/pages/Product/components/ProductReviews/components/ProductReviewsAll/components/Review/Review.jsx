import styled from "styled-components"
import StartSVG from "../../../../../../../../assets/img/main/star-yellow.svg?react"
import QuestionIMG from "../../../../../../../../assets/img/main/question.png"

const ReviewContainer = ({ className }) => {
    return (
        <div className={className}>
            <div className="avatar-user">
                <img className="avatar-user-img" src={QuestionIMG} alt="Аватар" />
            </div>
            <div className="text-reviews">
                <div className="name-user-and-date">
                    <div className="name-user">Наталья С.</div>
                    <div className="date-reviews">
                        19 апреля 2026
                        <div className="count-star-reviews">
                            <StartSVG />
                            <StartSVG />
                            <StartSVG />
                            <StartSVG />
                            <StartSVG />
                        </div>
                    </div>
                </div>

                <div className="text-reviews-item">Lorem ipsum dolor sit amet consectetur, adipisicing elit. A incidunt rem quae dolorem.</div>
            </div>
        </div>
    )
}


export const Review = styled(ReviewContainer)`
    display: flex;


    .avatar-user {
        width: 55px;
        height: 55px;
        display: flex;
        justify-content: center;
        align-items: center;
        border-radius: 12px;
        background-color: #d9e6ff;
    }

    .avatar-user-img {
        width: 48px;
        height: 48px;
    }

    .text-reviews {
        margin-top: 20px;
        padding-left: 20px;
        width: 100%;
        display: flex;
        flex-direction: column;
        gap: 10px;
    }

    .name-user-and-date {
        display: flex;
        justify-content: space-between;
    }

    .name-user {
        font-size: 18px;
        font-weight: 600;
    }



    .date-reviews {
        display: flex;
        gap: 10px;
        align-items: center;
        color: #8b8b8b;
    }
`