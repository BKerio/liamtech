import type { Photo } from "@/lib/content";

/** The attribution Creative Commons licences ask for, shown with the photo. */
export default function PhotoCredit({ photo }: { photo: Photo }) {
  return (
    <figcaption className="photo-credit">
      Photo:{" "}
      <a href={photo.source} target="_blank" rel="noreferrer">
        {photo.artist}
      </a>
      ,{" "}
      <a href={photo.licenseUrl} target="_blank" rel="noreferrer">
        {photo.license}
      </a>
    </figcaption>
  );
}
