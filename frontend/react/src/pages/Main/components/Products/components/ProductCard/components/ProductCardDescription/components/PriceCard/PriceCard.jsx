import styled from "styled-components"

const PriceCardContainer = ({ className }) => {
    return (
        <div className={className}>
            <p className="price-main">132 ₽</p>
            {/* <p className="price-old">336 ₽</p> */}
            {/* <p className="price-discount">-60%</p> */}
        </div>
    )
}


export const PriceCard = styled(PriceCardContainer)`
    display: flex;
    gap: 6px;
    justify-content: start;
    align-items: end;

    .price-main {
        color: #f0117e;
        font-weight: 900;
        font-size: 22px;

        word-spacing: -4px;
    }

    .price-old {
        font-size: 15px;
        font-weight: 600;
        color: #8b8b8b;
        text-decoration: line-through;
    }

    .price-discount {
        color: #f0117e;
        font-size: 15px;
        font-weight: 600;
    }
`