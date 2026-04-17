import { useCart } from "~/context/CartContext";
import { deleteIcon } from "~/features/icons/Icons";
import { minusIcon } from "~/features/icons/Icons";
import { plusIcon } from "~/features/icons/Icons";
import { Link } from "react-router";

export default function Cart() {
  const { cartItems, total, removeFromCart, updateQuantity } = useCart();
  const baseUrl = import.meta.env.VITE_BACKEND_API_ROOT_URL;

  return (
    <div className="pt=20 p-8">
      <div className="flex justify-center items-center mt-10">
        <h1 className="text-center text-3xl font-bold mb-6">Your Cart</h1>
      </div>

      {cartItems.length === 0 ? (
        <p className="text-center text-gray-600">Your cart is Empty....</p>
      ) : (
        <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow-md mt-15">
          <table className="w-full table-auto md:table-fixed text-gray-500 border-spacing-y-8">
            <thead>
              <tr className="text-xl">
                <th>Product</th>
                <th>Image</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Tasks</th>
              </tr>
            </thead>
            <tbody>
              {cartItems.map((item) => {
                console.log("image in cart", `${baseUrl}${item.product_image}`);
                return (
                  <tr className="my-4" key={item.id}>
                    <td className="text-center">{item.product_name}</td>
                    <td className="flex justify-center">
                      <img
                        className="h-8 w-10 object-fit"
                        src={`${baseUrl}${item.product_image}`}
                        alt={`${item.product_name}-img`}
                      />
                    </td>
                    <td className="text-center">{item.product_price}</td>
                    <td className="text-center">{item.quantity}</td>
                    <td className="flex justify-center gap-4">
                      <button
                        className="text-sm rounded cursor-pointer"
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                      >
                        {plusIcon()}
                      </button>
                      <button
                        className="text-sm rounded cursor-pointer"
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                      >
                        {minusIcon()}
                      </button>

                      <button
                        className="text-sm  rounded cursor-pointer"
                        onClick={() => removeFromCart(item.id)}
                      >
                        {deleteIcon()}
                      </button>
                    </td>
                  </tr>
                );
              })}
              <tr>
                <td colSpan={5}>
                  <hr className="my-3  border-primary border font-bold" />
                </td>
              </tr>

              <tr className="">
                <td colSpan={4} className="text-end">
                  <h2 className="text-xl font-bold text-gray-400">Total : </h2>
                </td>
                <td>
                  <p className="text-xl text-center font-semibold text-gray-400">
                    Rs.{total}
                  </p>
                </td>
              </tr>
            </tbody>
          </table>
          <div className="flex justify-end mr-4 mt-2">
            <Link
              to="/checkout"
              className="text-primary hover:text-secondary text-lg font-bold"
            >
              {"toCheckout -->"}
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
