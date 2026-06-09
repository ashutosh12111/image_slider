import { Link } from "react-router-dom";
import { ImagePlus, Link as LinkIcon, Save, Trash2, Upload } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { readImageFiles } from "../utils/files.js";
import { getMyProfile, saveMyProfile } from "../utils/storage.js";

const emptyProfile = {
  name: "",
  city: "",
  bio: "",
  photos: [],
};

export default function ProfilePage() {
  const [profile, setProfile] = useState(emptyProfile);
  const [imageUrl, setImageUrl] = useState("");
  const [message, setMessage] = useState("");
  const canSave = useMemo(
    () => profile.name.trim() && profile.city.trim() && profile.photos.length > 0,
    [profile]
  );

  useEffect(() => {
    const savedProfile = getMyProfile();
    if (savedProfile) {
      setProfile(savedProfile);
    }
  }, []);

  function updateField(field, value) {
    setProfile((current) => ({ ...current, [field]: value }));
  }

  async function handleFiles(event) {
    const photos = await readImageFiles(event.target.files);
    setProfile((current) => ({
      ...current,
      photos: [...current.photos, ...photos],
    }));
    event.target.value = "";
  }

  function addPhotoUrl() {
    const cleanUrl = imageUrl.trim();
    if (!cleanUrl) return;

    setProfile((current) => ({
      ...current,
      photos: [
        ...current.photos,
        {
          id: `url-${Date.now()}`,
          url: cleanUrl,
          caption: "Added by URL",
        },
      ],
    }));
    setImageUrl("");
  }

  function removePhoto(photoId) {
    setProfile((current) => ({
      ...current,
      photos: current.photos.filter((photo) => photo.id !== photoId),
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!canSave) return;

    saveMyProfile(profile);
    setMessage("Profile saved in localStorage.");
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
      <section className="rounded-md border border-zinc-200 bg-white p-5 shadow-soft">
        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-zinc-950">Create profile</h1>
            <p className="mt-1 text-sm text-zinc-500">
              Add your details and upload a few profile photos.
            </p>
          </div>
          <Link className="secondary-button" to="/discover">
            <ImagePlus size={17} />
            Browse
          </Link>
        </div>

        <form className="grid gap-5" onSubmit={handleSubmit}>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2">
              <span className="field-label">Name</span>
              <input
                className="field-input"
                value={profile.name}
                onChange={(event) => updateField("name", event.target.value)}
                placeholder="Enter your name"
              />
            </label>

            <label className="grid gap-2">
              <span className="field-label">City</span>
              <input
                className="field-input"
                value={profile.city}
                onChange={(event) => updateField("city", event.target.value)}
                placeholder="Enter your city"
              />
            </label>
          </div>

          <label className="grid gap-2">
            <span className="field-label">Bio</span>
            <textarea
              className="field-input min-h-28 resize-y"
              value={profile.bio}
              onChange={(event) => updateField("bio", event.target.value)}
              placeholder="Write something small about yourself"
            />
          </label>

          <div className="grid gap-3">
            <span className="field-label">Profile photos</span>
            <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
              <label className="secondary-button cursor-pointer">
                <Upload size={17} />
                Upload photos
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  className="sr-only"
                  onChange={handleFiles}
                />
              </label>

              <div className="flex gap-2">
                <input
                  className="field-input"
                  value={imageUrl}
                  onChange={(event) => setImageUrl(event.target.value)}
                  placeholder="Paste image URL"
                />
                <button
                  className="icon-button"
                  type="button"
                  onClick={addPhotoUrl}
                  title="Add photo URL"
                >
                  <LinkIcon size={18} />
                </button>
              </div>
            </div>

            {profile.photos.length > 0 ? (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {profile.photos.map((photo) => (
                  <div
                    key={photo.id}
                    className="group overflow-hidden rounded-md border border-zinc-200 bg-zinc-50"
                  >
                    <div className="aspect-square">
                      <img
                        src={photo.url}
                        alt={photo.caption}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex items-center justify-between gap-2 p-2">
                      <p className="truncate text-xs font-medium text-zinc-600">
                        {photo.caption}
                      </p>
                      <button
                        type="button"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-md text-zinc-500 hover:bg-rose-50 hover:text-rose-700"
                        onClick={() => removePhoto(photo.id)}
                        title="Remove photo"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-md border border-dashed border-zinc-300 bg-zinc-50 p-6 text-center text-sm text-zinc-500">
                No photos added yet.
              </div>
            )}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <button className="primary-button" type="submit" disabled={!canSave}>
              <Save size={17} />
              Save profile
            </button>
            {message ? (
              <p className="text-sm font-medium text-emerald-700">{message}</p>
            ) : null}
          </div>
        </form>
      </section>

      <aside className="rounded-md border border-zinc-200 bg-white p-5 shadow-soft">
        <h2 className="text-lg font-bold text-zinc-950">Preview</h2>
        <div className="mt-4 overflow-hidden rounded-md border border-zinc-200 bg-zinc-50">
          <div className="aspect-[4/3]">
            {profile.photos[0]?.url ? (
              <img
                src={profile.photos[0].url}
                alt="Profile preview"
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-zinc-500">
                Add first photo
              </div>
            )}
          </div>
          <div className="p-4">
            <p className="text-xl font-bold text-zinc-950">
              {profile.name || "Your name"}
            </p>
            <p className="text-sm text-zinc-500">{profile.city || "Your city"}</p>
            <p className="mt-3 text-sm leading-6 text-zinc-600">
              {profile.bio || "Your short bio will show here."}
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}
