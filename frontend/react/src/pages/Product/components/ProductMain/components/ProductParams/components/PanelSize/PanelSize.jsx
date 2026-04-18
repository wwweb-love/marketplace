import styled from "styled-components"
import TableSizeSVG from "../../../../../../../../assets/img/product/table-size.svg?react"
const PanelSizeContainer = ({ className }) => {
    return (
        <div className={className}>
            <div className="panel-size-title-params">
                <p className="panel-size-title">Выберите размер</p>
                <p className="panel-size-params">
                    <TableSizeSVG />
                    Таблица размеров
                </p>


            </div>

            <div className="block-selectors-size">
                <select className="selector-size" name="size" id="">
                    <option className="option-size" value="46">46RU / L</option>
                    <option className="option-size" value="48">48RU / XL</option>
                    <option className="option-size" value="50">50RU / 2XL</option>
                    <option className="option-size" value="52">52RU / 3XL</option>
                    <option className="option-size" value="54">54RU / 4XL</option>
                </select>
            </div>
        </div>
    )
}


export const PanelSize = styled(PanelSizeContainer)`

    display: flex;
    flex-direction: column;
    gap: 10px;

    .panel-size-title-params {
        display: flex;
        justify-content: space-between;
        align-items: center;
    }

    .panel-size-title {
        color: #8b8b8b;
    }

    .panel-size-params {
        display: flex;
        justify-content: end;
        align-items: center;
        gap: 5px;
        color: #005bff;
        cursor: pointer;
    }

    .panel-size-params:hover {
        opacity: 0.8
    }   

    .block-selectors-size {
    }

    .selector-size {
        width: 410px;
        padding: 10px 10px;  
        font-size: 16px;  
    }

`