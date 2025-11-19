import { User, Menu } from 'lucide-react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center space-x-2">
          <div className="text-2xl font-bold">
            <span className="text-cinema-purple">REEL</span>
            <span className="text-muted-foreground text-sm ml-1">CINEMAS</span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center space-x-8">
          <Link to="/" className="text-sm font-medium hover:text-cinema-purple transition-colors">
            SHOWTIMES
          </Link>
          <Link to="/" className="text-sm font-medium hover:text-cinema-purple transition-colors">
            EXPERIENCES
          </Link>
          <Link to="/" className="text-sm font-medium hover:text-cinema-purple transition-colors">
            OFFERS
          </Link>
          <Link to="/" className="text-sm font-medium hover:text-cinema-purple transition-colors">
            FOOD
          </Link>
          <Link to="/" className="text-sm font-medium hover:text-cinema-purple transition-colors">
            LOCATIONS
          </Link>
        </nav>

        <div className="flex items-center space-x-4">
          <button className="p-2 hover:bg-accent rounded-full transition-colors">
            <User className="h-5 w-5" />
          </button>
          <button className="p-2 hover:bg-accent rounded-full transition-colors md:hidden">
            <Menu className="h-5 w-5" />
          </button>
          <div className="hidden md:flex items-center space-x-2 text-sm font-medium">
            <span className="text-muted-foreground">UAE</span>
            <div className="w-6 h-6 rounded-full bg-gradient-to-r from-red-500 via-white to-green-500"></div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
