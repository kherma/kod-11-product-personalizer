import styles from './option.module.scss';
import { v4 as uuidv4 } from 'uuid';

const OptionSize = ({ sizes, handleSizeChange, currentSize }) => (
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
);

export default OptionSize;
