import styled from "styled-components"
import SearchSVG from "../../../../../../assets/img/header/search.svg?react"

const ButtonSearchContainer = ({ className }) => {
    return (
        <div className={className}>
            <SearchSVG className="search-icon" />
        </div>
    )
}

export const ButtonSearch = styled(ButtonSearchContainer)`
    cursor: pointer;
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: #005bff;
    width: 72px;
    height: 44px;

    .search-icon {
        width: 25px;
        height: 25px;
    }
`