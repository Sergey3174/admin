import { useEffect, useState, useCallback } from "react";
import apiClient from "../api/client";

export const useLoadTable = ({
  link,
  filters = {},
  orderByTable = "",
  orderDirectionTable = "",
  perPageTable = 10,
}) => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [perPage, setPerPage] = useState(perPageTable);
  const [orderBy, setOrderBy] = useState(orderByTable);
  const [orderDirection, setOrderDirection] = useState(orderDirectionTable);
  const [pagination, setPagination] = useState({
    total_items: 0,
    total_pages: 0,
  });

  const fetchItems = useCallback(
    async (page = 1) => {
      const token = localStorage.getItem("token");
      if (!token) return;
      setLoading(true);
      setError(null);
      try {
        const params = {
          page,
          per_page: perPage,
        };

        if (orderBy) {
          params.order_by = orderBy;
        }

        if (orderDirection) {
          params.order_direction = orderDirection;
        }

        if (filters.internal_id?.trim()) {
          params.internal_id = filters.internal_id.trim();
        }

        if (filters.number?.trim()) {
          params.number = filters.number.trim();
        }

        if (filters.user_id?.trim()) {
          params.user_id = filters.user_id.trim();
        }

        if (filters.state?.trim()) {
          params.state = filters.state.trim();
        }

        if (filters.search?.trim()) {
          params.search = filters.search.trim();
        }

        if (filters.provider?.trim()) {
          params.provider = filters.provider.trim();
        }

        const { data } = await apiClient.get(link, { params });

        setItems(data.items);
        setPagination({
          total_items: data.total_items,
          total_pages: data.total_pages,
        });
      } catch (err) {
        console.error("Ошибка загрузки врачей:", err);
        setError(err);
      } finally {
        setLoading(false);
      }
    },
    [
      filters.internal_id,
      filters.number,
      filters.user_id,
      filters.state,
      filters.search,
      filters.provider,
      orderBy,
      orderDirection,
      perPage,
    ],
  );

  useEffect(() => {
    fetchItems(currentPage);
  }, [currentPage, fetchItems]);

  useEffect(() => {
    setCurrentPage(1);
  }, [
    filters.internal_id,
    filters.number,
    filters.user_id,
    filters.state,
    filters.search,
    filters.provider,
  ]);

  const handleSetPerPage = useCallback((newPerPage) => {
    setPerPage(newPerPage);
    setCurrentPage(1);
  }, []);

  const handleSetSort = useCallback((newOrderBy, newOrderDirection) => {
    setOrderBy(newOrderBy);
    setOrderDirection(newOrderDirection);
    setCurrentPage(1);
  }, []);

  const refetch = useCallback(() => {
    fetchItems(currentPage);
  }, [fetchItems, currentPage]);

  return {
    items,
    loading,
    error,
    pagination: {
      ...pagination,
      per_page: perPage,
      current_page: currentPage,
      order_by: orderBy,
      order_direction: orderDirection,
    },
    setPage: setCurrentPage,
    setPerPage: handleSetPerPage,
    setSort: handleSetSort,
    refetch,
  };
};
