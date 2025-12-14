import { useState } from 'react';
import styles from './Product.module.scss';
import clsx from 'clsx';
import Button from '../Button/Button';
import { v4 as uuidv4 } from 'uuid';

const Product = ({ id, name, title, colors, sizes, basePrice }) => {
  const [currentColor, setCurrentColor] = useState(colors[0]);
  const [currentSize, setCurrentSize] = useState(sizes[0]);

  const capitalize = (word) => word.charAt(0).toUpperCase() + word.slice(1);

  const getPrice = () => basePrice + currentSize.additionalPrice;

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
      price: getPrice(),
      size: currentSize.name,
      color: currentColor,
    };
    console.table(summary);
  };

  return (
    <article className={styles.product}>
      <div className={styles.imageContainer}>
        <img
          className={styles.image}
          alt={title}
          src={`${process.env.PUBLIC_URL}/images/products/shirt-${name}--${currentColor}.jpg`}
        />
      </div>
      <div>
        <header>
          <h2 className={styles.name}>{title}</h2>
          <span className={styles.price}>Price: {getPrice()}$</span>
        </header>
        <form onSubmit={handleSubmit}>
          <div className={styles.sizes}>
            <h3 className={styles.optionLabel}>Sizes</h3>
            <ul className={styles.choices}>
              {sizes.map((size) => (
                <li key={uuidv4()}>
                  <button
                    onClick={handleSizeChange(size)}
                    type='button'
                    className={
                      size.name === currentSize.name ? styles.active : ''
                    }
                  >
                    {size.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div className={styles.colors}>
            <h3 className={styles.optionLabel}>Colors</h3>
            <ul className={styles.choices}>
              {colors.map((color) => (
                <li key={uuidv4()}>
                  <button
                    onClick={handleColorChange(color)}
                    type='button'
                    className={clsx(
                      styles[`color${capitalize(color)}`],
                      color === currentColor && styles.active
                    )}
                  />
                </li>
              ))}
            </ul>
          </div>
          <Button className={styles.button}>
            <span className='fa fa-shopping-cart' />
          </Button>
        </form>
      </div>
    </article>
  );
};

export default Product;
