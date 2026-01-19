import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Cart from './components/Cart';

function App() {
  return (
    
    <div className="d-flex flex-column min-vh-100 bg-secondary-subtle"> 
      <Navbar />
      
      <main className="flex-grow-1 d-flex align-items-center justify-content-center">
        <Cart />
      </main>
      
      <Footer />
    </div>
  );
}

export default App;