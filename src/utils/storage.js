export const PROFILE_STORAGE_KEY = "assignment-slider-profiles";
export const MY_PROFILE_KEY = "assignment-slider-my-profile";
export const LIKED_PHOTOS_KEY = "assignment-slider-liked-photos";

const dummyProfiles = [
  {
    id: "user-ria",
    name: "Ria Sharma",
    city: "Delhi",
    bio: "Weekend traveler and coffee photo collector.",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=500&q=80",
    photos: [
      {
        id: "ria-1",
        url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
        caption: "Morning walk near the lake",
      },
      {
        id: "ria-2",
        url: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=80",
        caption: "Road trip view",
      },
      {
        id: "ria-3",
        url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
        caption: "Quiet green valley",
      },
    ],
  },
  {
    id: "user-aman",
    name: "Aman Verma",
    city: "Mumbai",
    bio: "Likes street photography, food, and late night edits.",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=80",
    photos: [
      {
        id: "aman-1",
        url: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80",
        caption: "Small house with warm lights",
      },
      {
        id: "aman-2",
        url: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=1200&q=80",
        caption: "City portrait shoot",
      },
      {
        id: "aman-3",
        url: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80",
        caption: "Friends at work",
      },
    ],
  },
  {
    id: "user-neha",
    name: "Neha Iyer",
    city: "Bengaluru",
    bio: "Design student who saves every nice color combination.",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=500&q=80",
    photos: [
      {
        id: "neha-1",
        url: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=80",
        caption: "Desert evening",
      },
      {
        id: "neha-2",
        url: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=80",
        caption: "Night sky",
      },
      {
        id: "neha-3",
        url: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1200&q=80",
        caption: "Blue water mood",
      },
    ],
  },
];

function canUseStorage() {
  return typeof window !== "undefined" && Boolean(window.localStorage);
}

function readJson(key, fallback) {
  if (!canUseStorage()) return fallback;

  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  if (!canUseStorage()) return;
  localStorage.setItem(key, JSON.stringify(value));
}

export function ensureSeedProfiles() {
  if (!canUseStorage()) return;
  const alreadySaved = localStorage.getItem(PROFILE_STORAGE_KEY);

  if (!alreadySaved) {
    writeJson(PROFILE_STORAGE_KEY, dummyProfiles);
  }
}

export function getOtherProfiles() {
  ensureSeedProfiles();
  return readJson(PROFILE_STORAGE_KEY, dummyProfiles);
}

export function getMyProfile() {
  return readJson(MY_PROFILE_KEY, null);
}

export function saveMyProfile(profile) {
  const oldProfile = getMyProfile();
  const photoList = profile.photos.map((photo, index) => ({
    id: photo.id || `my-photo-${Date.now()}-${index}`,
    url: photo.url,
    caption: photo.caption || `My photo ${index + 1}`,
  }));

  const savedProfile = {
    id: oldProfile?.id || "current-user",
    name: profile.name.trim(),
    city: profile.city.trim(),
    bio: profile.bio.trim(),
    avatar: photoList[0]?.url || "",
    photos: photoList,
    isCurrentUser: true,
  };

  writeJson(MY_PROFILE_KEY, savedProfile);
  return savedProfile;
}

export function getAllProfiles() {
  const myProfile = getMyProfile();
  const otherProfiles = getOtherProfiles();
  return myProfile ? [myProfile, ...otherProfiles] : otherProfiles;
}

export function getLikedPhotoIds() {
  return readJson(LIKED_PHOTOS_KEY, []);
}

export function setLikedPhotoIds(photoIds) {
  writeJson(LIKED_PHOTOS_KEY, photoIds);
}

export function getAllPhotos() {
  return getAllProfiles().flatMap((profile) =>
    profile.photos.map((photo) => ({
      ...photo,
      ownerId: profile.id,
      ownerName: profile.name,
      ownerCity: profile.city,
      ownerAvatar: profile.avatar,
    }))
  );
}

export function getLikedPhotos() {
  const likedIds = getLikedPhotoIds();
  return getAllPhotos().filter((photo) => likedIds.includes(photo.id));
}
