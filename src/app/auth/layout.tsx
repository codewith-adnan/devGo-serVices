import Image from "next/image";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen w-full">
      
      <div className="relative hidden md:flex flex-1">
        <Image
          src="/images/leftsideimage.jpg"  
          alt="Auth Background"
          fill
          className="object-cover w-full h-full"
        />
        <div className="absolute inset-0   bg-[#0d5c63]/70 flex justify-center items-center">
          <Image
            src="/images/logo.png"    
            alt="Logo"
            width={200}
            height={200}
            style={{ filter: "brightness(0) invert(1)"}}/>
        </div>
      </div>

      <div className="flex-1 flex justify-center items-center p-6">
        {children}
      </div>
    </div>
  );
}
