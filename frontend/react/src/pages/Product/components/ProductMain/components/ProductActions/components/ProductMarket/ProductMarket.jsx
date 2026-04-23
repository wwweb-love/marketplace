import styled from "styled-components"
import OrdersSVG from "../../../../../../../../assets/img/header/delivery.svg?react"
import InfoSVG from "../../../../../../../../assets/img/product/info.svg?react"
import QuestionIMG from "../../../../../../../../assets/img/main/question.png"
import StarSVG from "../../../../../../../../assets/img/main/star-yellow.svg?react"

const ProductMarketContainer = ({ className }) => {
    return (
        <div className={className}>
            <div className="product-market-title">Магазин</div>

            <div className="product-market-block">
                <div className="product-market">
                    <div className="logo-market">
                        <img className="logo-market-img" src={QuestionIMG} alt="Логотип маркета" />
                    </div>
                    <div className="title-market">Xingxiang Торговая компания</div>
                    {/* <div className="reviews-market">
                        <StarSVG />
                        4.7
                    </div> */}
                </div>

                {/* <div className="orders">
                    <div className="orders-title">
                        <OrdersSVG />Заказы
                    </div>
                    <div className="orders-value">14.3 K</div>
                </div> */}

                {/* <div className="info">
                    <InfoSVG />
                    О магазине
                </div> */}

            </div>
        </div>
    )
}


export const ProductMarket = styled(ProductMarketContainer)`

    display: flex;
    flex-direction: column;
    gap: 10px;

    .product-market-title {
        font-size: 18px;
        font-weight: 600;
        padding: 0px 10px;
    }

    .product-market-block {
        padding: 10px;
        // border: 1px solid #bbbbbb; 
        border-radius: 15px;
        display: flex;
        flex-direction: column;
        gap: 10px;
    }

    .product-market {
        width: 100%;
        height: 50px;
        display: flex;
        gap: 15px;
        // justify-content: space-between;
        align-items: center;
    }

    .logo-market {
        width: 50px;
        height: 50px;
        display: flex;
        justify-content: center;
        align-items: center;
        background-color: #d9e6ff;
        border-radius: 15px;
    }

    .logo-market-img {
        width: 44px;
        height: 44px;
    }

    .title-market {
        font-weight: 600;
    }

    .reviews-market {

        width: 50px;
        height: 50px;
        border-radius: 15px;
        background-color: #d9e6ff;
        display: flex;
        flex-direction: column;

        justify-content: center;
        align-items: center;
    }

    .orders {
        padding: 0px 15px;
        width: 100%;
        height: 50px;
        display: flex;
        justify-content: space-between;
        align-items: center;

        border-bottom: 1px solid #bbbbbb;
    }

    .orders-title {
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 5px;
    }

    .orders-value {
        background-color: #d9e6ff;
        padding: 3px 7px;
        font-size: 12px;
        border-radius: 12px;
    }

    .info {
        padding: 0px 15px;
        width: 100%;
        height: 50px;
        display: flex;
        justify-content: start;
        align-items: center;
        gap: 5px;

        cursor: pointer;
    }

    .info:hover{
        color: #005bff;
    }

`