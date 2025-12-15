import { useState, useMemo } from 'react';
import styles from './Product.module.scss';

import ProductImage from '../ProductImage/ProductImage';
import ProductForm from '../ProductForm/ProductForm';

const Product = ({ id, name, title, colors, sizes, basePrice }) => {
  const [currentColor, setCurrentColor] = useState(colors[0]);
  const [currentSize, setCurrentSize] = useState(sizes[0]);

  const price = useMemo(
    () => basePrice + currentSize.additionalPrice,
    [basePrice, currentSize]
  );

  const handleColorChange = (color) => {
    return () => setCurrentColor(color);
  };

  const handleSizeChange = (size) => {
    return () => setCurrentSize(size);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const summary = {
      name,
      price: price,
      size: currentSize.name,
      color: currentColor,
    };
    console.table(summary);
  };

  return (
    <article className={styles.product}>
      <ProductImage name={name} currentColor={currentColor} title={title} />
      <div>
        <header>
          <h2 className={styles.name}>{title}</h2>
          <span className={styles.price}>Price: {price}$</span>
        </header>
        <ProductForm
          handleSubmit={handleSubmit}
          sizes={sizes}
          handleSizeChange={handleSizeChange}
          currentSize={currentSize}
          colors={colors}
          handleColorChange={handleColorChange}
          currentColor={currentColor}
        />
      </div>
    </article>
  );
};

export default Product;
