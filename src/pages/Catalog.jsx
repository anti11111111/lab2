import React from 'react';
import ProductCard from '../components/ProductCard';
import './Catalog.css';

// Данные товаров
const products = [
  {
    id: 1,
    name: 'Домашняя форма 2024',
    description: 'Официальная домашняя форма FC Barcelona сезона 2024',
    price: 89.99,
    image: 'https://football-shop.ru/wp-content/uploads/2023/06/%D0%91%D0%B0%D1%80%D1%81%D0%B0-%D0%B4%D0%B5%D1%82%D1%81%D0%BA%D0%B0%D1%8F.png'
  },
  {
    id: 2,
    name: 'Гостевая форма 2024',
    description: 'Официальная гостевая форма с уникальным дизайном',
    price: 84.99,
    image: 'https://basket-16.wbbasket.ru/vol2487/part248720/248720803/images/big/1.webp'
  },
  {
    id: 3,
    name: 'Футбольный мяч',
    description: 'Официальный мяч FC Barcelona',
    price: 39.99,
    image: 'https://cdn.sportmaster.ru/upload/mdm/media_content/resize/590/768_1024_5811/49946840299.jpg'
  },
  {
    id: 4,
    name: 'Шарф команды',
    description: 'Теплый шарф с символикой клуба',
    price: 24.99,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSODSJ-5uNi67ReWz2DjdaJ-9nzGip6H-97Ng&s'
  },
  {
    id: 5,
    name: 'Кепка FC Barcelona',
    description: 'Стильная кепка с логотипом клуба',
    price: 29.99,
    image: 'https://www.fanmagazin.ru/upload/iblock/1be/brzv8n31i2e8tri8rzicn80i0hnale8q.jpg'
  },
  {
    id: 6,
    name: 'Рюкзак',
    description: 'Вместительный рюкзак для настоящих фанатов',
    price: 49.99,
    image: 'https://shop.atributika.ru/upload/iblock/ec0/qvzqemuicb3yzgerfblixrl30qo7i71k.jpg'
  }
];

function Catalog() {
  return (
    <div className="catalog">
      <div className="container">
        <div className="catalog-header">
          <h1>Магазин FC Barcelona</h1>
          <p>Официальная продукция вашего любимого клуба</p>
        </div>
        
        <div className="products-grid">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Catalog;