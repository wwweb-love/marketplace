import styled from "styled-components"
import { ProductCard } from "../../../../../Main/components/Products/components/ProductCard/ProductCard"
import LocationSVG from "../../../../../../assets/img/product/location.svg?react"
import UserSVG from "../../../../../../assets/img/orders/user.svg?react"
import DateSVG from "../../../../../../assets/img/orders/date.svg?react"
import StateSVG from "../../../../../../assets/img/orders/state.svg?react"
import MoneySVG from "../../../../../../assets/img/orders/money.svg?react"
import IdSVG from "../../../../../../assets/img/product/identification.svg?react"
import { Button } from "../../../../../../components"

const OrderContainer = ({ className }) => {
    return (
        <div className={className}>
            <ProductCard className="card-product" />
            <div className="info">
                <div className="info-list">
                    <div className="info-item">
                        <div className="info-item-params">
                            <IdSVG />
                            Идентификатор заказа
                        </div>
                        <div className="info-item-value">
                            123432323657682432
                        </div>
                    </div>

                    <div className="info-item">
                        <div className="info-item-params">
                            <LocationSVG />
                            Город
                        </div>
                        <div className="info-item-value">
                            Санкт-Петербург. Малоохтинский проспект 38 кв 49
                        </div>
                    </div>

                    <div className="info-item">
                        <div className="info-item-params">
                            <StateSVG />
                            Статус
                        </div>
                        <div className="info-item-value">
                            В пути
                        </div>
                    </div>

                    <div className="info-item">
                        <div className="info-item-params">
                            <UserSVG />
                            Получатель
                        </div>
                        <div className="info-item-value">
                            Роман Витальевич +7 927 555 63 57
                        </div>
                    </div>

                    <div className="info-item">
                        <div className="info-item-params">
                            <DateSVG />
                            Ожидаемая дата доставки
                        </div>
                        <div className="info-item-value">
                            21 апреля
                        </div>
                    </div>

                    <div className="info-item">
                        <div className="info-item-params">
                            <MoneySVG />
                            Статус оплаты
                        </div>
                        <div className="info-item-value">
                            Оплачен
                        </div>
                    </div>
                </div>

                <Button className="btn-cancel-order">Отменить заказ</Button>
            </div>
        </div>
    )
}


export const Order = styled(OrderContainer)`

    width: 100%;
    display: flex;
    justify-content: space-between;
    gap: 35px;

    .card-product {
        height: 458px;
    }

    .info {
        width: 700px;
        display: flex;
        flex-direction: column;
        // justify-content: space-between;
        gap: 40px;
    }

    .info-list {
        display: flex;
        flex-direction: column;
        gap: 15px;
    }

    .info-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
    }

    .info-item-params {
        display: flex;
        align-items: center;
        gap: 5px;
        color: #8b8b8b;
    }

    .btn-cancel-order {
        display: flex;
        align-self: flex-end;
    }

`