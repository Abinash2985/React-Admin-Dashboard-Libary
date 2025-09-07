import './App.css';
import MainDash from './components/MainDash/MainDash';
import RightSide from './components/RigtSide/RightSide';
import Sidebar from './components/Sidebar';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Book from './components/Book';
import Member from './components/Member';
import Transaction from './components/Transaction';
import Report from './components/Report';

function App() {
  return (
    <Router>
      <div className="App">
        <div className="AppGlass">
          <Sidebar />
          <Routes>
            <Route path="/" element={<MainDash />} />
            <Route path="/book" element={<Book />} />
            <Route path="/member" element={<Member />} />
            <Route path="/transaction" element={<Transaction />} />
            <Route path="/report" element={<Report />} />
          </Routes>
          <RightSide />
        </div>
      </div>
    </Router>
  );
}

export default App;
