import { Link } from 'react-router-dom';
import SearchOrder from '../features/order/SearchOrder';
import Username from '../features/user/Username';

function Header() {
  return (
    <header className="text-color-stone-500 flex items-center justify-between border-b-2 border-stone-200 bg-yellow-500 px-4 py-3 font-semibold tracking-widest uppercase sm:px-6">
      <Link to="/" className="space-x-4 font-semibold tracking-widest">
        Fast React Pizza Co.
      </Link>
      <SearchOrder />
      <Username />
    </header>
  );
}

export default Header;
