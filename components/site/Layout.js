import Nav from "./Nav";
import Contact from "./Contact";

export default function Layout({ children }) {
  return (
    <div className="site">
      <a className="skip" href="#top">
        Skip to content
      </a>
      <Nav />
      <main id="top">{children}</main>
      <Contact />
    </div>
  );
}
