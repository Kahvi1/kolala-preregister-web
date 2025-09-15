import { RegisterButtonHomePageFourthSection } from "@/components/register_button";
import FifthSection from "./fifth_section";

export default function FourthSection() {
    return (
        <div className="pt-[84.5px] lg:pt-[84.5px] h-[80vh] lg:h-[80vh]">
            <div className="mt-[84.5px] px-8 lg:px-56 h-[70%] flex flex-col items-center justify-center text-center">
                <p className="font-poppins font-semibold text-3xl lg:text-[48px] leading-[120%]">Jadilah yang pertama<br />bergabung di Kolala</p>
                <div className="h-4 lg:h-10" />
                <p className="font-poppins font-[400] text-[#525252] text-base leading-[150%]" >Isi data singkatmu dan dapatkan update
                    <span className="hidden lg:inline"><br /></span>
                    <span className="lg:hidden"> </span>
                    eksklusif saat aplikasi rilis di Play Store.</p>
                <div className="h-10 lg:h-12" />
                <RegisterButtonHomePageFourthSection />
            </div>
            {/* fifth section */}
            {/* <div className="-mx-8" />
            <div className="h-px bg-gray-300 w-full my-4" /> */}
            {/* <FifthSection /> */}
        </div>
    );
}