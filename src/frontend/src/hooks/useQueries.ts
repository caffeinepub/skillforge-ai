import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Skill, Certificate, CreateSkillInput } from '../backend';

export function useGetAllSkills() {
  const { actor, isFetching } = useActor();

  return useQuery<Skill[]>({
    queryKey: ['skills'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllSkills();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetSkillById(skillId: number) {
  const { actor, isFetching } = useActor();

  return useQuery<Skill | null>({
    queryKey: ['skill', skillId],
    queryFn: async () => {
      if (!actor) return null;
      try {
        return await actor.getSkillById(BigInt(skillId));
      } catch (error) {
        console.error('Error fetching skill:', error);
        return null;
      }
    },
    enabled: !!actor && !isFetching && skillId !== undefined,
  });
}

export function useRegisterUser() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ username, email }: { username: string; email: string }) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.registerUser(username, email);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['userProfile'] });
    },
  });
}

export function useUpdateSkillProgress() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (skillId: number) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.updateSkillProgress(BigInt(skillId));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['userProfile'] });
      queryClient.invalidateQueries({ queryKey: ['skills'] });
    },
  });
}

export function useGetCertificates() {
  const { actor, isFetching } = useActor();

  return useQuery<Certificate[]>({
    queryKey: ['certificates'],
    queryFn: async () => {
      if (!actor) return [];
      try {
        return await actor.getCertificates();
      } catch (error) {
        console.error('Error fetching certificates:', error);
        return [];
      }
    },
    enabled: !!actor && !isFetching,
  });
}

export function useIssueCertificate() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (skillName: string) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.issueCertificate(skillName);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['certificates'] });
    },
  });
}

export function useCreateSkill() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: CreateSkillInput) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.createSkill(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['skills'] });
    },
  });
}
