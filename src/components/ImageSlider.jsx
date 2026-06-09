import { ChevronLeft, ChevronRight, Heart } from "lucide-react";
import { useEffect, useState } from "react";

export default function ImageSlider({ profile, likedPhotoIds, onToggleLike }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const photos = profile?.photos || [];
  const activePhoto = photos[activeIndex];
  const isLiked = activePhoto ? likedPhotoIds.includes(activePhoto.id) : false;

  useEffect(() => {
    setActiveIndex(0);
  }, [profile?.id]);

  function goBack() {
    setActiveIndex((index) => (index === 0 ? photos.length - 1 : index - 1));
  }

  function goNext() {
    setActiveIndex((index) => (index === photos.length - 1 ? 0 : index + 1));
  }

  if (!profile || !activePhoto) {
    return null;
  }

  return (
    <section className="grid gap-5 lg:grid-cols-[1fr_320px]">
      <div className="overflow-hidden rounded-md border border-zinc-200 bg-white shadow-soft">
        <div className="relative aspect-[4/3] bg-zinc-100 sm:aspect-[16/10]">
          <img
            src={activePhoto.url}
            alt={activePhoto.caption || `${profile.name} photo`}
            className="h-full w-full object-cover"
          />

          <div className="absolute inset-x-0 top-0 flex items-center justify-between p-3">
            <button
              className="icon-button bg-white/90"
              type="button"
              onClick={goBack}
              title="Previous photo"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              className={[
                "inline-flex h-10 w-10 items-center justify-center rounded-md border transition",
                isLiked
                  ? "border-rose-200 bg-rose-600 text-white"
                  : "border-zinc-200 bg-white/90 text-zinc-700 hover:bg-white",
              ].join(" ")}
              type="button"
              onClick={() => onToggleLike(activePhoto.id)}
              title={isLiked ? "Unlike photo" : "Like photo"}
            >
              <Heart size={20} fill={isLiked ? "currentColor" : "none"} />
            </button>
            <button
              className="icon-button bg-white/90"
              type="button"
              onClick={goNext}
              title="Next photo"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-zinc-950">
              {activePhoto.caption || "Untitled photo"}
            </p>
            <p className="text-sm text-zinc-500">
              {activeIndex + 1} of {photos.length}
            </p>
          </div>

          <div className="flex gap-2">
            {photos.map((photo, index) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={[
                  "h-2.5 rounded-full transition",
                  index === activeIndex
                    ? "w-8 bg-zinc-900"
                    : "w-2.5 bg-zinc-300 hover:bg-zinc-400",
                ].join(" ")}
                title={`Show photo ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      <aside className="rounded-md border border-zinc-200 bg-white p-5 shadow-soft">
        <div className="flex items-center gap-3">
          <img
            src={profile.avatar || profile.photos[0]?.url}
            alt={profile.name}
            className="h-14 w-14 rounded-md object-cover"
          />
          <div>
            <h2 className="text-xl font-bold text-zinc-950">{profile.name}</h2>
            <p className="text-sm text-zinc-500">{profile.city}</p>
          </div>
        </div>

        <p className="mt-4 text-sm leading-6 text-zinc-600">{profile.bio}</p>

        <div className="mt-5 grid grid-cols-3 gap-2">
          {photos.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={[
                "aspect-square overflow-hidden rounded-md border bg-zinc-100",
                index === activeIndex ? "border-zinc-900" : "border-zinc-200",
              ].join(" ")}
              title={`Open ${photo.caption}`}
            >
              <img
                src={photo.url}
                alt={photo.caption || "Profile photo"}
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      </aside>
    </section>
  );
}
