import styled from "styled-components"
import PlusSVG from "../../../../../../../../assets/img/basket/plus.svg?react"
import MinusSVG from "../../../../../../../../assets/img/basket/minus.svg?react"
import BasketDeleteSVG from "../../../../../../../../assets/img/basket/basket-delete.svg?react"

const PriceCountProductContainer = ({ className }) => {
    return (
        <div className={className}>
            <div className="price">
                <div className="price-now">884 Р</div>
                {/* <div className="price-old">907 Р</div> */}
            </div>
            <div className="count">
                <div className="action-btn">
                    <MinusSVG className="minus-svg svg" />
                    <div className="count-value">1</div>
                    <PlusSVG className="plus-svg svg" />
                </div>
                <div className="note-count">Количество<br />ограничено</div>
            </div>

            <div className="basket-delete block-svg">
                <BasketDeleteSVG className="basket-delete-svg svg" />
            </div>

        </div>
    )
}


export const PriceCountProduct = styled(PriceCountProductContainer)`
    width: 343px;
    display: flex;
    justify-content: space-between;
    align-items: center;

    .price {
        display: flex;
        flex-direction: column;
    }

    .price-now {
        color: #f0117e;
        font-weight: 600;
        font-size: 18px;
    }

    .price-old {
        color: #8b8b8b;
        font-size: 14px;
    }

    .count {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 10px;
    }

    .action-btn {
        width: 120px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 10px;
        background-color: #f6f7fb;
        padding: 5px;
        border-radius: 10px;
    }

    .svg {
        cursor: pointer;
        width: 20px;
        height: 20px;
    }

    .note-count {
        color: red;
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
`