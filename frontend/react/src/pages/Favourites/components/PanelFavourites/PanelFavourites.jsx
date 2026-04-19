import styled from "styled-components"

const PanelFavouritesContainer = ({ className }) => {
    return (
        <div className={className}>
            <div className="title-block">Категория</div>
            <div className="list-category">
                <div className="category-item">Дом и сад</div>
                <div className="category-item">Электроника</div>
                <div className="category-item">Спорт и отдых</div>
            </div>
        </div>
    )
}


export const PanelFavourites = styled(PanelFavouritesContainer)`
    width: 256px;
    background-color: white;
    padding: 20px;
    border-radius: 20px;
    display: flex;
    flex-direction: column;

    align-self: flex-start; /* Не растягивается */

    gap: 10px;

    .title-block {
        font-size: 18px;
        font-weight: 600;

    }

    .list-category {
        padding-left: 10px;
        display: flex;
        flex-direction: column;
        gap: 10px;

    }

    .category-item {
        font-size: 15px;
        cursor: pointer;
    }

    .category-item:hover {
        color: #005bff
    }

`