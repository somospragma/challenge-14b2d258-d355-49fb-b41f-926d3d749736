import { motion } from 'framer-motion';
import styles from './ProductCard.module.css';

const ProductCard = ({ children,...props }) => {
  return (
    <motion.div
      className={styles.card}
      whileHover={{ scale: 1.05, boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.1)' }}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default ProductCard;