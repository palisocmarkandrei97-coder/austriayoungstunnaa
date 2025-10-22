import React, { useState } from 'react';
import './Menu.css';

const ITEMS = [
  { id: 1, name: 'Viennese Latte', category: 'Coffee', price: '€3.90', img: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=60' },
  { id: 2, name: 'Signature Cappuccino', category: 'Coffee', price: '€3.50', img: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800&q=60' },
  { id: 3, name: 'Cold Brew Nitro', category: 'Coffee', price: '€4.50', img: 'https://victorallen.com/cdn/shop/articles/nitro_brew.png?v=1576071582' },
  { id: 4, name: 'Vanilla Vape Juice', category: 'Vape', price: '€12.00', img: 'https://cdn.vapeclub.co.uk/img/products/vanilla-nic-salt-e-liquid-by-club-juice_2.jpg' },
  { id: 5, name: 'Berry Blast Vape', category: 'Vape', price: '€13.00', img: 'https://smokeshopindallas.com/wp-content/uploads/2023/06/SWFT-Deviceand1pc-BerryBlast_800x-e1685684560869.webp' },
  { id: 6, name: 'Single Origin Beans (250g)', category: 'Beans', price: '€8.50', img: 'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?w=800&q=60' },
];

export default function Menu() {
  const [filter, setFilter] = useState('All');

  const categories = ['All', ...Array.from(new Set(ITEMS.map(i => i.category)))];

  const shown = filter === 'All' ? ITEMS : ITEMS.filter(i => i.category === filter);

  return (
    <div className="menu-page container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>Our Menu</h1>
        <div className="filters">
          {categories.map(cat => (
            <button key={cat} className={`btn btn-sm ${filter===cat? 'btn-primary':'btn-outline-secondary'} me-2`} onClick={() => setFilter(cat)}>{cat}</button>
          ))}
        </div>
      </div>

      <div className="row g-4">
        {shown.map(item => (
          <div key={item.id} className="col-md-4">
            <div className="card menu-card h-100">
              <img src={item.img} className="card-img-top" alt={item.name} />
              <div className="card-body">
                <h5 className="card-title">{item.name}</h5>
                <p className="card-text text-muted">{item.category}</p>
              </div>
              <div className="card-footer d-flex justify-content-between align-items-center">
                <strong>{item.price}</strong>
                <button className="btn btn-sm btn-outline-primary">Add</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
