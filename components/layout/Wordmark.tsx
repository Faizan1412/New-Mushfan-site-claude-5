import Image from "next/image";
import logo from "@/app/icon.png";

export function Wordmark() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <Image src={logo} alt="" width={40} height={40} loading="eager" className="h-10 w-10 rounded-[10px]" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-xl font-extrabold tracking-[-0.03em]">Mushfan</span>
        <span className="mt-1 text-[0.75rem] font-semibold opacity-75">Digital Studio</span>
      </span>
    </span>
  );
}
