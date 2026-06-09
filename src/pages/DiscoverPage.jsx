import { ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo, useState } from "react";
import ImageSlider from "../components/ImageSlider.jsx";
import { getLikedPhotoIds, getOtherProfiles, setLikedPhotoIds } from "../utils/storage.js";

export default function DiscoverPage() {
  const profiles = useMemo(() => getOtherProfiles(), []);
  const [profileIndex, setProfileIndex] = useState(0);
  const [likedPhotoIds, setLikedPhotoIdsState] = useState(getLikedPhotoIds());
  const activeProfile = profiles[profileIndex];

  function changeProfile(direction) {
    setProfileIndex((index) => {
      if (direction === "prev") {
        return index === 0 ? profiles.length - 1 : index - 1;
      }

      return index === profiles.length - 1 ? 0 : index + 1;
    });
  }

  function toggleLike(photoId) {
    const nextLikes = likedPhotoIds.includes(photoId)
      ? likedPhotoIds.filter((id) => id !== photoId)
      : [...likedPhotoIds, photoId];

    setLikedPhotoIdsState(nextLikes);
    setLikedPhotoIds(nextLikes);
  }

  return (
    <div className="grid gap-5">
      <section className="flex flex-col gap-4 rounded-md border border-zinc-200 bg-white p-5 shadow-soft sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-zinc-950">Discover photos</h1>
          <p className="mt-1 text-sm text-zinc-500">
            Slide through user photos and save the ones you like.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            className="icon-button"
            type="button"
            onClick={() => changeProfile("prev")}
            title="Previous user"
          >
            <ChevronLeft size={19} />
          </button>
          <span className="min-w-28 rounded-md bg-zinc-100 px-3 py-2 text-center text-sm font-semibold text-zinc-700">
            {profileIndex + 1} / {profiles.length}
          </span>
          <button
            className="icon-button"
            type="button"
            onClick={() => changeProfile("next")}
            title="Next user"
          >
            <ChevronRight size={19} />
          </button>
        </div>
      </section>

      <div className="grid gap-5 lg:grid-cols-[220px_1fr]">
        <aside className="grid gap-2 lg:block">
          <div className="grid gap-2 rounded-md border border-zinc-200 bg-white p-3 shadow-soft">
            {profiles.map((profile, index) => (
              <button
                key={profile.id}
                type="button"
                onClick={() => setProfileIndex(index)}
                className={[
                  "flex w-full items-center gap-3 rounded-md p-2 text-left transition",
                  index === profileIndex
                    ? "bg-zinc-900 text-white"
                    : "text-zinc-700 hover:bg-zinc-100",
                ].join(" ")}
              >
                <img
                  src={profile.avatar}
                  alt={profile.name}
                  className="h-10 w-10 rounded-md object-cover"
                />
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold">
                    {profile.name}
                  </span>
                  <span
                    className={[
                      "block truncate text-xs",
                      index === profileIndex ? "text-zinc-300" : "text-zinc-500",
                    ].join(" ")}
                  >
                    {profile.city}
                  </span>
                </span>
              </button>
            ))}
          </div>
        </aside>

        <ImageSlider
          profile={activeProfile}
          likedPhotoIds={likedPhotoIds}
          onToggleLike={toggleLike}
        />
      </div>
    </div>
  );
}
