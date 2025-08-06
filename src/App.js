
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js'; 
import Navbar from './Components/Navbar';
import Footer from './Components/Footer';
import Routing from './Components/Routing';

function App() {
  return (

    <div className="App">
     <Navbar />
     <Routing/>
     <Footer />

    </div>
  );
}

export default App;
