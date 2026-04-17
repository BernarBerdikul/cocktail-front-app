import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { MantineProvider } from '@mantine/core';
import '@mantine/core/styles.css';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import CocktailList from './pages/CocktailList';
import CocktailDetail from './pages/CocktailDetail';
import './App.css';

function App() {
  return (
    <MantineProvider>
      <Router>
        <div className="App">
          <Header />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/cocktails" element={<CocktailList />} />
              <Route path="/cocktail/:id" element={<CocktailDetail />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </MantineProvider>
  );
}

export default App;
