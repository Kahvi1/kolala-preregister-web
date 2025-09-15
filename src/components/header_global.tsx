import KolalaLogoText from "./kolala_logo_text";
import { RegisterButtonVanilla } from "./register_button";


export default function HeaderGlobal() {
    return (
        <div className="sticky top-0 z-[1000] pt-4 lg:pt-8 pb-2 px-8 lg:px-56 w-full flex items-center justify-between bg-transparent backdrop-blur-sm">
            <KolalaLogoText />
            <RegisterButtonVanilla />
        </div>
    );
}