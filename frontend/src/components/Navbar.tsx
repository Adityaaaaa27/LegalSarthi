import { Link } from "react-router-dom";
import { Scale } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="nav-dark px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <Scale className="h-7 w-7" />
          <span className="text-xl font-bold tracking-wide">LegalSarthi</span>
        </Link>
        <div className="flex items-center gap-6">
          <Link to="/" className="text-sm hover:opacity-80 transition-opacity">Home</Link>
          <Link to="/login" className="text-sm bg-brown-primary px-5 py-2 rounded-md hover:opacity-90 transition-opacity font-medium">
            Login
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
