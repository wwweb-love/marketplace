import styled from "styled-components"

const FooterContainer = ({ className }) => {
    return (
        <div className={className}>
            <h1>Футер</h1>
        </div>
    )
}


export const Footer = styled(FooterContainer)`
    width: 100%;
    padding: 10px 40px;

`