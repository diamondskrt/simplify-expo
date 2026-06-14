enum PROFILE_AVATAR_URL_ACTION {
  UPLOAD = 'upload',
  REMOVE = 'remove',
}

const profileAvatarEditItems = [
  {
    label: 'Upload a new photo',
    value: PROFILE_AVATAR_URL_ACTION.UPLOAD,
  },
  {
    label: 'Remove photo',
    value: PROFILE_AVATAR_URL_ACTION.REMOVE,
  },
];

export { profileAvatarEditItems, PROFILE_AVATAR_URL_ACTION };
