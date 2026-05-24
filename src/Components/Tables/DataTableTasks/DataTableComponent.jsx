import React, {
  Fragment,
  useCallback,
  useMemo,
  useState,
} from "react";
import DataTable from "react-data-table-component";
import {
  getTableColumnsTasks,
  taskMockData,
} from "../../../Data/Table/dataTasks";

const DataTableComponent = () => {
  const [, setSelectedRows] = useState([]);
  const [toggleDelet] = useState(false);

  const tableColumnsOrders = useMemo(
    () => getTableColumnsTasks(),
    [],
  );

  const handleRowSelected = useCallback((state) => {
    setSelectedRows(state.selectedRows);
  }, []);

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
      <div className="custom-scrollbar">
        <DataTable
          data={taskMockData}
          columns={tableColumnsOrders}
          striped={true}
          responsive
          sortServer={false}
          defaultSortFieldId={2}
          defaultSortAsc={false}
          noDataComponent={
            <div className="w-100 bg-dark text-white text-center py-4">
              There are no records to display
            </div>
          }
          pagination
          paginationRowsPerPageOptions={[5, 10, 20, 50]}
          selectableRows
          onSelectedRowsChange={handleRowSelected}
          clearSelectedRows={toggleDelet}
          className="custom-scrollbar"
        />
      </div>
    </Fragment>
  );
};
export default DataTableComponent;
