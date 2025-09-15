import { IconRightArrow } from "@/utils/assets";
import Image from "next/image";

export function RegisterButtonVanilla() {
    return (
        <button
            type="button"
            className="flex flex-row items-center gap-2 px-3 lg:px-4 py-1.5 bg-gray-900 text-white rounded-xl hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-300"
            aria-label="Register"
        >
            <span className="font-medium font-poppins text-sm lg:text-base">Daftar</span>
            <IconRightArrow className="w-[12px] h-[12px] lg:w-[16px] lg:h-[16px]" />
        </button>
    );
}

export function RegisterButtonHomePageFirstSection() {
    return (
        <button
            type="button"
            className="inline-flex items-center gap-4 px-6 py-3 bg-[#247EFF] text-white rounded-xl hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-300"
            aria-label="Register"
        >
            <span className="text-xl font-medium leading-[100%] font-poppins">DAFTAR PRE-REGISTER</span>
            <IconRightArrow className="w-4 h-4" />
        </button>
    );
}

export function RegisterButtonHomePageFourthSection() {
    return (
        <button
            type="button"
            className="inline-flex items-center gap-4 px-6 py-3 bg-[#247EFF] text-white rounded-xl hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-300"
            aria-label="Register"
        >
            <span className="text-xl font-medium leading-[100%] font-poppins">GABUNG SEKARANG - GRATIS!</span>
            <IconRightArrow className="w-4 h-4" />
        </button>
    );
}