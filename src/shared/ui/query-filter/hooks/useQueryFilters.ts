import { useLocalSearchParams, useRouter } from 'expo-router';

export function useQueryFilters() {
  const router = useRouter();
  const params = useLocalSearchParams();

  const resetAllFilters = () => {
    Object.keys(params).forEach((key) => {
      router.setParams({
        [key]: undefined,
      });
    });
  };

  const resetFilters = (keys: string[]) => {
    keys.forEach((key) => {
      router.setParams({
        [key]: undefined,
      });
    });
  };

  const resetFilter = (key: string) => {
    router.setParams({
      [key]: undefined,
    });
  };

  return {
    resetAllFilters,
    resetFilters,
    resetFilter,
    queryParams: params,
  };
}
