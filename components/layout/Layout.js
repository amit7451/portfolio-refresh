import Seo from "@/components/seo/Seo";
import TrailNav from "./TrailNav";
import Footer from "./Footer";
import CairnBot from "@/components/cairnbot/CairnBot";
import styles from "./Layout.module.css";

export default function Layout({ children }) {
  return (
    <>
      <Seo />
      <TrailNav />
      <div className={styles.stage}>
        <main id="main-content" className={styles.main}>
          {children}
        </main>
        <Footer />
      </div>
      <CairnBot />
    </>
  );
}
