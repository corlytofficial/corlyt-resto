import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import CustomerMenu from './pages/CustomerMenu';
import Kitchen from './pages/Kitchen';
import Admin from './pages/Admin';

function App() {
  return (
    <Router>
      <Routes>
        {/* Customer scans QR and lands here */}
        <Route path="/" element={<CustomerMenu />} />
        
        {/* Chef keeps this open on a tablet/laptop */}
        <Route path="/kitchen" element={<Kitchen />} />
        
        {/* Admin generates the Masked QR code here */}
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </Router>
  );
}

export default App;