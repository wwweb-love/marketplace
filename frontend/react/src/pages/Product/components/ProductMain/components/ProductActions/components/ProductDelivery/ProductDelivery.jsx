import styled from "styled-components"
import LocationSVG from "../../../../../../../../assets/img/product/location.svg?react"

const ProductDeliveryContainer = ({ className }) => {
    return (
        <div className={className}>
            <div className="product-delivery-title">Доставка</div>

            <div className="delivery-address">
                <div className="address">
                    <LocationSVG />
                    Санкт-Петербург
                </div>

                <div className="services-delivery">

                    <div className="services-delivery-courier services">
                        <div className="services-delivery-title">Курьерской службой партнера<br /><span>с 11 мая</span></div>
                        <div className="services-delivery-price">+149Р</div>
                    </div>
                    <div className="services-delivery-pick-up-point services">
                        <div className="services-delivery-title">Пункт выдачи партнера<br/><span>с 3 мая</span></div>
                        <div className="services-delivery-price">Без доплат</div>
                    </div>

                </div>

            </div>
        </div>
    )
}


export const ProductDelivery = styled(ProductDeliveryContainer)`
    padding: 0px 10px;
    display: flex;
    flex-direction: column;
    gap: 15px;
    color: #424242;

    .product-delivery-title {
        color: black;
        font-weight: 600;
        font-size: 18px;
    }

    .delivery-address {
        display: flex;
        flex-direction: column;
        gap: 15px;

    }

    .address {
        display: flex;
        align-items: center;
        gap: 5px;
    }

    .services-delivery {
        display: flex;
        flex-direction: column;
        gap: 15px;
    }


    .services {
        display: flex;
        justify-content: space-between;
        align-items: center;
    }

    .services-delivery-title span {
        color: #a3a3a3
    }

    .services-delivery-price {
        color: black;
        font-weight: 600;
        font-size: 14px;
        padding: 3px 10px;
        background-color: #f0eded;
        border-radius: 15px;
    }

`