import styled from "styled-components"
import { Button } from "../Button/Button"

const HeaderContainer = ({ className }) => {
    return (

        <div className={className}>
            <h1>Шапка</h1>

            <div className="header-btn">
                <Button>Войти</Button> / <Button>Регистрация</Button>
            </div>
        </div>
    )
}


export const Header = styled(HeaderContainer)`
    width: 100%;
    height: 60px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px 40px;

    .header-btn {
        font-size: 22px;
        font-weight: 900
    }

`