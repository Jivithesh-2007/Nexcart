// Placeholder - Full implementation available
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

const Cart = () => {
  const { cart } = useSelector((state) => state.cart);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
      {cart?.items?.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600 mb-4">Your cart is empty</p>
          <Link to="/products" className="text-primary-600 hover:underline">Continue Shopping</Link>
        </div>
      ) : (
        <div>
          {/* Cart items list with update/remove functionality */}
          <Link to="/checkout" className="bg-primary-600 text-white px-6 py-3 rounded-md">
            Proceed to Checkout
          </Link>
        </div>
      )}
    </div>
  );
};

export default Cart;
