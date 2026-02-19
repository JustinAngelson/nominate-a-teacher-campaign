import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api, type NominationInput } from "@shared/routes";
import type { Nomination } from "@shared/schema";

export function useNominations() {
  return useQuery<Nomination[]>({
    queryKey: ["/api/nominations"],
  });
}

export function useVoteForNomination() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: number) => {
      const res = await fetch(`/api/nominations/${id}/vote`, {
        method: "POST",
      });
      if (!res.ok) {
        throw new Error("Failed to vote");
      }
      return res.json() as Promise<Nomination>;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/nominations"] });
    },
  });
}

export function useCreateNomination() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (data: NominationInput) => {
      const validated = api.nominations.create.input.parse(data);
      
      const res = await fetch(api.nominations.create.path, {
        method: api.nominations.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
      });

      if (!res.ok) {
        if (res.status === 400) {
          const error = api.nominations.create.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Failed to submit nomination");
      }

      return api.nominations.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/nominations"] });
    },
  });
}
