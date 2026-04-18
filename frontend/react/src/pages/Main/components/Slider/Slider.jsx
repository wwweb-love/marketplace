import styled from "styled-components"
import ArrowRightSlider from "../../../../assets/img/main/arrow-right-slider.svg?react"
import ArrowLeftSlider from "../../../../assets/img/main/arrow-left-slider.svg?react"

const SliderContainer = ({ className }) => {

    return (
        <div className={className}>
            <img className="slider-img" src="https://cdn1.ozonusercontent.com/s3/sellerassets/ww1450_q80/d1711195-22a9-11f1-b657-ea0d42c22360.jpeg" alt="Реклама" />
            
            <p className="slider-marketing">Реклама</p>
            
            <div className="arrow-left arrow">
                <ArrowLeftSlider className="arrow-icon" />
            </div>

            <div className="arrow-right arrow">
                <ArrowRightSlider className="arrow-icon" />
            </div>


        </div>
    )
}

export const Slider = styled(SliderContainer)`
    margin: 5px 0px;
    width: 1416px;
    height: 300px;
    border-radius: 30px;
    position: relative;
    overflow: hidden;

    .slider-img {
        width: 1416px;
        height: 300px;
    }

    .slider-marketing {
        background-color: #ffffff;
        opacity: 0.5;
        padding: 2px 6px;
        font-size: 13px;
        border-radius: 10px;
        position: absolute;
        top: 10px;
        right: 30px;
    }

    .arrow {
        position: absolute;
        top: 50%;
        transform: translateY(-50%); /* Центрирование по вертикали */
        cursor: pointer;
        z-index: 10;

        width: 30px;
        height: 30px;
        background-color: #ffffff;
        display: flex;
        justify-content: center;
        align-items: center;
        opacity: 0.4;
        border-radius: 9px;
    }

    .arrow-left {
        left: 10px;
    }

    .arrow-right {
        right: 10px;
    }

    .arrow-icon {
        width: 20px;
        height: 20px;
    }
`