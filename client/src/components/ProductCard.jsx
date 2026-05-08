import { Link } from 'react-router-dom';
import { formatPrice } from '../utils/formatPrice';
import { FiStar } from 'react-icons/fi';

const ProductCard = ({ product }) => {
  return (
    <Link
      to={`/products/${product._id}`}
      className="bg-white rounded-lg shadow-md hover:shadow-xl transition overflow-hidden"
    >
      <img
        src={product.images[0]?.url || '/placeholder.png'}
        alt={product.name}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h3 className="font-semibold text-gray-800 mb-2 truncate">{product.name}</h3>
        <div className="flex items-center mb-2">
          <FiStar className="text-yellow-400 fill-current" />
          <span className="ml-1 text-sm text-gray-600">
            {product.ratings} ({product.numReviews})
          </span>
        </div>
        <p className="text-primary-600 font-bold">{formatPrice(product.price)}</p>
      </div>
    </Link>
  );
};

export default ProductCard;
