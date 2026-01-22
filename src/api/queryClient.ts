import { QueryClient } from "@tanstack/react-query";

// https://pavankumar-patruni.medium.com/integrating-react-query-with-react-typescript-and-vite-1c23464ef9a0

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 1 * 60 * 1000 },
  },
});

export default queryClient;