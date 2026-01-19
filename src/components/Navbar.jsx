

const Navbar = () => {
  const total = 25000;
  const token = false; 

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark text-white">
      
      <div className="container-fluid"> 
        
        <div className="d-flex align-items-center">
            
           
            <a className="navbar-brand me-3" href="#">Pizzería Mamma Mia!</a>
            
            
            <button className="btn btn-outline-info text-white me-3">🍕 Home</button>
            
            
            <div className="d-flex gap-2">
              {token ? (
                <>
                  <button className="btn btn-outline-info text-white">🔓 Profile</button>
                  <button className="btn btn-outline-info text-white">🔒 Logout</button>
                </>
              ) : (
                <>
                  <button className="btn btn-outline-info text-white">🔐 Login</button>
                  <button className="btn btn-outline-info text-white">🔐 Register</button>
                </>
              )}
            </div>
            
        </div> 

        
        <div className="ms-auto"> 
          <button className="btn btn-outline-primary text-info">
           
            🛒 Total: ${total.toLocaleString('es-CL')} 
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;