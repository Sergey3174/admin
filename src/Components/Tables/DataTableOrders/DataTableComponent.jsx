import React, {
  Fragment,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import DataTable from "react-data-table-component";
import { getTableColumnsOrders } from "../../../Data/Table/dataOrders";
import { useLoadTable } from "../../../Hooks/useLoadTable";

const DataTableComponent = ({ state, tableContainerRef, internalId }) => {
  const [, setSelectedRows] = useState([]);
  const [toggleDelet] = useState(false);

  const { items, pagination, setPage, setPerPage, setSort, refetch } =
    useLoadTable({
      link: "/api/client/orders",
      filters: {
        internal_id: internalId,
        state,
      },
    });

  const tableColumnsOrders = useMemo(
    () => getTableColumnsOrders({ refetch }),
    [refetch],
  );

  const handleRowSelected = useCallback((state) => {
    setSelectedRows(state.selectedRows);
  }, []);

  const customStyles = {
    table: {
      style: {
        minWidth: "1800px",
      },
    },
  };

  const handleSort = (column, sortDirection) => {
    if (!column.sortField) return;

    setSort(column.sortField, sortDirection);
  };

  useEffect(() => {
    if (!tableContainerRef.current) return;

    const scrollableNode = Array.from(
      tableContainerRef.current.querySelectorAll("div"),
    ).find((node) => node.scrollWidth > node.clientWidth);

    if (scrollableNode) {
      scrollableNode.classList.add("custom-scrollbar");
    }
  }, [items, pagination.current_page, pagination.per_page]);

  return (
    <Fragment>
      {/* {selectedRows.length !== 0 && (
        <div
          className={`d-flex align-items-center justify-content-between bg-light-info p-2`}
        >
          <H4 attrH4={{ className: "text-muted m-0" }}>
            Delet Selected Data..!
          </H4>
          <Btn attrBtn={{ color: "danger", onClick: () => handleDelete() }}>
            Delete
          </Btn>
        </div>
      )} */}
      <div ref={tableContainerRef}>
        <DataTable
          data={items}
          columns={tableColumnsOrders}
          striped={true}
          responsive
          customStyles={customStyles}
          sortServer
          onSort={handleSort}
          defaultSortFieldId={2}
          defaultSortAsc={false}
          noDataComponent={
            <div className="w-100 bg-dark text-white text-center py-4">
              There are no records to display
            </div>
          }
          pagination
          paginationServer
          paginationTotalRows={pagination.total_items}
          paginationPerPage={pagination.per_page}
          paginationDefaultPage={pagination.current_page}
          paginationRowsPerPageOptions={[5, 10, 20, 50]}
          onChangePage={setPage}
          onChangeRowsPerPage={setPerPage}
          selectableRows
          onSelectedRowsChange={handleRowSelected}
          clearSelectedRows={toggleDelet}
        />
      </div>
    </Fragment>
  );
};
export default DataTableComponent;
