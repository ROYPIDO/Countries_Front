import { Link } from "react-router-dom";

export function Header() {
  return (
    <header className="header">
      <h1>Discover the World's Nations</h1>
      <Link to="/">Countries</Link>
    </header>
  );
}
