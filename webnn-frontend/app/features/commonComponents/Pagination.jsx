import { Navigate, useNavigate } from "react-router";

const Pagination = ({ nextPage, previousPage, currentPage }) => {
  const navigate = useNavigate();
  const handleNext = () => {
    console.log("next");
    navigate(`/?page=${Number(currentPage) + 1}`);
  };

  const handlePrevious = () => {
    console.log("previous");
    navigate(`/?page=${Number(currentPage) - 1}`);
  };

  console.log("currentPage-->", currentPage);
  return (
    <div className="flex justify-center">
      <div className="flex gap-9 items-center justify-center mb-4 relative">
        <div className="border-blue-500">
          <button
            onClick={handlePrevious}
            className={`text-blue-600 bg-blue-300 px-3 py-1 rounded-l-md  hover:text-blue-800 ${!previousPage ? "cursor-not-allowed opacity-50" : "cursor-pointer"}`}
          >
            prev
          </button>
        </div>
        <div className="w-13 h-13 rounded-full bg-blue-300 absolute text-center text-blue-800 flex items-center justify-center">
          {currentPage}
        </div>
        <div className="border-blue-500">
          <button
            onClick={handleNext}
            className={`text-blue-600 bg-blue-300 px-3 py-1 rounded-r-md hover:text-blue-800 ${!nextPage ? "cursor-not-allowed opacity-50" : "cursor-pointer"}`}
          >
            next
          </button>
        </div>
      </div>
    </div>
  );
};

export default Pagination;
