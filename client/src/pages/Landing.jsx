import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { 
  FiShoppingBag, 
  FiTrendingUp, 
  FiShield, 
  FiZap, 
  FiUsers, 
  FiStar,
  FiPackage,
  FiCreditCard,
  FiTruck,
  FiHeadphones,
  FiArrowRight,
  FiCheck
} from 'react-icons/fi';
import { productApi } from '../api/productApi';
import { formatPrice } from '../utils/formatPrice';

const Landing = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [stats, setStats] = useState({
    products: '10,000+',
    sellers: '500+',
    customers: '50,000+',
    orders: '100,000+'
  });

  useEffect(() => {
    fetchFeaturedProducts();
  }, []);

  const fetchFeaturedProducts = async () => {
    try {
      const { data } = await productApi.getTopRated(6);
      setFeaturedProducts(data.data.products);
    } catch (error) {
      console.error('Failed to fetch products:', error);
    }
  };

  const features = [
    {
      icon: <FiShield className="w-8 h-8" />,
      title: 'Secure Payments',
      description: 'Your transactions are protected with industry-standard encryption'
    },
    {
      icon: <FiTruck className="w-8 h-8" />,
      title: 'Fast Delivery',
      description: 'Quick and reliable shipping to your doorstep'
    },
    {
      icon: <FiHeadphones className="w-8 h-8" />,
      title: '24/7 Support',
      description: 'Our team is always here to help you'
    },
    {
      icon: <FiPackage className="w-8 h-8" />,
      title: 'Quality Products',
      description: 'Verified sellers and authentic products only'
    }
  ];

  const benefits = [
    {
      icon: <FiShoppingBag className="w-12 h-12" />,
      title: 'Shop with Confidence',
      description: 'Browse thousands of products from verified sellers',
      color: 'bg-blue-500'
    },
    {
      icon: <FiTrendingUp className="w-12 h-12" />,
      title: 'Grow Your Business',
      description: 'Join as a seller and reach millions of customers',
      color: 'bg-green-500'
    },
    {
      icon: <FiZap className="w-12 h-12" />,
      title: 'Lightning Fast',
      description: 'Seamless shopping experience with instant updates',
      color: 'bg-yellow-500'
    }
  ];

  const sellerBenefits = [
    'Zero listing fees',
    'Powerful analytics dashboard',
    'Secure payment processing',
    'Marketing tools included',
    'Dedicated seller support',
    'Mobile-friendly interface'
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-96 h-96 bg-primary-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-pink-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-extrabold mb-6 animate-fade-in">
              Welcome to <span className="text-yellow-300">Nexcart</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-100 max-w-3xl mx-auto">
              Your trusted multi-vendor marketplace connecting buyers with quality sellers worldwide
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                to="/products"
                className="group bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition transform hover:scale-105 shadow-xl flex items-center gap-2"
              >
                Start Shopping
                <FiArrowRight className="group-hover:translate-x-1 transition" />
              </Link>
              <Link
                to="/register"
                className="group bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-primary-600 transition transform hover:scale-105 flex items-center gap-2"
              >
                Become a Seller
                <FiTrendingUp className="group-hover:translate-y-[-2px] transition" />
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
            {Object.entries(stats).map(([key, value]) => (
              <div key={key} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-yellow-300 mb-2">{value}</div>
                <div className="text-gray-200 capitalize">{key}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose Nexcart?</h2>
            <p className="text-xl text-gray-600">Experience the best online shopping platform</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2"
              >
                <div className="text-primary-600 mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center">
                <div className={`${benefit.color} w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 text-white shadow-lg`}>
                  {benefit.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-600 text-lg">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      {featuredProducts.length > 0 && (
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Products</h2>
              <p className="text-xl text-gray-600">Discover our top-rated items</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProducts.map((product) => (
                <Link
                  key={product._id}
                  to={`/products/${product._id}`}
                  className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition overflow-hidden group"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={product.images[0]?.url || '/placeholder.png'}
                      alt={product.name}
                      className="w-full h-64 object-cover group-hover:scale-110 transition duration-300"
                    />
                    <div className="absolute top-4 right-4 bg-yellow-400 text-gray-900 px-3 py-1 rounded-full font-semibold flex items-center gap-1">
                      <FiStar className="fill-current" />
                      {product.ratings}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-semibold text-gray-900 mb-2 text-lg truncate">{product.name}</h3>
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-primary-600">{formatPrice(product.price)}</span>
                      <span className="text-sm text-gray-500">{product.numReviews} reviews</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            <div className="text-center mt-12">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 bg-primary-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-primary-700 transition"
              >
                View All Products
                <FiArrowRight />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Seller CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Start Selling Today</h2>
              <p className="text-xl text-gray-100 mb-8">
                Join thousands of successful sellers on Nexcart and grow your business with our powerful platform
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {sellerBenefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <FiCheck className="w-6 h-6 text-green-400 flex-shrink-0" />
                    <span className="text-gray-100">{benefit}</span>
                  </div>
                ))}
              </div>

              <Link
                to="/register"
                className="inline-flex items-center gap-2 bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition shadow-xl"
              >
                Register as Seller
                <FiArrowRight />
              </Link>
            </div>

            <div className="relative">
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="bg-green-500 w-16 h-16 rounded-full flex items-center justify-center">
                      <FiTrendingUp className="w-8 h-8" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold">Increase Sales</div>
                      <div className="text-gray-200">Reach millions of customers</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="bg-blue-500 w-16 h-16 rounded-full flex items-center justify-center">
                      <FiCreditCard className="w-8 h-8" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold">Secure Payments</div>
                      <div className="text-gray-200">Get paid on time, every time</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="bg-purple-500 w-16 h-16 rounded-full flex items-center justify-center">
                      <FiUsers className="w-8 h-8" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold">Seller Community</div>
                      <div className="text-gray-200">Connect with other sellers</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What Our Users Say</h2>
            <p className="text-xl text-gray-600">Join thousands of satisfied customers and sellers</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Sarah Johnson',
                role: 'Buyer',
                comment: 'Amazing platform! Found exactly what I was looking for with great prices and fast delivery.',
                rating: 5
              },
              {
                name: 'Michael Chen',
                role: 'Seller',
                comment: 'Nexcart helped me grow my business 10x. The seller dashboard is incredibly powerful!',
                rating: 5
              },
              {
                name: 'Emily Rodriguez',
                role: 'Buyer',
                comment: 'Love the variety of products and the secure payment system. Highly recommended!',
                rating: 5
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-lg">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <FiStar key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 italic">"{testimonial.comment}"</p>
                <div>
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-500">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-gray-300 mb-8">
            Join Nexcart today and experience the future of online shopping
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="bg-primary-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-primary-700 transition"
            >
              Create Account
            </Link>
            <Link
              to="/products"
              className="bg-white text-gray-900 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition"
            >
              Browse Products
            </Link>
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
      `}</style>
    </div>
  );
};

export default Landing;
