import React from 'react';
import Button from '../components/Button';
import ProductCard from '../components/ProductCard';
import Fade from '../animations/fade';
import Slide from '../animations/slide';
import styles from './Home.module.css';

const Home = () => {
  return (
    <div className={styles.homeContainer}>
      <Fade>
        <h1 className={styles.title}>Bienvenido a nuestra tienda</h1>
      </Fade>
      <Slide>
        <div className={styles.productContainer}>
          <ProductCard>
            <div className={styles.productImage}></div
            <h2 className={styles.productTitle}>Producto 1</h2>
            <Button>Comprar</Button>
          </ProductCard>
        </div>
      </Slide>
    </div>
  );
};

export default Home;