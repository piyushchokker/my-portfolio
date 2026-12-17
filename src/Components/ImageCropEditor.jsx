import { useState } from "react";
import { Cropper } from "react-advanced-cropper";
import "react-advanced-cropper/dist/style.css";
import { FaCheck, FaTimes } from "react-icons/fa";

export default function ImageCropEditor({ image, onCancel, onSave }) {
  const [cropper, setCropper] = useState(null);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    const canvas = cropper?.getCanvas();
    if (!canvas) return;
    setSaving(true);
    try {
      const blob = await new Promise((resolve, reject) => {
        canvas.toBlob((value) => (value ? resolve(value) : reject(new Error("Could not process image"))), "image/jpeg", 0.9);
      });
      await onSave(blob);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 px-4 pt-[180px] pb-8 sm:px-8 sm:pt-[200px] sm:pb-8 flex items-start justify-center overflow-y-auto">
      <div className="w-full max-w-2xl max-h-[calc(100vh-8rem)] bg-white rounded-xl shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
          <div>
            <h2 className="font-bold text-[#333333]">Edit featured image</h2>
            <p className="text-xs text-gray-500 mt-0.5">Resize the crop box freely from any edge or corner.</p>
          </div>
          <button type="button" onClick={onCancel} className="text-gray-500 hover:text-gray-900" aria-label="Close image editor"><FaTimes /></button>
        </div>

        <div className="bg-[#111827] p-4">
          <div className="h-[min(52vh,420px)] w-full">
            <Cropper
              src={image}
              onChange={setCropper}
              stencilProps={{ movable: true, resizable: true, grid: true }}
              className="h-full w-full"
            />
          </div>
        </div>

        <div className="px-5 py-4 flex items-center justify-between gap-4">
          <p className="text-[11px] text-gray-500">Free-form crop · JPEG output · up to 10 MB source</p>
          <div className="flex gap-3 shrink-0">
            <button type="button" onClick={onCancel} className="px-4 py-2 text-xs font-semibold text-gray-600 border border-gray-300 rounded hover:bg-gray-50">Cancel</button>
            <button type="button" disabled={saving || !cropper} onClick={handleSave} className="btn-accent px-4 py-2 text-xs disabled:opacity-60"><FaCheck /> {saving ? "Uploading..." : "Crop & Upload"}</button>
          </div>
        </div>
      </div>
    </div>
  );
}
