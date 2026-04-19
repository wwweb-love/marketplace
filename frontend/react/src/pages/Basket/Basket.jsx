import styled from "styled-components"
import { BasketProducts, BasketPay } from "./components"

const BasketContainer = ({ className }) => {
    return (
        <div className={className}>
            <div className="wrapper-basket">
                <div className="title">Корзина</div>

                <div className="basket-product-and-pay">
                    <BasketProducts />
                    <BasketPay />
                </div>
            </div>
        </div>
    )
}

export const Basket = styled(BasketContainer)`

    width: 100%;
    background-color: #f6f7fb;
    display: flex;
    justify-content: center;
    padding: 40px 0px;

    .wrapper-basket {
        width: 1440px;
        display: flex;
        flex-direction: column;
        gap: 40px;
    }

    .title {
        font-size: 32px;
        font-weight: 600;
    }

    .basket-product-and-pay {
        display: flex;
        justify-content: space-between;
    }
`