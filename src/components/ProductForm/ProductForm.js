import styles from './ProductForm.module.scss';
import { v4 as uuidv4 } from 'uuid';
import clsx from 'clsx';
import Button from '../Button/Button';
import { capitalize } from '../../utils/utils';

const ProductForm = ({
  handleSubmit,
  sizes,
  handleSizeChange,
  currentSize,
  colors,
  handleColorChange,
  currentColor,
}) => {
  return (
    <form onSubmit={handleSubmit}>
      <div className={styles.sizes}>
        <h3 className={styles.optionLabel}>Sizes</h3>
        <ul className={styles.choices}>
          {sizes.map((size) => (
            <li key={uuidv4()}>
              <button
                onClick={handleSizeChange(size)}
                type='button'
                className={size.name === currentSize.name ? styles.active : ''}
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
  );
};

export default ProductForm;
