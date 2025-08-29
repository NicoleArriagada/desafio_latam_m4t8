
/*import { Card, Button } from 'react-bootstrap';
import formatPrice from '../helpers/formatPrice';

const CardPizza = ({ name, price, ingredients, img }) => {
  return (
    <div className="col-md-4 mb-4">
      <Card>
        <Card.Img variant="top" src={img} style={{ height: '200px', objectFit: 'cover' }} />
        <Card.Body>
          <Card.Title>{name}</Card.Title>
          <Card.Text>
            <strong>Ingredientes:</strong><br />
            {ingredients.map((ing, i) => (
              <span key={i}>🍕 {ing}{i < ingredients.length - 1 ? ', ' : ''}</span>
            ))}
          </Card.Text>
          <h5>Precio: ${formatPrice(price)}</h5>
          <div className="d-flex justify-content-between mt-2">
            <Button variant="secondary">Ver Más 🍕</Button>
            <Button variant="dark">Añadir 🛒</Button>
          </div>
        </Card.Body>
      </Card>
    </div>
  );
};

export default CardPizza;



const CardPizza = ({ pizza }) => {
  const { name, img, ingredients, price, desc } = pizza;

  return (
    <div className="card h-100 shadow">
      <img src={img} className="card-img-top" alt={name} />
      <div className="card-body">
        <h5 className="card-title text-capitalize">{name}</h5>
        <p className="card-text">{desc}</p>
        <ul>
          {ingredients.map((ing, i) => (
            <li key={i}>{ing}</li>
          ))}
        </ul>
        <p className="fw-bold">${price.toLocaleString("es-CL")}</p>
        <button className="btn btn-primary w-100">Agregar</button>
      </div>
    </div>
  );
};

export default CardPizza;

// src/components/CardPizza.jsx
--
import React from 'react';
import { formatPrice } from '../helpers/formatPrice'; // Asumiendo que usas este helper

const CardPizza = ({ pizza }) => {
  return (
    <div className="card">
      <img src={pizza.img} className="card-img-top" alt={pizza.name} />
      <div className="card-body">
        <h5 className="card-title text-capitalize">{pizza.name}</h5>
        <hr />
        <p className="card-text">
          <strong>Ingredientes:</strong>
        </p>
        <ul>
          {pizza.ingredients.map((ingredient, i) => (
            <li key={i} className="text-capitalize">🍕 {ingredient}</li>
          ))}
        </ul>
      </div>
      <div className="card-footer text-center">
        <h4 className="card-text">{formatPrice(pizza.price)}</h4>
        <button className="btn btn-primary">Añadir al Carrito</button>
      </div>
    </div>
  );
};

export default CardPizza;*/

// src/components/CardPizza.jsx

import { Link } from 'react-router-dom';

const CardPizza = ({ pizza }) => {
  return (
    <div className="card">
      {/* Puedes agregar aquí otros elementos como la imagen, el nombre, etc. */}
      
      <Link to={`/pizza/${pizza.id}`} className="btn btn-primary">
        Ver detalles
      </Link>
    </div>
  );
};

export default CardPizza;
