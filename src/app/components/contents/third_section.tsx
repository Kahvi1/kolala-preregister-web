import IconCard from "./icon_card";
import Image from "next/image";

export default function SecondSection() {
    const items = [
        {
            icon: (
                <Image src="/ic_choose_role.svg" alt="handshake icon" width={16} height={16}
                    className="w-16 h-16 mb-[16px] mr-[16px]"
                />
            ),
            title: "Bagaimana Cara Kerjanya?",
            content: "Daftar sebagai Brand atau Kreator.",
        },
        {
            icon: (
                <Image src="/ic_find_the_right_partner.svg" alt="handshake icon" width={16} height={16}
                    className="w-16 h-16 mb-[16px] mr-[16px]"
                />
            ),
            title: "Temukan Partner Tepat",
            content: "Gunakan filter cerdas & rekomendasi AI.",
        },
        {
            icon: (
                <Image src="/ic_start_collaboration.svg" alt="handshake icon" width={16} height={16}
                    className="w-16 h-16 mb-[16px] mr-[16px]"
                />
            ),
            title: "Mulai Kolaborasi",
            content: "Chat, nego, deal, dan transaksi aman.",
        },
    ] as const;

    return (
        <section className="px-8 lg:px-56 mt-20 w-full flex flex-col">
            <h2 className="text-4xl font-semibold">Bagaimana Cara Kerjanya?</h2>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((item, idx) => (
                    <IconCard key={idx} icon={item.icon} title={item.title} content={item.content} />
                ))}
            </div>
        </section>
    );
}