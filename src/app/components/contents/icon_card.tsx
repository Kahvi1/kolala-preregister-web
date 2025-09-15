import type { ReactNode } from "react";

export type IconCardProps = {
    icon: ReactNode;
    title?: string;
    content?: string;
    className?: string;
};

export default function IconCard({ icon, title, content, className = "" }: IconCardProps) {

    return (
        <div className={["flex-1 h-full", className].filter(Boolean).join(" ")}>
            <div className="flex flex-col h-full p-[38px] bg-[#F5F5F7] rounded-3xl">
                {icon}
                <div className="h-4" />
                <p className="font-poppins font-semibold leading-[150%] text-2xl">{title}</p>
                <p className="font-poppins font-[400] text-[#525252]" >{content}</p>
            </div>
        </div>
    );
}
