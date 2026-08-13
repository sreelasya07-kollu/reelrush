import { useEffect, useState } from "react";
import { FALLBACK_POSTER, posterUrl } from "../services/posterUrl";

function PosterImage({ title, className, loading = "eager" }) {
  const primary = posterUrl(title.poster, title.id);
  const named = posterUrl(title.posterFallback, title.id);
  const backup = named !== primary ? named : FALLBACK_POSTER;

  const [src, setSrc] = useState(primary);

  useEffect(() => {
    setSrc(primary);
  }, [primary]);

  return (
    <img
      className={className}
      src={src}
      alt={`${title.title} poster`}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => {
        if (src !== backup) {
          setSrc(backup);
          return;
        }
        if (src !== FALLBACK_POSTER) {
          setSrc(FALLBACK_POSTER);
        }
      }}
    />
  );
}

export default PosterImage;
