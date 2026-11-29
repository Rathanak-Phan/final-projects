
import { Link, NavLink, Outlet } from "react-router-dom";
import { FaStore, FaShoppingCart } from "react-icons/fa";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    function updateCartCount() {
      const cart = JSON.parse(localStorage.getItem("cart") || "[]");

      const total = cart.reduce(
        (sum, item) => sum + item.quantity,
        0
      );

      setCartCount(total);
    }

    updateCartCount();

    window.addEventListener("cartUpdated", updateCartCount);

    return () => {
      window.removeEventListener("cartUpdated", updateCartCount);
    };
  }, []);

  const linkClass = ({ isActive }) =>
    isActive
      ? "text-blue-600 font-semibold border-b-2 border-blue-600 pb-1"
      : "text-slate-600 hover:text-blue-600 transition pb-1";

  return (
    <>
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">

          <Link to="/" className="flex items-center gap-2 text-xl font-bold text-slate-900">
            <FaStore className="text-blue-600 text-2xl" />
            <span>LelerStore</span>
          </Link>

          <div className="flex items-center gap-6">
            <NavLink to="/" className={linkClass}>
              Home
            </NavLink>

            <NavLink to="/products" className={linkClass}>
              Products
            </NavLink>

            <NavLink to="/cart" className={linkClass}>
              <span className="relative flex items-center gap-2">
                <FaShoppingCart />
                Cart

                {cartCount > 0 && (
                  <span className="absolute -top-3 -right-3 flex items-center justify-center min-w-5 h-5 px-1 bg-red-500 text-white text-xs font-bold rounded-full">
                    {cartCount}
                  </span>
                )}
              </span>
            </NavLink>

            <NavLink to="/admin/products" className={linkClass}>
              Admin
            </NavLink>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>
    </>
  );
}
