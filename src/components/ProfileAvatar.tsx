import { useState } from 'react';
import { profile } from '../data/content';

interface ProfileAvatarProps {
  sizeClass: string;
  textClass: string;
  borderClass?: string;
}

export function ProfileAvatar({
  sizeClass,
  textClass,
  borderClass = 'border-4 border-teal-500',
}: ProfileAvatarProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!imgFailed) {
    return (
      <img
        src={profile.photoUrl}
        alt={profile.name}
        onError={() => setImgFailed(true)}
        className={`${sizeClass} rounded-full object-cover ${borderClass} shadow-xl`}
      />
    );
  }

  return (
    <div
      aria-label={profile.name}
      className={`${sizeClass} rounded-full ${borderClass} shadow-xl bg-gradient-to-br from-teal-600 via-teal-700 to-neutral-900 flex items-center justify-center select-none`}
    >
      <span className={`${textClass} font-bold tracking-wider text-white`}>
        {profile.initials}
      </span>
    </div>
  );
}
