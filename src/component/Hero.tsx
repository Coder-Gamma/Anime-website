import heroBgVideo from "../assets/video/goth-anime-girl-monochrome-moewalls-com.mp4";
import Navbar from "./Navbar";
import { Search, Sparkles } from "lucide-react";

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

      {/* NAVBAR  */}
      <Navbar />

      {/* CONTENT HAITW; */}

      <div className="absolute left-4 bottom-36 max-w-xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-Badge/10 border-blue-100 text-accent text-xs font-bold uppercase tracking-wider mb-6">
          <Sparkles size={14} />
          <span>Anime Reimagined in the dark</span>
        </div>
        <h1 className="text-heading text-5xl uppercase font-headings">
          Experiance the Best anime streaming platform
        </h1>
      </div>

      {/* SEARCH FIELD */}

      <div className="absolute left-4 bottom-14 ">
        <div className="w-md">
          <div className=" w-full flex relative ">
            <input
              type="text"
              placeholder="Search Anime..."
              className="w-full rounded-lg bg-surface text-heading  focus:ring focus:ring-accent px-4 py-2 outline-none  "
            />
            <Search strokeWidth={1.5} className=" text-heading hover:cursor-pointer absolute right-2 top-1/2 -translate-y-1/2" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
