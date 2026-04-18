import styled from "styled-components"
import IdentificationSVG from "../../../../assets/img/product/identification.svg?react"
import CopySVG from "../../../../assets/img/product/copy.svg?react"
import CategorySVG from "../../../../assets/img/product/category.svg?react"

const AuxiliaryPanelContainer = ({ className }) => {
    return (
        <div className={className}>
            <div className="block-category">
                <CategorySVG />
                <p className="product-category">Одежда</p>
            </div>

            <div className="block-right">
                <div className="block-identificator block-item">
                    <IdentificationSVG />
                    <p>Идентификатор: 23512343534</p>
                </div>

                <div className="block-copy block-item">
                    <CopySVG />
                    <p>Скопировать ссылку</p>
                </div>
            </div>
        </div>
    )
}


export const AuxiliaryPanel = styled(AuxiliaryPanelContainer)`
    display: flex;
    justify-content: space-between;

    .block-category {
        display: flex;
        gap: 5px;
        align-items: center;
    }
    .block-right {
        display: flex;
        align-items: center;
        gap: 10px;
    }

    .block-item {
        display: flex;
        align-items: center;
        gap: 5px;
    }

    .block-copy {
        cursor: pointer;
    }


`