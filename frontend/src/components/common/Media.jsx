import { Compass } from "lucide-react";
import { useState } from "react";

export default function Media({ images, label, className = "h-52" }) {
  const [failed, setFailed] = useState(false);
  const image = images?.find(Boolean);

  if (image && !failed) {
    return (
      <img
        src={image}
        alt={label}
        onError={() => setFailed(true)}
        className={`${className} w-full object-cover`}
      />
    );
  }

  return (
    <div className={`${className} grid w-full place-items-center bg-gradient-to-br from-primary/10 via-secondary to-accent/10`}>
      <Compass className="h-9 w-9 text-primary" />
    </div>
  );
}
