import styled from "styled-components"


const ButtonContainer = ({ className, children, icon=null }) => {
    return (
        <button className={className}>
            {icon}
            {children}
        </button>
    )
}


export const Button = styled(ButtonContainer)`
    padding: 13px 20px;
    border: 0;
    border-radius: 15px;
    font-size: 18px;
    font-weight: 600;
    background-color: #005bff;
    color: #fafafa;
    cursor: pointer;

    display: inline-flex;
    align-items: center;
    gap: 8px;

    svg {
        width: 20px;
        height: 20px;
    }

    &:hover {
        opacity: 0.8
    }

`