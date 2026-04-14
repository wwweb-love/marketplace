import styled from "styled-components"


const ButtonContainer = ({ className, children }) => {
    return (

        <button className={className}>{children}</button>
    )
}


export const Button = styled(ButtonContainer)`
    padding: 5px 10px;
    font-size: 18px;
    background-color: tomato;
    color: #fafafa;
    border-radius: 10px;
    cursor: pointer;

`