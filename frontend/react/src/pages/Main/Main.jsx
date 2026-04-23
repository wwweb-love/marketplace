import styled from "styled-components"
import { Slider, Products, PanelSorted } from "./components"

const MainContainer = ({ className }) => {

    return (
        <div className={className}>
            <div className="wrapper-main">
                <PanelSorted />
                {/* <Slider /> */}
                <Products />
            </div>
        </div>
    )
}

export const Main = styled(MainContainer)`
    width: 100%;
    background-color: #f6f7fb;
    display: flex;
    justify-content: center;
    padding: 40px 0px;

    .wrapper-main {
        width: 1416px;
    }
`