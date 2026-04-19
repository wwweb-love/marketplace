import styled from "styled-components"
import { ProductCard } from "../../../Main/components/Products/components/ProductCard/ProductCard"

const ListFavouritesContainer = ({ className }) => {
    return (
        <div className={className}>
            <div className="filter-section">
                <select className="filter-favourites" name="filter-favourites" id="">
                    <option value="Сначала новые">Сначала новые</option>
                    <option value="Сначала новые">Сначала старые</option>
                    <option value="Сначала новые">Сначала дешевые</option>
                    <option value="Сначала новые">Сначала дорогие</option>
                </select>
            </div>
            <div className="list-section">
                <ProductCard />
                <ProductCard />
                <ProductCard />
                <ProductCard />
                <ProductCard />
                <ProductCard />
            </div>
        </div>
    )
}


export const ListFavourites = styled(ListFavouritesContainer)`
    width: 1136px;

    display: flex;
    flex-direction: column;
    gap: 20px;

    .filter-favourites {
        width: 180px;
        height: 40px;
        font-size: 16px;
        padding: 5px 10px;
        display: flex;
        justify-content: center;
        
    }

    .list-section {
        display: grid;
        grid-template-columns: repeat(4, 1fr);

        justify-items: center;
        align-items: center;
    }
`