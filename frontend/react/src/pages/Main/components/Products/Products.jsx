import styled from "styled-components"
import { ProductCard } from "./components"

const ProductsContainer = ({ className }) => {

    return (
        <div className={className}>
            <ProductCard />
            <ProductCard />
            <ProductCard />
            <ProductCard />
            <ProductCard />
            <ProductCard />
            <ProductCard />
            <ProductCard />
            <ProductCard />
            <ProductCard />
            <ProductCard />
            <ProductCard />
            <ProductCard />
            <ProductCard />
            <ProductCard />
        </div>
    )
}

export const Products = styled(ProductsContainer)`
    padding: 5px 0px;
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    row-gap: 20px;
    justify-items: center;
    align-items: center;
`