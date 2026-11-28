import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Home from './pages/Home';
import Gallery from './pages/Gallery';
import ProductDetails from './pages/ProductDetails';
import Admin from './pages/Admin';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import './styles.css';

const App: React.FC = () => {
  return (
    <Router>
      <Header />
      <Switch>
        <Route path="/" exact component={Home} />
        <Route path="/gallery" component={Gallery} />
        <Route path="/product/:id" component={ProductDetails} />
        <Route path="/admin" component={Admin} />
      </Switch>
      <Footer />
    </Router>
  );
};

export default App;