import { useQuery } from "@tanstack/react-query";
import { fetcher } from "../../../helpers/api";
import type { RefundListResponse } from "../models/refunds";
import {
  createSerializer,
  parseAsInteger,
  parseAsString,
  useQueryState,
} from "nuqs";

const toSearchParams = createSerializer({
  q: parseAsString,
  page: parseAsInteger,
});

export default function useRefunds() {
  const [q, setQ] = useQueryState("q");
  const [page, setPage] = useQueryState<number>("page", {
    defaultValue: 1,
    parse: Number,
    serialize: (value) => String(value),
  });
  const { data, isLoading } = useQuery<{ refunds: RefundListResponse }>({
    queryKey: ["refunds", q, page],
    queryFn: () => fetcher(`/refunds${toSearchParams({ q, page })}`),
  });

  return {
    refunds: data,
    isLoadingRefunds: isLoading,
    filters: {
      q,
      setQ,
      page,
      setPage,
    },
  };
}
