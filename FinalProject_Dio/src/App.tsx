import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import Venues from './components/Venues';
import AddOns from './components/AddOns';
import Menu from './components/Menu';
import Details from './components/Details';
import './App.css';

interface ItemDetail {
  name: string;
  unitCost: number;
  quantity: number | string;
  totalCost: number;
}

const App: React.FC = () => {
  const [page, setPage] = useState<'landing' | 'product'>('landing');
  const [showPopup, setShowPopup] = useState(false);

  const [productItems, setProductItems] = useState<ItemDetail[]>([]);
  const [addOnItems, setAddOnItems] = useState<ItemDetail[]>([]);
  const [mealItems, setMealItems] = useState<ItemDetail[]>([]);

  const items = [...productItems, ...addOnItems, ...mealItems];
  const total = items.reduce((acc, item) => acc + item.totalCost, 0);

  return (
    <>
      <header className="navbar">
        <div className="navbar-container">
          <h2 className="navbar-title">Conference Expense Planner</h2>
          <div className="navbar-right">
          <nav className="navbar-links">
           <a className="nav-button" href="#venue">Venue</a>
           <a className="nav-button" href="#addons">Add-ons</a>
           <a className="nav-button" href="#meals">Meals</a>
          </nav>

            <button onClick={() => setShowPopup(true)} className="show-details-button">
              Show Details
            </button>
          </div>
        </div>
      </header>

      {page === 'landing' ? (
  <LandingPage onGetStarted={() => setPage('product')} />
) : (
  <>
    <section id="venue">
      <div className="section-container">
        <Venues onSelectionChange={setProductItems} />
      </div>
    </section>
    <section id="addons">
      <div className="section-container">
        <AddOns onSelectionChange={setAddOnItems} />
      </div>
    </section>
    <section id="meals">
      <div className="section-container">
        <Menu onSelectionChange={setMealItems} />
      </div>
    </section>
  </>
)}


      {showPopup && (
        <Details onClose={() => setShowPopup(false)} items={items} totalCost={total} />
      )}
    </>
  );
};

export default App;
