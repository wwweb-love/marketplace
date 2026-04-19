import styled from "styled-components"
import QuestionIMG from "../../../../../../../../assets/img/main/question.png"
import BasketDeleteSVG from "../../../../../../../../assets/img/basket/basket-delete.svg?react"
import LikeSVG from "../../../../../../../../assets/img/main/like-black.svg?react"
import { SaleCard } from "../../../../../../../Main/components/Products/components/ProductCard/components/ProductCardImage/components/SaleCard/SaleCard"

const AvatarTitleProductContainer = ({ className }) => {
    return (
        <div className={className}>
            <div className="image">
                <img className="image-svg" src={QuestionIMG} alt="Аватар товара" />
            </div>
            <div className="info">
                <div className="title-product">Ковер Розы 3D 60x90 см</div>
                <SaleCard className="sale" />
                <div className="block-btn">
                    <div className="like block-svg">
                        <LikeSVG className="like-svg svg" />
                    </div>

                    <div className="basket-delete block-svg">
                        <BasketDeleteSVG className="basket-delete-svg svg" />
                    </div>
                    
                    <div className="pay">Купить</div>
                </div>
            </div>
        </div>
    )
}


export const AvatarTitleProduct = styled(AvatarTitleProductContainer)`
    display: flex;
    justify-content: space-between;
    align-items: center;


    .image {
        width: 120px;
        heght: 120px;
        display: flex;
        justify-content: center;
        align-items: center;
    }

    .image-svg {
        height: 120px;
    }

    .info {
        display: flex;
        flex-direction: column;
        gap: 10px;
    }   

    .title-product {
        font-size: 18px;
        font-weight: 400;
    }

    .sale {
        margin: 0;
    }

    .block-btn {
        display: flex;
        align-items: center;
        gap: 10px;
    }

    .block-svg {
        width: 30px;
        height: 30px;
        display: flex;
        justify-content: center;
        align-items: center;
        background-color: #d9e6ff;
        border-radius: 10px;
        cursor: pointer;
    }

    .svg {
        width: 17px;
        height: 17px;
    }

    .pay {
        cursor: pointer;
        height: 30px;
        display: flex;
        justify-content: center;
        align-items: center;
        font-size: 13px;
        font-weight: 600;
        padding: 5px 10px;
        background-color: #d9e6ff;
        border-radius: 10px;
    }
`