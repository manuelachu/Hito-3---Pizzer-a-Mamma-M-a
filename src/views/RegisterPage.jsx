

import React, { useState } from 'react';

const RegisterPage = () => {
  
  const [form, setForm] = useState({
    email: '',
    password: '',
    confirmPassword: '',
  });

 
  const [message, setMessage] = useState({ type: '', text: '' });

  
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
    
    setMessage({ type: '', text: '' });
  };

  
  const handleSubmit = (e) => {
    e.preventDefault();

    const { email, password, confirmPassword } = form;

    
    if (!email || !password || !confirmPassword) {
      return setMessage({
        type: 'danger',
        text: 'Todos los campos son obligatorios.',
      });
    }

    if (password.length < 6) {
      return setMessage({
        type: 'danger',
        text: 'La contraseña debe tener al menos 6 caracteres.',
      });
    }

    if (password !== confirmPassword) {
      return setMessage({
        type: 'danger',
        text: 'La contraseña y la confirmación no coinciden.',
      });
    }

    
    setMessage({
      type: 'success',
      text: 'Registro exitoso. ¡Bienvenido/a!',
    });
    
    console.log('Datos de registro:', form);
  };

  return (
    <div className="container my-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-6">
          <h2 className="text-center mb-4">Formulario de Registro</h2>
          
        
          <div className="border border-warning border-4 p-4 rounded shadow">
            
           
            {message.text && (
              <div className={`alert alert-${message.type} mb-3`} role="alert">
                {message.text}
              </div>
            )}

            
            <form onSubmit={handleSubmit} className="p-0"> 
              {/* Campo Email */}
              <div className="mb-3">
                <label htmlFor="email" className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control"
                  id="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                />
              </div>
              
              
              <div className="mb-3">
                <label htmlFor="password" className="form-label">Contraseña</label>
                <input
                  type="password"
                  className="form-control"
                  id="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                />
              </div>
              
              
              <div className="mb-3">
                <label htmlFor="confirmPassword" className="form-label">Confirmar Contraseña</label>
                <input
                  type="password"
                  className="form-control"
                  id="confirmPassword"
                  name="confirmPassword"
                  value={form.confirmPassword}
                  onChange={handleChange}
                />
              </div>
              
              
              <div className="d-grid mt-4">
                <button type="submit" className="btn btn-primary">
                  Registrarse
                </button>
              </div>
            </form>

          </div> 
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;