import styles from './ProductForm.module.scss';
import Button from '../Button/Button';
import OptionSize from './ProductFormOption/OptionSize';
import OptionColor from './ProductFormOption/OptionColor';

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
      <OptionSize
        sizes={sizes}
        handleSizeChange={handleSizeChange}
        currentSize={currentSize}
      />
      <OptionColor
        colors={colors}
        handleColorChange={handleColorChange}
        currentColor={currentColor}
      />
      <Button className={styles.button}>
        <span className='fa fa-shopping-cart' />
      </Button>
    </form>
  );
};

export default ProductForm;
