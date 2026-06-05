import { motion } from 'framer-motion';
import styles from './Button.module.css';

const Button = ({ children,...props }) => {
  return (
    <motion.button
      className={styles.button}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;