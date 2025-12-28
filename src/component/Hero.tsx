import heroBgVideo from "../assets/video/goth-anime-girl-monochrome-moewalls-com.mp4";
import Navbar from "./Navbar";

const Hero = () => {
  return (
    <section className="relative h-screen w-full">
      <video
        src={heroBgVideo}
        className=" absolute inset-0 w-full h-full object-cover"
        autoPlay
        loop
        muted
      />

      {/* TEST USING A DARK OVERLAY */}
      <div className="absolute inset-0 bg-[#070818]/35" />

      {/* NAVBAR COMES WITH POSITIONG ABSOLUTE  and than content */}
      <Navbar />
    </section>
  );
};

export default Hero;
