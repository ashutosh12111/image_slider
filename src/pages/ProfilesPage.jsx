import { Heart } from "lucide-react";
import { useState } from "react";
import { getLikedPhotoIds, getOtherProfiles, setLikedPhotoIds } from "../utils/storage.js";

export default function ProfilesPage() {
  const profiles = getOtherProfiles();
  const [likedPhotoIds, setLikedPhotoIdsState] = useState(getLikedPhotoIds());

  function toggleLike(photoId) {
    const nextLikes = likedPhotoIds.includes(photoId)
      ? likedPhotoIds.filter((id) => id !== photoId)
      : [...likedPhotoIds, photoId];

    setLikedPhotoIdsState(nextLikes);
    setLikedPhotoIds(nextLikes);
  }

  return (
    <div className="grid gap-5">
      <section className="rounded-md border border-zinc-200 bg-white p-5 shadow-soft">
        <h1 className="text-2xl font-bold text-zinc-950">Other user profiles</h1>
        <p className="mt-1 text-sm text-zinc-500">
          See the dummy users and their saved image URLs.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {profiles.map((profile) => (
          <article
            key={profile.id}
            className="overflow-hidden rounded-md border border-zinc-200 bg-white shadow-soft"
          >
            <div className="flex items-center gap-3 border-b border-zinc-100 p-4">
              <img
                src={profile.avatar}
                alt={profile.name}
                className="h-12 w-12 rounded-md object-cover"
              />
              <div>
                <h2 className="text-lg font-bold text-zinc-950">{profile.name}</h2>
                <p className="text-sm text-zinc-500">{profile.city}</p>
              </div>
            </div>

            <p className="px-4 pt-4 text-sm leading-6 text-zinc-600">
              {profile.bio}
            </p>

            <div className="grid grid-cols-3 gap-2 p-4">
              {profile.photos.map((photo) => {
                const isLiked = likedPhotoIds.includes(photo.id);

                return (
                  <div
                    key={photo.id}
                    className="relative aspect-square overflow-hidden rounded-md bg-zinc-100"
                  >
                    <img
                      src={photo.url}
                      alt={photo.caption}
                      className="h-full w-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => toggleLike(photo.id)}
                      className={[
                        "absolute right-2 top-2 inline-flex h-8 w-8 items-center justify-center rounded-md border transition",
                        isLiked
                          ? "border-rose-200 bg-rose-600 text-white"
                          : "border-white/70 bg-white/90 text-zinc-700 hover:bg-white",
                      ].join(" ")}
                      title={isLiked ? "Unlike photo" : "Like photo"}
                    >
                      <Heart size={16} fill={isLiked ? "currentColor" : "none"} />
                    </button>
                  </div>
                );
              })}
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
