import styled from "styled-components"

const BasketPayContainer = ({ className }) => {
    return (
        <div className={className}>
            <div className="block-pay">
                <div className="btn-pay">Перейти к оформлению</div>
                <div className="pay-decription">Доступные способы и время доставки можно выбрать при оформлении заказа</div>
            </div>
            <div className="basket-mini-block">
                <div className="title-basket-mini-block">
                    <div className="title-block">Ваша корзина</div>
                    <div className="description-block">1 товар 300 гр</div>
                </div>

                <div className="basket-params">
                    <div className="title-block-params">Товары (1)</div>
                    <div className="description-block-params">6170 Р</div>
                </div>

            </div>
        </div>
    )
}


export const BasketPay = styled(BasketPayContainer)`
    width: 455px;

    display: flex;
    flex-direction: column;
    gap: 30px;

    background-color: white;
    border-radius: 15px;
    
    display: inline-block;
    align-self: flex-start; /* Не растягивается */
    
    .block-pay {
        padding: 25px;
        border-bottom: 1px solid silver;
        display: flex;
        flex-direction: column;
        gap: 10px;
    }

    .btn-pay {
        width: 100%;
        background-color: #11c44c;
        color: white;
        display: flex;
        justify-content: center;
        align-items: center;
        font-size: 18px;
        font-weight: 600;
        padding: 15px;
        border-radius: 10px;
        cursor: pointer;
    }

    .btn-pay:hover {
        opacity: 0.9;
    }

    .pay-decription {
        text-align: justify;
        font-size: 14px;
        color: #8b8b8b;
    }

    .basket-mini-block {
        padding: 25px;
        display: flex;
        flex-direction: column;
        gap: 20px;
    }

    .title-basket-mini-block {
        display: flex;
        justify-content: space-between;
    }

    .title-block {
        font-size: 20px;
        color: black;
        font-weight: 600;
    }

    .description-block {
        color: #8b8b8b;
    }

    .basket-params {
        display: flex;
        justify-content: space-between;
    }

    .title-block-params {
        font-size: 14px;
    }

    .description-block-params {
        font-size: 14px;
        font-weight: 600;
    }

`