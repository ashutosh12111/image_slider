import { Heart, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import EmptyState from "../components/EmptyState.jsx";
import { getLikedPhotoIds, getLikedPhotos, setLikedPhotoIds } from "../utils/storage.js";
import { useState } from "react";

export default function LikedPage() {
  const [likedPhotoIds, setLikedPhotoIdsState] = useState(getLikedPhotoIds());
  const likedPhotos = getLikedPhotos().filter((photo) =>
    likedPhotoIds.includes(photo.id)
  );

  function unlikePhoto(photoId) {
    const nextLikes = likedPhotoIds.filter((id) => id !== photoId);
    setLikedPhotoIdsState(nextLikes);
    setLikedPhotoIds(nextLikes);
  }

  if (likedPhotos.length === 0) {
    return (
      <EmptyState
        title="No liked photos yet"
        text="Go to Discover and press the heart button on any photo you want to save."
        action={
          <Link className="primary-button" to="/discover">
            <Heart size={17} />
            Start liking
          </Link>
        }
      />
    );
  }

  return (
    <div className="grid gap-5">
      <section className="rounded-md border border-zinc-200 bg-white p-5 shadow-soft">
        <h1 className="text-2xl font-bold text-zinc-950">Liked photos</h1>
        <p className="mt-1 text-sm text-zinc-500">
          Photos stay here until you unlike them.
        </p>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {likedPhotos.map((photo) => (
          <article
            key={photo.id}
            className="overflow-hidden rounded-md border border-zinc-200 bg-white shadow-soft"
          >
            <div className="aspect-[4/3] bg-zinc-100">
              <img
                src={photo.url}
                alt={photo.caption}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex items-start justify-between gap-3 p-4">
              <div>
                <p className="text-sm font-semibold text-zinc-950">
                  {photo.caption}
                </p>
                <p className="mt-1 text-sm text-zinc-500">
                  {photo.ownerName} - {photo.ownerCity}
                </p>
              </div>

              <button
                className="danger-button px-2"
                type="button"
                onClick={() => unlikePhoto(photo.id)}
                title="Unlike photo"
              >
                <Trash2 size={17} />
              </button>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
