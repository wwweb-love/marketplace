import styled from "styled-components"

const ProductInfoContainer = ({ className }) => {
    return (
        <div className={className}>
            <div className="title">Характеристики</div>
            <div className="info-block">
                <div className="info-item">
                    <div className="info-item-params">Идентификатор</div>
                    <div className="info-item-value">12343213233</div>
                </div>

                <div className="info-item">
                    <div className="info-item-params">Сезон</div>
                    <div className="info-item-value">Лето</div>
                </div>

                <div className="info-item">
                    <div className="info-item-params">Страна-изготовитель</div>
                    <div className="info-item-value">Китай</div>
                </div>

                <div className="info-item">
                    <div className="info-item-params">Материал подкладки</div>
                    <div className="info-item-value">Хлопок</div>
                </div>

                <div className="info-item">
                    <div className="info-item-params">Материал</div>
                    <div className="info-item-value">Хлопок</div>
                </div>

                <div className="info-item">
                    <div className="info-item-params">Вид застежки</div>
                    <div className="info-item-value">Шнуровка</div>
                </div>

                <div className="info-item">
                    <div className="info-item-params">Рисунок</div>
                    <div className="info-item-value">Одноточный</div>
                </div>

                <div className="info-item">
                    <div className="info-item-params">Особенности модели</div>
                    <div className="info-item-value">воздухопроницаемый</div>
                </div>

                <div className="info-item">
                    <div className="info-item-params">Тип посадки</div>
                    <div className="info-item-value">Средняя</div>
                </div>

                <div className="info-item">
                    <div className="info-item-params">Тип упаковки одежды</div>
                    <div className="info-item-value">Сумка</div>
                </div>

                <div className="info-item">
                    <div className="info-item-params">Количество в упаковке</div>
                    <div className="info-item-value">1</div>
                </div>
                
            </div>
        </div>
    )
}


export const ProductInfo = styled(ProductInfoContainer)`
    width: 1026px;
    display: flex;
    flex-direction: column;
    gap: 10px;

    .title {
        font-size: 32px;
        font-weight: 600;
    }

    .info-block {
        padding: 0 10px;
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        row-gap: 20px;
        column-gap: 140px;
        // justify-items: center;
        // align-items: center;
    }

    .info-item {
        display: flex;
        justify-content: space-between;
        border-bottom: 1px solid silver;
    }

    .info-item-params {
        color: #8b8b8b;
    }
`