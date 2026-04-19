import styled from "styled-components"
import QuestionImg from "../../../../../../assets/img/main/question.png"
import ArrowTop from "../../../../../../assets/img/product/arrow-top.svg?react"
import ArrowBottom from "../../../../../../assets/img/product/arrow-bottom.svg?react"

const ProductImagesContainer = ({ className }) => {
    return (
        <div className={className}>
            <div className="slider-mini-img">

                <ArrowTop className="arrow-slider" />

                <div className="content-img">
                    <img className="mini-img" src={QuestionImg} alt="Изображение" />
                    <img className="mini-img" src={QuestionImg} alt="Изображение" />
                    <img className="mini-img" src={QuestionImg} alt="Изображение" />
                    <img className="mini-img" src={QuestionImg} alt="Изображение" />
                    <img className="mini-img" src={QuestionImg} alt="Изображение" />
                    <img className="mini-img" src={QuestionImg} alt="Изображение" />
                    <img className="mini-img" src={QuestionImg} alt="Изображение" />
                    <img className="mini-img" src={QuestionImg} alt="Изображение" />
                    <img className="mini-img" src={QuestionImg} alt="Изображение" />
                    <img className="mini-img" src={QuestionImg} alt="Изображение" />
                    <img className="mini-img" src={QuestionImg} alt="Изображение" />
                </div>

                <ArrowBottom className="arrow-slider" />

            </div>
            <div className="active-main-photo">
                <img className="active-main-photo-img" src={QuestionImg} alt="Изображение" />
            </div>
        </div>
    )
}


export const ProductImages = styled(ProductImagesContainer)`
    display: flex;
    gap: 15px;

    .arrow-slider {
        width: 48px;
        cursor: pointer;
    }

    .content-img {
        display: flex;
        flex-direction: column;
        gap: 5px;

        align-self: flex-start;  /* Не растягивается */
        width: fit-content;      /* Ширина по контенту */
    }

    .mini-img {
        width: 48px;
        border: 1px solid  black;
        cursor: pointer;
    }

    .mini-img:hover {
        border: 1px solid #005bff;
    }

    .active-main-photo {
        width: 500px;
        height: 500px;
        overflow: hidden;
        
        border: 1px solid black;

        align-self: flex-start;  /* Не растягивается */
        width: fit-content;      /* Ширина по контенту */
    }


    .active-main-photo-img {
    }
`