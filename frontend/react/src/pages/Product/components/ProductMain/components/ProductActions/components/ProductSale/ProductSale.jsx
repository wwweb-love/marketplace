import styled from "styled-components"
import AnalisysSVG from "../../../../../../../../assets/img/product/analisys.svg?react"

const ProductSaleContainer = ({ className }) => {
    return (
        <div className={className}>
            <div className="left-block">
                <AnalisysSVG className="product-sale-svg" />

                <div className="text-block">
                    <p className="product-sale-title">Распродажа</p>
                    <p className="product-sale-count"><span className="product-sale-count-span">118</span> единиц осталось</p>
                </div>
            </div>

            <div className="right-block">5 дней до конца</div>
        </div>
    )
}


export const ProductSale = styled(ProductSaleContainer)`
    display: flex;
    justify-content: space-between;
    align-items: center;

    width: 388px;
    height: 56px;
    border-radius: 15px;
    padding: 0px 10px;

    
    .left-block {
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 5px;
    }
        
    .product-sale-svg {
        width: 40px;
        height: 40px;
    }

    .text-block {
        display: flex;
        flex-direction: column;
    }

    .product-sale-title {
        font-size: 16px;
        font-weight: 600;
    }

    .product-sale-count {
        font-size: 12px;
        color: #8b8b8b;
    }

    .product-sale-count-span {
        color: #f0117e;
        font-weight: 600;
    }

    .right-block {
        background-color: #f1f1f1;
        font-size: 12px;
        font-weight: 600;
        padding: 1px 7px;
        border-radius: 9px;
    }

`