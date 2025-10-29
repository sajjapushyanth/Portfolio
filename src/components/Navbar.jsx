import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Navbar() {
  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="flex justify-center items-center gap-8 p-4 bg-gradient-to-r from-blue-100 to-blue-200 shadow-md sticky top-0 z-50">
      {navItems.map((item, index) => (
        <motion.div
          key={item.name}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1, duration: 0.4 }}
        >
          <Link
            to={item.path}
        className="relative text-blue-800 font-semibold px-4 py-2 rounded-xl bg-white/70 hover:bg-blue-500 hover:text-white shadow-sm transition-all duration-300 ease-in-out transform hover:scale-105"
          >
            {item.name}
            <span className="absolute left-1/2 bottom-0 w-0 h-[2px] bg-blue-600 transition-all duration-300 ease-in-out transform -translate-x-1/2 hover:w-full" />
          </Link>
        </motion.div>
      ))}
    </nav>
  );
}

