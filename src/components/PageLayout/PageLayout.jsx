import Navbar from "../Navbar/Navbar";
import MusicPlayer from "../MusicPlayer/MusicPlayer";
import FloatingHearts from "../FloatingHearts/FloatingHearts";

function PageLayout({ children }) {

  return (
    <>
      <FloatingHearts />

      <Navbar />

      <MusicPlayer />

      {children}
    </>
  );
}

export default PageLayout;