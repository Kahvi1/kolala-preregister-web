import Image from 'next/image';

export default function KolalaLogoText() {
    return (
        <div className='flex flex-row items-center justify-start gap-2'>
            <Image src="/ic_kolala.svg" alt="Kolala logo" width={70} height={70} />
            <h1 className="logo-text mt-2.5">Kolala</h1>
        </div>
    );
}