import styled from "styled-components"
import { ProductCard } from "../../../Main/components/Products/components/ProductCard/ProductCard"

const ProductsFromTheCategoryContainer = ({ className }) => {
    return (
        <div className={className}>
            <div className="title">Товары той же категории</div>
            <div className="list-products">
                <ProductCard />
                <ProductCard />
                <ProductCard />
                <ProductCard />
                <ProductCard />
            </div>
        </div>
    )
}


export const ProductsFromTheCategory = styled(ProductsFromTheCategoryContainer)`
    display: flex;
    flex-direction: column;
    gap: 10px;
    .title {
        font-size: 32px;
        font-weight: 600;
    }

    .list-products {
        padding: 5px 0px;
        display: grid;
        grid-template-columns: repeat(5, 1fr);
        justify-items: center;
        align-items: center;
    }
`