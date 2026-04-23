import styled from "styled-components"
import { Button } from "../../../../../../../../components" 
import LikeBlueSVG from "../../../../../../../../assets/img/product/like-blue.svg?react"

const ProductPayContainer = ({ className }) => {
    return (
        <div className={className}>
            <div className="product-pay-price">
                <div>
                    <span className="price">308 ₽</span> до 22 апреля
                </div>

                {/* <div>
                    <span className="price-old">340 ₽</span> после
                </div> */}
            </div>

            <div className="product-pay-btn">
                <Button className="btn-basket"><span>В корзину</span><br />Доставим с 3 мая</Button>
                {/* <div className="btn-like">
                    <LikeBlueSVG />
                </div> */}
            </div>

            <div className="btn-pay-now">Купить сейчас</div>
        </div>
    )
}


export const ProductPay = styled(ProductPayContainer)`
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 20px;
    box-shadow: 0px 0px 30px #c0c0c0;
    padding: 30px 10px; 
    border-radius: 15px;

    
    
    .product-pay-price {
        display: flex;
        flex-direction: column;
        gap: 10px;
        width: 100%;
        color: #8b8b8b;
        font-size: 14px;
    }

    .price {
        padding: 5px 10px;

        color: white;
        font-weight: 900;
        font-size: 28px;
        border-radius: 15px;

        background-color: #11c44c;
        margin-right: 8px;

    }

    .price-old {
       font-size: 22px;
       color: #8b8b8b; 
       font-weight: 900;
        padding: 5px 10px;

    }

    .product-pay-btn {
        display: flex;
        justify-content: space-between;
    }

    .btn-basket {
        display: flex;
        flex-direction: column;
        align-items: center;
        width: 100%;
        gap: 0;
        font-size: 12px;
        line-height: 12px;
        padding: 10px 0px;
        color: #e4e4e4;
        
        & span {
            color: white;
            font-weight: 600;
            padding: 0;
            font-size: 18px;
        }
    }

    .btn-like {
        width: 13%;
        height: 100%;

        display: flex;
        justify-content: center;
        align-items: center;
        background-color: #d9e6ff;
        border-radius: 12px;
        cursor: pointer;
    }

    .btn-pay-now {
        padding: 15px;

        width: 100%;
        height: 100%;

        display: flex;
        justify-content: center;
        align-items: center;
        background-color: #d9e6ff;
        color: #005bff;
        font-weight: 600;
        border-radius: 12px;
        cursor: pointer;

    }
`