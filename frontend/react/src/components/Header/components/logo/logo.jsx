import styled from "styled-components"
import { Button } from "../../../Button/Button"
import  CatalogIcon from "../../../../assets/img/header/catalog-white.svg?react"
import LogoPng from "../../../../assets/img/header/logo-logo.svg?react"

const LogoContainer = ({ className }) => {
    return (
        <div className={className}>
            <LogoPng className="logo-image" />
            {/* <Button icon={<CatalogIcon />}>Каталог</Button> */}
        </div>
    )
}


export const Logo = styled(LogoContainer)`
    display: flex;
    gap: 20px;
`