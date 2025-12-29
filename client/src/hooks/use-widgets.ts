import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl, type InsertWidget } from "@shared/routes";

export function useWidgets() {
  return useQuery({
    queryKey: [api.widgets.list.path],
    queryFn: async () => {
      const res = await fetch(api.widgets.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch widgets");
      return api.widgets.list.responses[200].parse(await res.json());
    },
  });
}

export function useCreateWidget() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: InsertWidget) => {
      const validated = api.widgets.create.input.parse(data);
      const res = await fetch(api.widgets.create.path, {
        method: api.widgets.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });
      if (!res.ok) {
        if (res.status === 400) {
          const error = api.widgets.create.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Failed to create widget");
      }
      return api.widgets.create.responses[201].parse(await res.json());
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [api.widgets.list.path] }),
  });
}

export function useUpdateWidget() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...updates }: { id: number } & Partial<InsertWidget>) => {
      const validated = api.widgets.update.input.parse(updates);
      const url = buildUrl(api.widgets.update.path, { id });
      const res = await fetch(url, {
        method: api.widgets.update.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });
      if (!res.ok) {
        if (res.status === 400) {
          const error = api.widgets.update.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        if (res.status === 404) throw new Error("Widget not found");
        throw new Error("Failed to update widget");
      }
      return api.widgets.update.responses[200].parse(await res.json());
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [api.widgets.list.path] }),
  });
}

export function useDeleteWidget() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      const url = buildUrl(api.widgets.delete.path, { id });
      const res = await fetch(url, { method: api.widgets.delete.method, credentials: "include" });
      if (res.status === 404) throw new Error("Widget not found");
      if (!res.ok) throw new Error("Failed to delete widget");
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [api.widgets.list.path] }),
  });
}
