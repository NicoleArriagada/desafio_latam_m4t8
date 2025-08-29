/*import { useState } from "react";
import { pizzaCart } from "../helpers/pizzas";

const Cart = () => {
  const [cart, setCart] = useState(pizzaCart);

  const increase = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, count: item.count + 1 } : item
      )
    );
  };

  const decrease = (id) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, count: item.count - 1 } : item
        )
        .filter((item) => item.count > 0)
    );
  };

  const total = cart.reduce((acc, item) => acc + item.count * item.price, 0);

  return (
    <div className="container mt-4">
      <h3>Carrito de Compras</h3>
      {cart.map((item) => (
        <div
          key={item.id}
          className="d-flex align-items-center justify-content-between border p-3 mb-2"
        >
          <img src={item.img} alt={item.name} width="80" />
          <span className="text-capitalize">{item.name}</span>
          <span>${item.price.toLocaleString("es-CL")}</span>
          <div>
            <button
              className="btn btn-outline-danger btn-sm me-2"
              onClick={() => decrease(item.id)}
            >
              -
            </button>
            <span>{item.count}</span>
            <button
              className="btn btn-outline-success btn-sm ms-2"
              onClick={() => increase(item.id)}
            >
              +
            </button>
          </div>
        </div>
      ))}
      <h4>Total: ${total.toLocaleString("es-CL")}</h4>
      <button className="btn btn-success mt-3">Pagar</button>
    </div>
  );
};

export default Cart;

--

import { useState, useContext } from "react";
import { pizzaCart } from "../helpers/pizzas";
import { UserContext } from '../context/UserContext'; // Importamos el contexto de usuario

const Cart = () => {
  const [cart, setCart] = useState(pizzaCart);
  const { token } = useContext(UserContext); // Obtenemos el token del contexto

  const increase = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, count: item.count + 1 } : item
      )
    );
  };

  const decrease = (id) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, count: item.count - 1 } : item
        )
        .filter((item) => item.count > 0)
    );
  };

  const total = cart.reduce((acc, item) => acc + item.count * item.price, 0);

  return (
    <div className="container mt-4">
      <h3>Carrito de Compras</h3>
      {cart.map((item) => (
        <div
          key={item.id}
          className="d-flex align-items-center justify-content-between border p-3 mb-2"
        >
          <img src={item.img} alt={item.name} width="80" />
          <span className="text-capitalize">{item.name}</span>
          <span>${item.price.toLocaleString("es-CL")}</span>
          <div>
            <button
              className="btn btn-outline-danger btn-sm me-2"
              onClick={() => decrease(item.id)}
            >
              -
            </button>
            <span>{item.count}</span>
            <button
              className="btn btn-outline-success btn-sm ms-2"
              onClick={() => increase(item.id)}
            >
              +
            </button>
          </div>
        </div>
      ))}
      <h4>Total: ${total.toLocaleString("es-CL")}</h4>
      <button className="btn btn-success mt-3" disabled={!token}>Pagar</button>
    </div>
  );
};

export default Cart;
*/
/*
import { useState, useContext } from "react";
import { pizzaCart } from "../helpers/pizzas";
import { UserContext } from '../context/UserContext'; 

const Cart = () => {
  const [cart, setCart] = useState(pizzaCart);
  const { token } = useContext(UserContext);
  const [purchaseComplete, setPurchaseComplete] = useState(false); // Nuevo estado para el mensaje de éxito

  const increase = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, count: item.count + 1 } : item
      )
    );
  };

  const decrease = (id) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, count: item.count - 1 } : item
        )
        .filter((item) => item.count > 0)
    );
  };

  const total = cart.reduce((acc, item) => acc + item.count * item.price, 0);

  // Nueva función para enviar el carrito al backend
  const handleCheckout = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/checkouts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`, // Se envía el token JWT para la autenticación
        },
        body: JSON.stringify({ cart }), // Se envía el carrito en el cuerpo de la petición
      });

      if (response.ok) {
        setPurchaseComplete(true); // Muestra el mensaje de éxito
        setCart([]); // Opcional: Vaciar el carrito después de la compra
      } else {
        console.error("Error al realizar la compra.");
      }
    } catch (error) {
      console.error("Error de conexión:", error);
    }
  };

  return (
    <div className="container mt-4">
      <h3>Carrito de Compras</h3>
      {purchaseComplete ? ( // Renderizado condicional del mensaje de éxito
        <div className="alert alert-success">¡Compra realizada con éxito! [cite: 143]</div>
      ) : (
        <>
          {cart.map((item) => (
            <div
              key={item.id}
              className="d-flex align-items-center justify-content-between border p-3 mb-2"
            >
              <img src={item.img} alt={item.name} width="80" />
              <span className="text-capitalize">{item.name}</span>
              <span>${item.price.toLocaleString("es-CL")}</span>
              <div>
                <button
                  className="btn btn-outline-danger btn-sm me-2"
                  onClick={() => decrease(item.id)}
                >
                  -
                </button>
                <span>{item.count}</span>
                <button
                  className="btn btn-outline-success btn-sm ms-2"
                  onClick={() => increase(item.id)}
                >
                  +
                </button>
              </div>
            </div>
          ))}
          <h4>Total: ${total.toLocaleString("es-CL")}</h4>
          <button className="btn btn-success mt-3" disabled={!token} onClick={handleCheckout}>
            Pagar
          </button>
        </>
      )}
    </div>
  );
};

export default Cart;
*/

