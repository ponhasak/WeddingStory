"use client";

import { useState } from "react";
import { useBuilderStore } from "@/store/builder-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Trash2, Plus, QrCode } from "lucide-react";
import { toast } from "sonner";

export function GiftEditor() {
  const { siteData, addQRCode, removeQRCode } = useBuilderStore();
  const [bankName, setBankName] = useState("ABA Bank");
  const [accName, setAccName] = useState("");
  const [accNumber, setAccNumber] = useState("");
  const [qrUrl, setQrUrl] = useState("");

  if (!siteData) return null;

  const handleAdd = () => {
    if (!accName.trim() || !accNumber.trim() || !qrUrl.trim()) {
      toast.error("Please fill in account details and QR Image URL.");
      return;
    }

    addQRCode({
      id: Math.random().toString(36).substring(2, 9),
      site_id: siteData.id,
      bank_name: bankName,
      account_name: accName.trim(),
      account_number: accNumber.trim(),
      qr_image_url: qrUrl.trim(),
      sort_order: (siteData.qr_codes?.length || 0) + 1,
      created_at: new Date().toISOString(),
    });

    setAccName("");
    setAccNumber("");
    setQrUrl("");
    toast.success("Bank gift QR added!");
  };

  return (
    <div className="space-y-6 select-none">
      <div className="space-y-1">
        <h3 className="text-base font-semibold text-white">Gifts QR Codes</h3>
        <p className="text-xs text-zinc-400 font-light">
          Set up Cambodian bank QR codes for guests to scan and send digital envelopes.
        </p>
      </div>

      {/* Add Form */}
      <div className="space-y-3.5 p-4 bg-zinc-900 border border-zinc-800 rounded-xl">
        <div className="space-y-1.5">
          <Label className="text-[11px] text-zinc-300 font-medium">Bank Name</Label>
          <Select value={bankName} onValueChange={(val) => setBankName(val || "")}>
            <SelectTrigger className="bg-zinc-950 border-zinc-800 text-xs text-white">
              <SelectValue placeholder="Select bank" />
            </SelectTrigger>
            <SelectContent className="bg-zinc-900 border-zinc-800 text-white">
              <SelectItem value="ABA Bank">ABA Bank</SelectItem>
              <SelectItem value="Acleda Bank">Acleda Bank</SelectItem>
              <SelectItem value="Wing Bank">Wing Bank</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="acc-name" className="text-[11px] text-zinc-300 font-medium">Account Name</Label>
          <Input
            id="acc-name"
            type="text"
            placeholder="SOPHANY KHMER"
            value={accName}
            onChange={(e) => setAccName(e.target.value)}
            className="bg-zinc-950 border-zinc-800 text-xs rounded-lg py-4 text-white uppercase"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="acc-num" className="text-[11px] text-zinc-300 font-medium">Account Number</Label>
          <Input
            id="acc-num"
            type="text"
            placeholder="000 123 456"
            value={accNumber}
            onChange={(e) => setAccNumber(e.target.value)}
            className="bg-zinc-950 border-zinc-800 text-xs rounded-lg py-4 text-white"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="qr-img" className="text-[11px] text-zinc-300 font-medium">QR Image URL</Label>
          <Input
            id="qr-img"
            type="text"
            placeholder="https://example.com/aba-qr.png"
            value={qrUrl}
            onChange={(e) => setQrUrl(e.target.value)}
            className="bg-zinc-950 border-zinc-800 text-xs rounded-lg py-4 text-white"
          />
        </div>

        <Button onClick={handleAdd} size="sm" className="w-full bg-amber-600 hover:bg-amber-700 text-white font-semibold mt-1">
          <Plus className="h-4 w-4 mr-1.5" /> Add Gift Option
        </Button>
      </div>

      {/* QR List */}
      <div className="space-y-3">
        <h4 className="text-xs font-semibold text-zinc-400">Current QRs ({siteData.qr_codes?.length || 0})</h4>
        
        {(!siteData.qr_codes || siteData.qr_codes.length === 0) ? (
          <div className="text-center py-8 border border-dashed border-zinc-800 rounded-xl text-zinc-500 font-light text-xs">
            No bank QR codes configured.
          </div>
        ) : (
          <div className="space-y-3">
            {siteData.qr_codes.map((qr) => (
              <div key={qr.id} className="p-3 bg-zinc-900 border border-zinc-800 rounded-lg flex items-center justify-between gap-4">
                <div className="space-y-0.5 text-xs">
                  <h4 className="font-bold text-white text-sm">{qr.bank_name}</h4>
                  <p className="text-zinc-400 font-light truncate max-w-[160px]">{qr.account_name}</p>
                  <p className="text-zinc-500 font-light">{qr.account_number}</p>
                </div>
                <button
                  onClick={() => removeQRCode(qr.id)}
                  className="text-zinc-500 hover:text-red-400 transition p-1"
                  title="Delete QR"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
