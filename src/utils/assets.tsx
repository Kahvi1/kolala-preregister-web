import Image from "next/image";

export function IconRightArrow({ className = "" }: { className?: string }) {
    return (
        <Image
            src="/right_arrow_1.svg"
            alt="Right arrow"
            width={16}
            height={16}
            className={`${className}`}
        />
    );
}