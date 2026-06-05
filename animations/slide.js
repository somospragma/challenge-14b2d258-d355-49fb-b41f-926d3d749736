import { AnimatePresence } from 'framer-motion';

const Slide = ({ children,...props }) => {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ x: '-100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        {...props}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};

export default Slide;