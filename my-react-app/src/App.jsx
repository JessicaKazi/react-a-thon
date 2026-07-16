import { BrowserRouter as Router, Routes, Route } from 'react';
import Navbar from './Navbar.jsx';
// import Get from './components/crud/Get';
// import Create from './components/crud/Create';
// import Update from './components/crud/Update';
// import Delete from './components/crud/Delete';

function App() {
    return (
        <Router>
            <Navbar />
            
            <div>
                <Routes>
                    <Route path="/" element={<Get />} />
                    <Route path="/create" element={<Create />} />
                    <Route path="/update" element={<Update />} />
                    <Route path="/delete" element={<Delete />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;