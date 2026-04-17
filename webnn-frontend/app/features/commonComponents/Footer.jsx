import { Link } from "react-router";

const Footer = () => {
  return (
    <footer className="w-full py-4 text-sm bg-amber-600">
      <div className="flex flex-col items-center">
        <p className="text-white">
          Copyright @2026. All Rights Reserved and designed By {"  "}
        </p>
        <div>
          <Link className="text-white hover:text-blue-800">Rakesh Karki</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
