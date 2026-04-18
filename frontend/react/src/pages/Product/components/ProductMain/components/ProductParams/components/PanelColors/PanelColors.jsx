import styled from "styled-components"
import QuestionImg from "../../../../../../../../assets/img/main/question.png"
const PanelColorsContainer = ({ className }) => {
    return (
        <div className={className}>
            <div className="panel-colors-active">
                <p className="colors-params">Цвет:</p>
                <p className="colors-action">темно-синий</p>
            </div>

            <div className="list-colors">
                <div className="wrapper-img-item">
                    <img className="color-img" src={QuestionImg} alt="Изображение" />
                </div>

                <div className="wrapper-img-item">
                    <img className="color-img" src={QuestionImg} alt="Изображение" />
                </div>

                <div className="wrapper-img-item">
                    <img className="color-img" src={QuestionImg} alt="Изображение" />
                </div>

                <div className="wrapper-img-item">
                    <img className="color-img" src={QuestionImg} alt="Изображение" />
                </div>

                <div className="wrapper-img-item">
                    <img className="color-img" src={QuestionImg} alt="Изображение" />
                </div>

                <div className="wrapper-img-item">
                    <img className="color-img" src={QuestionImg} alt="Изображение" />
                </div>

                <div className="wrapper-img-item">
                    <img className="color-img" src={QuestionImg} alt="Изображение" />
                </div>

                <div className="wrapper-img-item">
                    <img className="color-img" src={QuestionImg} alt="Изображение" />
                </div>

                <div className="wrapper-img-item">
                    <img className="color-img" src={QuestionImg} alt="Изображение" />
                </div>

                <div className="wrapper-img-item">
                    <img className="color-img" src={QuestionImg} alt="Изображение" />
                </div>

                <div className="wrapper-img-item">
                    <img className="color-img" src={QuestionImg} alt="Изображение" />
                </div>

                <div className="wrapper-img-item">
                    <img className="color-img" src={QuestionImg} alt="Изображение" />
                </div>

                <div className="wrapper-img-item">
                    <img className="color-img" src={QuestionImg} alt="Изображение" />
                </div>

                <div className="wrapper-img-item">
                    <img className="color-img" src={QuestionImg} alt="Изображение" />
                </div>

                <div className="wrapper-img-item">
                    <img className="color-img" src={QuestionImg} alt="Изображение" />
                </div>

                <div className="wrapper-img-item">
                    <img className="color-img" src={QuestionImg} alt="Изображение" />
                </div>
            </div>
        </div>
    )
}


export const PanelColors = styled(PanelColorsContainer)`
    display: flex;
    flex-direction: column;
    gap: 10px;    

    .colors-params {
        color: #8b8b8b;
    }
        
    .panel-colors-active {
        display: flex;
        gap: 5px;
    }

    .list-colors {
        display: grid;
        grid-template-columns: repeat(6, 1fr);
        row-gap: 20px;

        justify-items: center;
    
        align-items: center;
    }

    .wrapper-img-item {
        width: 56px;
        height: 72px;
        background-color: white;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        border-radius: 12px;
        border: 1px solid #a5a5a5;
    }

    .wrapper-img-item:hover {
        border: 1px solid #005bff;
    }

    .color-img {
        width: 40px;
        height: 40px;
        cursor: pointer;
    }
`