import styled from "styled-components"
import { ListOrders } from "./components"

const OrdersContainer = ({ className }) => {
    return (
        <div className={className}>
            <div className="favourites-wrapper">
                <div className="title-favourites">Заказы</div>
                <div className="content-favourites">
                    <ListOrders />
                </div>
            </div>
        </div>
    )
}


export const Orders = styled(OrdersContainer)`

    width: 100%;
    display: flex;
    justify-content: center;
    padding: 40px 0px;
    background-color: #f6f7fb;
   

    .favourites-wrapper {
        width: 1440px;
        display: flex;
        flex-direction: column;
        gap: 30px;
    }

    .title-favourites {
        font-size: 32px;
        font-weight: 600;
    }

    .content-favourites {
        width: 100%;
        display: flex;
        justify-content: center;
    }

`