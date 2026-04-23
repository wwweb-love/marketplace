import styled from "styled-components"
import { Button } from "../Button/Button"
import CloseSVG from "../../assets/img/all/close.svg?react"

const AuthenticationContainer = ({ className }) => {
    return (
        <div className={className}>
            <div className="block-form">
                <div className="btn-close">
                    <CloseSVG className="close-svg" />
                </div>
                <h1>Авторизация</h1>
                <form className="form" action="POST">
                    <div className="block-login label-form">
                        <label>Логин</label>
                        <input className="label-input" type="email" placeholder="email" />
                    </div>
                    <div className="block-password label-form">
                        <label>Пароль</label>
                        <input className="label-input" type="password" placeholder="password" />
                    </div>
                    <Button className="submit-sign">Войти</Button>
                </form>
                
                <p className="registration-link">Регистрация</p>
            </div>
        </div>
    )
}

export const Authentication = styled(AuthenticationContainer)`
    width: 100%;
    height: 100vh;
    background-color: rgba(0, 0, 0, 0.5); /* Затемнённый фон */
    position: fixed;
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 200;

    .block-form {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 20px;
        border-radius: 20px;
        padding: 20px;
        background-color: #ffffff;
    }

    .btn-close {
        display: flex;
        justify-content: end;
    }

    .close-svg {
        cursor: pointer;
    }

    .form {
        display: flex;
        flex-direction: column;
        gap: 15px;
    }

    .label-form {
        display: flex;
        flex-direction: column;
        gap: 5px;
    }

    .label-input {
        width: 100%;
        height: 30px;
        font-size: 16px;
        font-weight: 600;
        padding: 5px 10px;
        border: 1px solid #000000;
        outline: none;
    }

    .label-input:focus {
        border: 2px solid #005bff;
    }

    .label-input:active {
        border: 2px solid #005bff;
    }

    .submit-sign {
        display: flex;
        justify-content: center;
        // align-self: start; // Inline
    }

    .registration-link {
        display: flex;
        justify-content: center;
        cursor: pointer;
        color: #005bff;
    }


`