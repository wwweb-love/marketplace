import styled from "styled-components"
import { ButtonCategory, InputSearch, ButtonSearch } from "./components"

const SearchContainer = ({ className }) => {
    return (
        <div className={className}>
            {/* <ButtonCategory /> */}
            <InputSearch />
            <ButtonSearch />
        </div>
    )
}


export const Search = styled(SearchContainer)`
    border: 2px solid #005bff;
    border-radius: 15px;
    width: 668px;
    height: 44px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 5px 0px 5px 5px;
    overflow: hidden;
`