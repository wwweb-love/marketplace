import styled from "styled-components"

const FooterContainer = ({ className }) => {
    return (
        <div className={className}>footer</div>
    )
}


export const Footer = styled(FooterContainer)`
    background-color: #f6f7fb;

    width: 100%;
    padding: 10px 40px;

    display: flex;
    justify-content: center;
    align-items: center;

`