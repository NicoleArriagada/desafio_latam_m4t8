// src/components/Pizza.jsx
/*
import { useEffect, useState } from "react";
import formatPrice from "../helpers/formatPrice";

const Pizza = () => {
  const [pizza, setPizza] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPizza = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/pizzas/p001");
        if (!res.ok) throw new Error("Error al cargar la pizza");
        const data = await res.json();
        setPizza(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPizza();
  }, []);

  if (loading) return <p>Cargando pizza...</p>;
  if (error) return <p style={{ color: "red" }}>Error: {error}</p>;

  return (
    <div className="pizza-detail" style={{ maxWidth: "600px", margin: "20px auto", padding: "1rem", border: "1px solid #ddd", borderRadius: "10px" }}>
      <img src={pizza.img} alt={pizza.name} style={{ width: "100%", borderRadius: "10px" }} />
      <h2>{pizza.name}</h2>
      <p><strong>Precio:</strong> {formatPrice(pizza.price)}</p>
      <p><strong>Descripción:</strong> {pizza.desc}</p>
      <h4>Ingredientes:</h4>
      <ul>
        {pizza.ingredients.map((ing, i) => (
          <li key={i}>🍕 {ing}</li>
        ))}
      </ul>
      <button style={{ padding: "10px 20px", marginTop: "10px", cursor: "pointer" }}>
        Añadir al carrito
      </button>
    </div>
  );
};

export default Pizza;

--

import { useState, useEffect } from 'react';
import { formatPrice } from '../helpers/formatPrice'; // Importa tu helper para formatear precios

const Pizza = () => {
  const [pizza, setPizza] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getPizzaDetail = async () => {
      // Usamos el ID fijo 'p001' como se solicita
      const endpoint = 'http://localhost:5000/api/pizzas/p001';
      try {
        const response = await fetch(endpoint);
        if (!response.ok) {
          throw new Error('No se pudo obtener el detalle de la pizza');
        }
        const data = await response.json();
        setPizza(data);
      } catch (error) {
        setError(error.message);
        console.error("Error al obtener la pizza:", error);
      } finally {
        setLoading(false);
      }
    };

    getPizzaDetail();
  }, []); // El array vacío asegura que el efecto se ejecute solo una vez

  if (loading) {
    return <p>Cargando información de la pizza...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  if (!pizza) {
    return <p>Pizza no encontrada.</p>;
  }

  return (
    <div className="container d-flex justify-content-center my-4">
      <div className="card mb-3" style={{ maxWidth: '840px' }}>
        <div className="row g-0">
          <div className="col-md-5">
            <img src={pizza.img} className="img-fluid rounded-start h-100" alt={pizza.name} />
          </div>
          <div className="col-md-7">
            <div className="card-body">
              <h3 className="card-title text-capitalize">{pizza.name}</h3>
              <p className="card-text">{pizza.desc}</p>
              <h5>Ingredientes:</h5>
              <ul>
                {pizza.ingredients.map((ingredient, i) => (
                  <li key={i} className="text-capitalize">🍕 {ingredient}</li>
                ))}
              </ul>
              <div className="d-flex justify-content-between align-items-center">
                <h2 className="card-text">{formatPrice(pizza.price)}</h2>
                <button className="btn btn-danger">Añadir al Carrito 🛒</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pizza;
*/
// src/pages/Pizza.jsx
// src/pages/Pizza.jsx


/*
import { useEffect, useState } from "react";

const Pizza = () => {
  const [pizza, setPizza] = useState(null);
  const pizzaId = "p001"; // El ID es fijo para este hito [cite: 116]

  useEffect(() => {
    const getPizzaDetails = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/pizzas/${pizzaId}`);
        const data = await response.json();
        setPizza(data);
      } catch (error) {
        console.error("Error al obtener los detalles de la pizza:", error);
      }
    };
    getPizzaDetails();
  }, []);

  if (!pizza) {
    return <div className="text-center mt-5">Cargando...</div>;
  }

  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-md-6">
          <img src={pizza.image} alt={pizza.name} className="img-fluid" />
        </div>
        <div className="col-md-6">
          <h2>{pizza.name} [cite: 118]</h2>
          <p>
            <strong>Precio:</strong> ${pizza.price} [cite: 119]
          </p>
          <p>
            <strong>Descripción:</strong> {pizza.description} [cite: 123]
          </p>
          <p>
            <strong>Ingredientes:</strong>
          </p>
          <ul>
            {pizza.ingredients.map((ingredient, index) => (
              <li key={index}>{ingredient} [cite: 122]</li>
            ))}
          </ul>
          <button className="btn btn-success">Añadir al carrito</button>
        </div>
      </div>
    </div>
  );
};

export default Pizza;*/

// src/pages/Pizza.jsx

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const Pizza = () => {
  const [pizza, setPizza] = useState(null);
  const { id } = useParams();

  useEffect(() => {
    const getPizzaDetails = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/pizzas/${id}`);
        const data = await response.json();
        setPizza(data);
      } catch (error) {
        console.error("Error al obtener los detalles de la pizza:", error);
      }
    };
    
    if (id) {
      getPizzaDetails();
    }
  }, [id]);

  if (!pizza) {
    return <div className="text-center mt-5">Cargando...</div>;
  }

  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-md-6">
          <img src={pizza.image} alt={pizza.name} className="img-fluid" />
        </div>
        <div className="col-md-6">
          <h2>{pizza.name}</h2>
          <p>
            <strong>Precio:</strong> ${pizza.price}
          </p>
          <p>
            <strong>Descripción:</strong> {pizza.description}
          </p>
          <p>
            <strong>Ingredientes:</strong>
          </p>
          <ul>
            {pizza.ingredients.map((ingredient, index) => (
              <li key={index}>{ingredient}</li>
            ))}
          </ul>
          <button className="btn btn-success">Añadir al carrito</button>
        </div>
      </div>
    </div>
  );
};

export default Pizza;