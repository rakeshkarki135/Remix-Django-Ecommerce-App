import { Link } from "react-router";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router";
import { useLoaderData } from "react-router";
import { redirect } from "react-router";
import { Navigate } from "react-router";

import axios from "axios";
import { debounce } from "~/utils/tools";
import Pagination from "~/features/commonComponents/Pagination";

export async function loader({ request }) {
  try {
    const params = new URL(request.url).searchParams;
    const currentPage = Number(params.get("page")) || 1;
    params.set("page", currentPage);

    const response = await axios.get(
      `${import.meta.env.VITE_BACKEND_API_URL}/store/product/`,
      {
        params: params,
        headers: {
          "ngrok-skip-browser-warning": 1,
        },
      },
    );

    if (response?.status === 200) {
      const { results, next, previous } = response?.data;

      return {
        data: results || [],
        currentPage: currentPage,
        nextPage: next ? true : false,
        previousPage: previous ? true : false,
      };
    }
    return { data: [] };
  } catch (error) {
    if (error?.response) {
      throw redirect(
        `/error/?msg=${error?.response?.statusText || "Failed to Fetch Data"}`,
      );
    }
  }
}

export default function Index() {
  const navigate = useNavigate();
  const { data, currentPage, nextPage, previousPage } = useLoaderData();

  const [searchValue, setSearchValue] = useState("");

  const productData = useMemo(() => {
    return data.map((item) => {
      const { image, ...remItem } = item;
      return {
        ...remItem,
        image: image.startsWith("http")
          ? image.replace("http", "https")
          : image,
      };
    });
  }, [data]);

  const debouncedNavigate = useMemo(() => {
    return debounce((value) => {
      if (value) {
        navigate(`/?search=${encodeURIComponent(value)}&page=1`);
      } else {
        navigate("/");
      }
    }, 500);
  }, [navigate]);

  const handleSearch = (event) => {
    const value = event.target.value;
    setSearchValue(value);
    debouncedNavigate(value);
  };

  useEffect(() => {
    return () => {
      debouncedNavigate.cancel();
    };
  }, [debouncedNavigate]);

  return (
    <>
      <h1 className="text-red-600 text-center text-3xl mt-15">All Products</h1>

      <div className="h-full w-2/3 m-auto my-9 overflow-auto">
        <div className="w-full flex justify-end my-4">
          <input
            type="text"
            value={searchValue}
            onChange={handleSearch}
            className="border border-gray-300 rounded-2xl p-4 text-md h-10 focus:ring-2 focus:ring-red-700 focus:outline-none mr-2"
            placeholder="Search Product ..."
          />
          <div></div>
        </div>
        <div className="flex items-start justify-center gap-6 flex-wrap">
          {productData.map((item) => {
            return (
              <Link
                key={item.id}
                to={`/product-detail/${item.id}`}
                state={{ item: item }}
              >
                <ProductCard
                  title={item.name}
                  price={item.price}
                  image={item.image}
                  description={item.description}
                  // discountedPrice={item.discountedPrice}
                />
              </Link>
            );
          })}
        </div>
      </div>

      <Pagination
        currentPage={currentPage}
        nextPage={nextPage}
        previousPage={previousPage}
      />
    </>
  );
}

export const ProductCard = ({
  title,
  description,
  image,
  price,
  discountedPrice,
}) => {
  return (
    <>
      <div className="min-w-sm max-h-96 bg-white rounded-lg overflow-hidden shadow-md hover:shadow-2xl transition duration-800 ease-in-out">
        <div className="flex flex-col justify-center gap-4 mb-5">
          <div className="max-h-1/2">
            <img
              className="h-45 w-full object-contain mt-2"
              src={image}
              alt={`${title}-img`}
              onError={(e) => {
                console.log("Failed image url", e.target.src);
              }}
            />
          </div>
          <div className="flex flex-col gap-7 px-8">
            <div className="flex flex-col">
              <div className="font-bold text-xl mb-2">{title}</div>
              <p className="text-gray-500 text-sm">{description}</p>
            </div>
            <div className="flex items-center justify-between gap-4">
              <div className="text-xl">
                {discountedPrice ? (
                  <p className="flex gap-4 font-bold text-green-600">
                    <span className="line-through text-red-600">
                      Rs.{price}
                    </span>
                    Rs.{discountedPrice}
                  </p>
                ) : (
                  <p className="font-bold text-green-600">Rs.{price}</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
