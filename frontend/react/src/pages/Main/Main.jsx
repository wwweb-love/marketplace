import styled from "styled-components"
import { Slider, Products } from "./components"

const MainContainer = ({ className }) => {

    return (
        <div className={className}>
            <Slider />
            <Products />
        </div>
    )
}

export const Main = styled(MainContainer)`
    width: 1416px;
    background-color: #f6f7fb;
`