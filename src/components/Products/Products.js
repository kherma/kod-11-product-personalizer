import { useState } from 'react';
import productsData from '../../data/products';
import Product from '../Product/Product';
import { v4 as uuidv4 } from 'uuid';

const Products = () => {
  const [products] = useState(productsData);

  return (
    <section>
      {products.map(({ id, name, title, colors, sizes, basePrice }) => (
        <Product
          key={uuidv4()}
          id={id}
          name={name}
          title={title}
          colors={colors}
          sizes={sizes}
          basePrice={basePrice}
        />
      ))}
    </section>
  );
};

export default Products;
