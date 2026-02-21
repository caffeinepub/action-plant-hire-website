import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { CompanyContactInfo } from '../backend';

export function useContactInfo() {
  const { actor, isFetching } = useActor();

  return useQuery<CompanyContactInfo>({
    queryKey: ['contactInfo'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.getCompanyContactInfo();
    },
    enabled: !!actor && !isFetching,
  });
}
