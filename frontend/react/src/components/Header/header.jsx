import styled from "styled-components"
import { Button } from "../Button/Button"
import { Logo, Search, Panel } from "./components"

const HeaderContainer = ({ className }) => {
    return (

        <div className={className}>
            <Logo />
            <Search />
            <Panel />
        </div>
    )
}


export const Header = styled(HeaderContainer)`
    width: 1416px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px 40px;
    border-radius: 0 0 30px 30px;
    .header-btn {
        font-size: 22px;
        font-weight: 900
    }

`