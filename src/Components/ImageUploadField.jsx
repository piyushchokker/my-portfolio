import { useState } from "react";
import { FaUpload } from "react-icons/fa";
import ImageCropEditor from "./ImageCropEditor";
import { uploadPortfolioImage } from "../lib/storage";

export default function ImageUploadField({ label, value, onChange }) {
  const [source, setSource] = useState(null);
  const [error, setError] = useState("");

  const handleFile = (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    if (!file.type.startsWith("image/") || file.size > 10 * 1024 * 1024) {
      setError("Choose an image file up to 10 MB.");
      return;
    }
    setError("");
    setSource({ url: URL.createObjectURL(file), name: file.name });
  };

  const close = () => {
    if (source?.url) URL.revokeObjectURL(source.url);
    setSource(null);
  };

  const save = async (blob) => {
    try {
      onChange(await uploadPortfolioImage(blob));
      close();
    } catch (uploadError) {
      setError(uploadError.message || "Image upload failed.");
    }
  };

  return (
    <div className="border border-gray-200 rounded p-3 bg-white">
      {source && <ImageCropEditor image={source.url} onCancel={close} onSave={save} />}
      <label className="block text-xs font-semibold text-[#555555] mb-2">{label}</label>
      <input type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={handleFile} className="sr-only" id={`upload-${label.replace(/\W+/g, "-").toLowerCase()}`} />
      <label htmlFor={`upload-${label.replace(/\W+/g, "-").toLowerCase()}`} className="inline-flex items-center gap-2 px-3 py-2 rounded border border-gray-300 text-xs font-semibold text-gray-700 hover:border-[#F15A23] hover:text-[#F15A23] cursor-pointer">
        <FaUpload /> Upload and edit image
      </label>
      {value && <img src={value} alt="Uploaded preview" className="mt-3 h-24 w-40 object-cover rounded border border-gray-200" />}
      {error && <p className="text-xs text-red-600 mt-2">{error}</p>}
    </div>
  );
}
