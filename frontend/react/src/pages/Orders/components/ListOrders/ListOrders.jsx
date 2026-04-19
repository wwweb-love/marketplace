import styled from "styled-components"
import { Order } from "./components"

const ListOrdersContainer = ({ className }) => {
    return (
        <div className={className}>
            <Order />
            <Order />
            <Order />
        </div>
    )
}


export const ListOrders = styled(ListOrdersContainer)`
    width: 1000px;
    display: grid;
    grid-template-columns: repeat(1, 1fr);
    gap: 50px;
    justify-items: center;
    align-items: center;
    
`