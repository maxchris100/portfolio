import { Outlet } from "react-router-dom";
import Footer from "./Footer";
import { FaInstagram, FaLinkedinIn, FaSearch } from "react-icons/fa";
import logo from "./assets/react.svg";


export default function App() {
  return (
    <>

      {/* Header Section */}
      <header className="bg-blue-600 text-white py-4">
        <div className="container mx-auto flex ">
          <a href="/">
            <div className="text font-semibold flex">
              Home Maximillian Christian
            </div>
          </a>
          <a href="/portfolio" className="ml-auto flex space-x-4">
            <div className="text font-semibold flex">
              Portfolio
            </div>
          </a>
          <a href="/cv" className="pl-4 flex space-x-4">
            <div className="text font-semibold flex">
              CV
            </div>
          </a>
          <div className="pl-4 flex space-x-4 text-gray-300">
            <a href="https://www.linkedin.com/in/christian-maximillian-20ba05207/" target="_blank" className="hover:text-white content-center"><FaInstagram /></a>
            <a href="https://www.linkedin.com/in/christian-maximillian-20ba05207/" target="_blank" className="hover:text-white content-center"><FaLinkedinIn /></a>
          </div>

        </div>

      </header>
      <Outlet />
      <Footer />
    </>
  );
}