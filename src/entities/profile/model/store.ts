import { create } from 'zustand';

import type { Profile } from './types';

interface ProfileStore {
  profile: Profile;
  setProfile: (profile: Profile) => void;
  reset: () => void;
}

const initialState = {
  profile: null,
};

export const useProfileStore = create<ProfileStore>((set) => ({
  ...initialState,
  reset: () => set(initialState),
  setProfile: (profile) =>
    set({
      profile,
    }),
}));
