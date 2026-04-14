import { useDispatch, useSelector } from "react-redux"
import styled from "styled-components"
import { selectorProducts } from "../../selectors"
import { useEffect } from "react"
import { actionCreateProducts } from "../../actions"
import { getProducts } from "../../api"

const MainContainer = ({ className }) => {

    const dispatch = useDispatch()

    useEffect(() => {
        getProducts().then(data => dispatch(actionCreateProducts(data)))
    }, [])

    const products = useSelector(selectorProducts)

    console.log(products)

    return (
        <div className={className}>
            <h1>Main</h1>

            {products.map(product => <li>{product.title}</li>)}
        </div>
    )
}

export const Main = styled(MainContainer)`

`