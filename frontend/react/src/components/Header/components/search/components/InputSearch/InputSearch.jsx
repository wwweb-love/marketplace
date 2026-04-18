import styled from "styled-components"

const InputSearchContainer = ({ className }) => {
    return (
        <input className={className} type="text" placeholder="Искать на Logo" />
    )
}

export const InputSearch = styled(InputSearchContainer)`
    padding: 4px 10px;
    font-size: 16px;
    width: 587px;
    height: 36px;
    border: 0;
    outline: none;

    .search-inp:focus {
    }
`