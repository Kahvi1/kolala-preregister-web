import {
    HOME_PAGE_FIRST_SECTION_1,
    HOME_PAGE_FIRST_SECTION_2
} from "@/constants/strings";
import Image from "next/image";
import { RegisterButtonHomePageFirstSection } from "@/components/register_button";

export function Mockup() {
    return (
        <div className="w-full flex justify-center relative">
            <Image
                src="/kolala_mockup_combine_1n2.svg"
                alt="mockup1"
                width={1200}
                height={1200}
                className="w-full -top-100 object-contain z-10"
            />
            {/* <div
                className="filter blur-sm absolute bottom-0 left-0 w-full h-72 bg-[linear-gradient(to_bottom,rgba(255,255,255,0)_0%,rgba(255,255,255,0.5)_40%,rgba(255,255,255,1)_80%)] z-11 pointer-events-none"
                aria-hidden="true"
            /> */}
        </div>
    );
}

function Divider({ className = "" }: { className?: string }) {
    return (
        <div className={className} aria-hidden="true" />
    );
}

export default function FirstSection() {

    return (
        <section className="w-full px-8 lg:px-56 pt-14 lg:pt-32 flex flex-col items-center text-center">
            <p className="text-3xl lg:text-7xl font-semibold leading-[120%]">
                {HOME_PAGE_FIRST_SECTION_1[0]} {HOME_PAGE_FIRST_SECTION_1[1]} {HOME_PAGE_FIRST_SECTION_1[2]}
            </p>
            <Divider className="h-6 lg:h-8" />
            <p className="font-poppins text-base lg:text-2xl font-normal text-[#525252] leading-[150%]">
                {HOME_PAGE_FIRST_SECTION_2[0]}
                <span className="hidden lg:inline" aria-hidden="true"><br /></span>
                <span className="lg:hidden" aria-hidden="true"> </span>
                {HOME_PAGE_FIRST_SECTION_2[1]}
            </p>
            <Divider className="h-10 lg:h-14" />
            <RegisterButtonHomePageFirstSection />
            <Divider className="h-6 lg:h-0" />
            {/* <Mockup /> */}
        </section>
    );
}