import { useState, useContext } from "react";
import { pizzaCart } from "../helpers/pizzas";
import { UserContext } from '../context/UserContext'; 

const Cart = () => {
  const [cart, setCart] = useState(pizzaCart);
  const { token } = useContext(UserContext);
  const [purchaseComplete, setPurchaseComplete] = useState(false); // Nuevo estado para el mensaje de éxito

  const increase = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, count: item.count + 1 } : item
      )
    );
  };

  const decrease = (id) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, count: item.count - 1 } : item
        )
        .filter((item) => item.count > 0)
    );
  };

  const total = cart.reduce((acc, item) => acc + item.count * item.price, 0);

  // Nueva función para enviar el carrito al backend
  const handleCheckout = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/checkouts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`, // Se envía el token JWT para la autenticación [cite: 112, 114]
        },
        body: JSON.stringify({ cart }), // Se envía el carrito en el cuerpo de la petición 
      });

      if (response.ok) {
        setPurchaseComplete(true); // Muestra el mensaje de éxito [cite: 143]
        setCart([]); // Opcional: Vaciar el carrito después de la compra
      } else {
        console.error("Error al realizar la compra.");
      }
    } catch (error) {
      console.error("Error de conexión:", error);
    }
  };

  return (
    <div className="container mt-4">
      <h3>Carrito de Compras</h3>
      {purchaseComplete ? ( // Renderizado condicional del mensaje de éxito
        <div className="alert alert-success">¡Compra realizada con éxito!</div>
      ) : (
        <>
          {cart.map((item) => (
            <div
              key={item.id}
              className="d-flex align-items-center justify-content-between border p-3 mb-2"
            >
              <img src={item.img} alt={item.name} width="80" />
              <span className="text-capitalize">{item.name}</span>
              <span>${item.price.toLocaleString("es-CL")}</span>
              <div>
                <button
                  className="btn btn-outline-danger btn-sm me-2"
                  onClick={() => decrease(item.id)}
                >
                  -
                </button>
                <span>{item.count}</span>
                <button
                  className="btn btn-outline-success btn-sm ms-2"
                  onClick={() => increase(item.id)}
                >
                  +
                </button>
              </div>
            </div>
          ))}
          <h4>Total: ${total.toLocaleString("es-CL")}</h4>
          <button className="btn btn-success mt-3" disabled={!token} onClick={handleCheckout}>
            Pagar
          </button>
        </>
      )}
    </div>
  );
};

export default Cart;
