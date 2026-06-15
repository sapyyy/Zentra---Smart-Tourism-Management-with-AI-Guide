import { Upload } from "lucide-react";
import { useRef, useState } from "react";

export default function FileUpload({ name, accept, multiple, label = "Upload files" }) {
  const inputRef = useRef(null);
  const [fileLabel, setFileLabel] = useState("");

  function handleChange(event) {
    const files = Array.from(event.target.files || []);
    if (files.length === 0) {
      setFileLabel("");
      return;
    }
    setFileLabel(
      files.length === 1 ? files[0].name : `${files.length} files selected`,
    );
  }

  return (
    <div className="rounded-xl border border-dashed border-border bg-card p-3">
      <input
        ref={inputRef}
        name={name}
        type="file"
        accept={accept}
        multiple={multiple}
        onChange={handleChange}
        className="sr-only"
      />
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-secondary px-4 text-sm font-medium text-secondary-foreground transition hover:bg-secondary/80"
      >
        <Upload className="h-4 w-4" />
        {label}
      </button>
      {fileLabel && (
        <p className="mt-2 truncate text-center text-xs text-muted-foreground">
          {fileLabel}
        </p>
      )}
    </div>
  );
}
