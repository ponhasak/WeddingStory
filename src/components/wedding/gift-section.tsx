import Image from "next/image";
import { QrCode } from "lucide-react";
import type { SiteQRCode } from "@/types";

interface GiftSectionProps {
  qrCodes: SiteQRCode[] | undefined;
  colors: {
    primary: string;
    background: string;
    text: string;
  };
}

export function GiftSection({ qrCodes, colors }: GiftSectionProps) {
  if (!qrCodes || qrCodes.length === 0) return null;

  return (
    <section className="py-24 px-6 lg:px-8 select-none" style={{ backgroundColor: colors.background, color: colors.text }}>
      <div className="max-w-4xl mx-auto space-y-12 text-center">
        <h2 className="text-3xl md:text-5xl font-bold font-playfair tracking-tight" style={{ color: colors.primary }}>
          Wedding Blessings
        </h2>
        <p className="text-muted-foreground font-light max-w-sm mx-auto text-sm">
          For friends and family who wish to send digital envelopes or wedding blessings.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 pt-4 max-w-3xl mx-auto justify-center">
          {qrCodes.map((qr) => (
            <div
              key={qr.id}
              className="bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 p-6 rounded-2xl shadow-sm space-y-4 hover:shadow-md transition duration-200"
            >
              <div className="space-y-0.5">
                <h4 className="font-bold font-playfair text-lg text-foreground leading-tight">
                  {qr.bank_name}
                </h4>
                <p className="text-[10px] text-amber-700/80 dark:text-amber-400 font-bold uppercase tracking-wider">
                  {qr.account_name}
                </p>
                <p className="text-xs text-zinc-500 font-medium">
                  {qr.account_number}
                </p>
              </div>

              {/* QR Image Slot */}
              <div className="relative aspect-square w-36 mx-auto rounded-xl border border-zinc-100 dark:border-zinc-800 bg-zinc-50 overflow-hidden flex items-center justify-center">
                <Image
                  src={qr.qr_image_url}
                  alt={`${qr.bank_name} QR Code`}
                  fill
                  sizes="150px"
                  className="object-contain p-2"
                  unoptimized
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export default GiftSection;
