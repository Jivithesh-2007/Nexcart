import { formatPrice } from '../utils/formatPrice';

const CartItem = ({ item, onUpdate, onRemove }) => {
  return (
    <div className="flex items-center gap-4 p-4 bg-white rounded-lg shadow">
      <img
        src={item.product.images[0]?.url}
        alt={item.product.name}
        className="w-20 h-20 object-cover rounded"
      />
      <div className="flex-1">
        <h3 className="font-semibold">{item.product.name}</h3>
        <p className="text-gray-600">{formatPrice(item.price)}</p>
      </div>
      <div className="flex items-center gap-2">
        <button onClick={() => onUpdate(item._id, item.quantity - 1)} className="px-2 py-1 bg-gray-200 rounded">-</button>
        <span>{item.quantity}</span>
        <button onClick={() => onUpdate(item._id, item.quantity + 1)} className="px-2 py-1 bg-gray-200 rounded">+</button>
      </div>
      <button onClick={() => onRemove(item._id)} className="text-red-500">Remove</button>
    </div>
  );
};

export default CartItem;
