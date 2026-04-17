import { useSearchParams } from "react-router";

const ErrorHandler = () => {
  const [searchParams, setSearchParms] = useSearchParams();
  const msg = searchParams.get("msg");
  return (
    <div className="w-1/2 h-full m-auto">
      <div className="mt-30 flex items-center justify-center bg-gray-100 rounded-lg h-80">
        <div className="flex flex-col gap-4">
          <h1 className="text-5xl font-bold text-blue-950">
            Oops ! An Error Occured
          </h1>
          <h3 className="text-2xl font-bold text-red-600 text-center">{msg}</h3>
        </div>
      </div>
    </div>
  );
};

export default ErrorHandler;
