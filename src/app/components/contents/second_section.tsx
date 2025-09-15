import { ReactNode } from "react";
import IconCard from "./icon_card";
import Image from "next/image";

export default function SecondSection() {
    const items: { icon: ReactNode; title: string; content: string }[] = [
        {
            icon: (
                <Image src="/ic_handshake.svg" alt="handshake icon" width={16} height={16}
                    className="w-16 h-16 mb-[16px] mr-[16px]"
                />
            ),
            title: "Kolaborasi Dua Arah",
            content: "Brand bisa mencari kreator, kreator bisa menawarkan jasa dengan sistem yang lebih adil."
        },
        {
            icon: (
                <Image src="/ic_lala_intelligence.svg" alt="handshake icon" width={16} height={16}
                    className="w-16 h-16 mb-[16px] mr-[16px]"
                />
            ),
            title: "LALA Intelligence",
            content: "Temukan kreator yang tepat, atau dapatkan ratecard otomatis dengan bantuan AI."
        },
        {
            icon: (
                <Image src="/ic_secure_transaction.svg" alt="handshake icon" width={16} height={16}
                    className="w-16 h-16 mb-[16px] mr-[16px]"
                />
            ),
            title: "Transaksi Aman",
            content: "Semua kerjasama dijamin aman dengan escrow system dan proof tracking."
        },
    ] as const;

    return (
        <section className="px-8 lg:px-56 mt-20 w-full flex flex-col">
            <h2 className="text-4xl font-semibold">Kenapa Kolala?</h2>
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 items-stretch">
                {items.map((item, idx) => (
                    <IconCard key={idx} icon={item.icon} title={item.title} content={item.content} />
                ))}
            </div>
        </section>
    );
}