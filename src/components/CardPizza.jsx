const CardPizza = ({ name, price, ingredients, img }) => {
  return (
    <div className="card h-100" style={{ width: "18rem" }}>
      <img src={img} className="card-img-top" alt={name} />
      <div className="card-body">
        <h5 className="card-title fw-light mb-3 text-capitalize">Pizza {name}</h5>
        <hr />
        <p className="card-text text-center fw-light">Ingredientes:</p>
        <ul className="text-center list-unstyled">
          
          {ingredients.map((ingredient, index) => (
            <li key={index} className="fw-light small">
              🍕 {ingredient}
            </li>
          ))}
        </ul>
        <hr />
        <h4 className="text-center fw-bold">Precio: ${price.toLocaleString('es-CL')}</h4>
        <div className="d-flex justify-content-around mt-3">
          <button className="btn btn-outline-dark border-secondary">Ver más 👀</button>
          <button className="btn btn-dark">Añadir 🛒</button>
        </div>
      </div>
    </div>
  );
};

export default CardPizza;