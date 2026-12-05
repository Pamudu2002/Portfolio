import "../styles/globals.css";
import "../styles/site.css";
import { useRouter } from "next/router";
import Layout from "../components/site/Layout";

export default function App({ Component, pageProps }) {
  const { pathname } = useRouter();

  // The admin panel has its own layout
  if (pathname.startsWith("/admin")) return <Component {...pageProps} />;

  return (
    <Layout>
      <Component {...pageProps} />
    </Layout>
  );
}
