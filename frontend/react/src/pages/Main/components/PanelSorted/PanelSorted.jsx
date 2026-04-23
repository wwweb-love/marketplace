import styled from "styled-components"
import { useState } from "react"

const PanelSortedContainer = ({ className }) => {
    return (
        <div className={className}>
            <div className="first-line">
                <div className="search-count-product-block">
                    Найдено 128 товаров
                </div>
                <div className="list-sorted-products-price-and-count">
                    <p className="active-option sorted-product-price-and-count">Популярные</p>
                    <p className="sorted-product-price-and-count">Новинки</p>
                    <p className="sorted-product-price-and-count">Цена: по возрастанию</p>
                    <p className="sorted-product-price-and-count">Цена: по убыванию</p>
                    <p className="sorted-product-price-and-count">По рейтингу</p>
                </div>
            </div>

            <div className="second-line">
                <select name="category" id="" className="selector-categories">
                    <option className="electronics_and_gadgets" value="electronics_and_gadgets">Электроника и гаджеты</option>
                    <option className="clothing_and_footwear" value="clothing_and_footwear">Одежда и обувь</option>
                    <option className="home_and_interior" value="home_and_interior">Дом и интерьер</option>
                    <option className="food_and_beverages" value="food_and_beverages">Продукты питания и напитки</option>
                    <option className="beauty_and_health" value="beauty_and_health">Красота и здоровье</option>
                    <option className="automotive_goods" value="automotive_goods">Автотовары</option>
                    <option className="children" value="children's_goods">Товары для детей</option>
                    <option className="sports_and_recreation" value="sports_and_recreation">Спорт и отдых</option>
                    <option className="pet_goods" value="pet_goods">Зоотовары</option>
                    <option className="books_and_stationery" value="books_and_stationery">Книги и канцелярия</option>
                    <option className="jewelry_and_accessories" value="jewelry_and_accessories">Ювелирные изделия и аксессуары</option>
                </select>
            </div>
        </div>
    )
}

export const PanelSorted = styled(PanelSortedContainer)`
    display: flex;
    flex-direction: column;
    gap: 20px;
    margin-bottom: 30px;

    .search-count-product-block {
        font-size: 20px;
        font-weight: 600;
        color: #2c3e50;
    }

    .first-line {
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;
        gap: 16px;
    }

    .list-sorted-products-price-and-count {
        display: flex;
        gap: 12px;
        flex-wrap: wrap;
    }

    .sorted-product-price-and-count {
        padding: 8px 16px;
        border-radius: 30px;
        background-color: #fff;
        cursor: pointer;
        border: 1px solid #d1d5db;
        font-size: 14px;
        font-weight: 500;
        color: #4b5563;
        transition: all 0.2s ease;
        margin: 0;
    }

    .sorted-product-price-and-count:hover {
        background-color: #f9fafb;
        border-color: #9ca3af;
        opacity: 1;
    }

    .active-option {
        border: 1px solid #005bff;
        background-color: #005bff;
        color: #fafafa;
    }

    .active-option:hover {
        background-color: #0046cc;
        border-color: #0046cc;
    }

    .second-line {
        display: flex;
    }

    /* Переписанный стиль для selector-categories */
    .selector-categories {
        padding: 8px 32px 8px 16px;
        font-size: 14px;
        font-weight: 500;
        font-family: inherit;
        border: 1px solid #d1d5db;
        border-radius: 30px;
        background-color: #fff;
        color: #4b5563;
        cursor: pointer;
        transition: all 0.2s ease;
        outline: none;
        appearance: none;
        background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3E%3Cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3E%3C/svg%3E");
        background-repeat: no-repeat;
        background-position: right 12px center;
        background-size: 16px;
        
        width: fit-content;
        min-width: 200px;
        
        &:hover {
            border-color: #9ca3af;
            background-color: #f9fafb;
        }
        
        &:focus {
            border-color: #005bff;
            box-shadow: 0 0 0 2px rgba(0, 91, 255, 0.1);
        }
    }
`