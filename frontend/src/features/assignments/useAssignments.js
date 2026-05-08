import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import { getAssignments, createAssignment } from "../../api/assignmentsApi";

export function useAssignments() {
    return useQuery({
        queryKey: ["assignments"],

        queryFn: getAssignments,
    });
}

export function useCreateAssignment() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: createAssignment,

        onMutate: async (newAssignment) => {
            await queryClient.cancelQueries({
                queryKey: ["assignments"],
            });

            const previousAssignments = queryClient.getQueryData([
                "assignments",
            ]);

            const optimisticAssignment = {
                id: Date.now(),

                ...newAssignment,

                optimistic: true,
            };

            queryClient.setQueryData(["assignments"], (old = []) => [
                optimisticAssignment,
                ...old,
            ]);

            return {
                previousAssignments,
            };
        },

        onError: (err, newAssignment, context) => {
            queryClient.setQueryData(
                ["assignments"],
                context.previousAssignments,
            );
        },

        onSettled: () => {
            queryClient.invalidateQueries({
                queryKey: ["assignments"],
            });
        },
    });
}
