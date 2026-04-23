import styled from "styled-components"
import LoginSVG from "../../../../assets/img/header/login.svg?react"
import DeliverySVG from "../../../../assets/img/header/delivery.svg?react"
import LikeSVG from "../../../../assets/img/header/like.svg?react"
import BasketSVG from "../../../../assets/img/header/basket.svg?react"

import { ButtonPanel } from "./components"

const PanelContainer = ({ className }) => {
    return (

        <div className={className}>
                <ButtonPanel icon={<LoginSVG />}>Войти</ButtonPanel>
                <ButtonPanel color="#8b8b8b" icon={<DeliverySVG />}>Заказы</ButtonPanel>
                {/* <ButtonPanel color="#8b8b8b" icon={<LikeSVG />}>Избранное</ButtonPanel> */}
                <ButtonPanel color="#8b8b8b" icon={<BasketSVG />}>Корзина</ButtonPanel>
        </div>
    )
}


export const Panel = styled(PanelContainer)`
    display: flex;
    gap: 20px;
`