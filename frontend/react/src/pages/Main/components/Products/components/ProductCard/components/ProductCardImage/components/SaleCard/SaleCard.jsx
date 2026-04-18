import styled from "styled-components"
import SaleSVG from "../../../../../../../../../../assets/img/main/sale.svg?react"

const SaleCardContainer = ({ className }) => {
    return (
        <p className={className}>
            <SaleSVG className="sale-svg" />
            Распродажа
        </p>
    )
}


export const SaleCard = styled(SaleCardContainer)`
    display: inline-block;
    background-color: #f0117e;
    color: white;

    align-self: flex-start;  /* Не растягивается */
    width: fit-content;      /* Ширина по контенту */

    padding: 2px 10px;
    font-size: 14px;
    font-weight: 600;

    border-radius: 10px;

    margin-left: 10px;

    .sale-svg {
        margin-right: 5px;
        width: 12px;
        height: 12px;
    }
`