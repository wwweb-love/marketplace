import styled from "styled-components"

const ProductDescriptionContainer = ({ className }) => {
    return (
        <div className={className}>

            <div className="product-description-title">
                <p className="title-params">О товаре</p>
                <p className="btn-decription">Перейти к описанию</p>
            </div>

            <div className="product-info-list">
                <div className="product-info">
                    <p className="product-info-item-title product-info-item">Сезон</p>
                    <p className="product-info-item-value product-info-item">Лето</p>
                </div>

                <div className="product-info">
                    <p className="product-info-item-title product-info-item">Материал</p>
                    <p className="product-info-item-value product-info-item">Хлопок</p>
                </div>

                <div className="product-info">
                    <p className="product-info-item-title product-info-item">Коллекция</p>
                    <p className="product-info-item-value product-info-item">Весна-лето 2025</p>
                </div>

                <div className="product-info">
                    <p className="product-info-item-title product-info-item">Стиль</p>
                    <p className="product-info-item-value product-info-item">Повседневный</p>
                </div>

                <div className="product-info">
                    <p className="product-info-item-title product-info-item">Тип</p>
                    <p className="product-info-item-value product-info-item">Одежда</p>
                </div>
            </div>

        </div>
    )
}


export const ProductDescription = styled(ProductDescriptionContainer)`
    margin-top: 10px;
    padding: 5px 0px;

    .product-description-title {
        display: flex;
        justify-content: space-between;

    }

    .title-params {
        font-size: 22px;
        font-weight: 600;
    }

    .btn-decription {
        background-color: white;
        padding: 3px 10px;
        border-radius: 15px;
        background-color: #ececec;
        font-weight: 600;
        cursor: pointer;
        opacity: 0.6;
    }

    .btn-decription:hover {
        opacity: 1;
        background-color: #d3d2d2;
    }

    .product-info-list {
        display: flex;
        flex-direction: column
    }

    .product-info {
        display: flex;
        gap: 5px;
        // justify-content: space-between;
        padding: 15px 5px;
        border-bottom: 1px solid #d3d2d2;
    }

    .product-info-item-title {
        color: #8b8b8b;
    }

    .product-info-item {
        width: 50%;
    }






`