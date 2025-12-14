import styles from './option.module.scss';
import { capitalize } from '../../../utils/utils';
import { v4 as uuidv4 } from 'uuid';
import clsx from 'clsx';

const OptionColor = ({ colors, handleColorChange, currentColor }) => (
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
);

export default OptionColor;
