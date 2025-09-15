import HeaderGlobal from "@/components/header_global";
import FirstSection, { Mockup } from "./components/contents/first_section";
import SecondSection from "./components/contents/second_section";
import ThirdSection from "./components/contents/third_section";
import FourthSection from "./components/contents/fourth_section";
import FifthSection from "./components/contents/fifth_section";


export default function Home() {
  return (
    // top-level wrapper to create a stacking context for decorations
    <div>
      <div className="relative">
        <HeaderGlobal />
        {/* decorative background circles (behind content) */}
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          {/* right blue glow */}
          <div
            className="absolute top-0 lg:-top-50 -right-50 lg:-right-200 w-100 h-100 lg:w-350 lg:h-350 rounded-full blur-3xl z-0"
            style={{
              background:
                "radial-gradient(circle at center, rgba(36,126,255,0.4) 0%, rgba(36,126,255,0.2) 60%, rgba(36,126,255,0.18) 100%)",
            }}
          />
          {/* left bigger, softer blue glow */}
          <div
            className="absolute top-75 lg:top-100 -left-50 md:-left-300 w-100 lg:w-400 h-100 lg:h-400 rounded-full blur-3xl z-0"
            style={{
              background:
                "radial-gradient(circle at center, rgba(36,126,255,0.6) 0%, rgba(36,126,255,0.2) 60%, rgba(36,126,255,0.18) 100%)",
            }}
          />

          {/* Bottom Circle */}
          {/* right blue glow */}
          <div
            className="absolute bottom-60 md:bottom-100 -right-80 md:-right-200 w-125 md:w-275 h-90 md:h-170 rounded-full blur-3xl z-0"
            style={{
              background:
                "radial-gradient(circle at center, rgba(36,126,255,0.3) 0%, rgba(36,126,255,0.2) 60%, rgba(36,126,255,0) 100%)",
            }}
          />
          {/* left bigger, softer blue glow */}
          <div
            className="absolute bottom-20 md:bottom-25 -left-50 md:-left-100 w-100 md:w-250 h-75 md:h-180 rounded-full blur-3xl z-0"
            style={{
              background:
                "radial-gradient(circle at center, rgba(36,126,255,0.3) 0%, rgba(36,126,255,0.2) 60%, rgba(36,126,255,0) 100%)",
            }}
          />

          {/* <div
            className="absolute bottom-0 -left-0 w-250 h-180 rounded-full blur-3xl z-0"
            style={{
              background:
                "radial-gradient(circle at center, rgba(36,126,255,1) 0%, rgba(36,126,255,0.5) 60%, rgba(36,126,255,0) 100%)",
            }}
          /> */}
        </div>

        {/* page content above decorations */}
        {/* px-8 lg:px-56 */}
        <div className="relative z-10">
          <FirstSection />
          <Mockup />
          <div className="h-12" />
          <SecondSection />
          <ThirdSection />
          <FourthSection />
        </div>
      </div>
      <div className="-mx-8" />
      <div className="h-px bg-gray-300 w-full my-4" />
      <FifthSection />
    </div>
  );
}
