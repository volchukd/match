import type { ReactNode } from "react";

export type AdminTableColumn<T> = {
  id: string;
  header: ReactNode;
  cell: (row: T) => ReactNode;
  headerClassName?: string;
  cellClassName?: string;
};

export type AdminDataTableProps<T> = {
  rows: T[];
  columns: readonly AdminTableColumn<T>[];
  getRowKey: (row: T) => string | number;
  emptyContent?: ReactNode;
  /** Extra classes on the outer scroll wrapper */
  className?: string;
  /** Extra classes on the `<table>` */
  tableClassName?: string;
};

function cellClasses(base: string, extra?: string): string {
  return extra ? `${base} ${extra}` : base;
}

export default function AdminDataTable<T>({
  rows,
  columns,
  getRowKey,
  emptyContent,
  className = "",
  tableClassName = "",
}: AdminDataTableProps<T>) {
  const wrapperClass = [
    "overflow-x-auto rounded-xl border border-border bg-surface-muted",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const tableClasses = ["w-full text-sm", tableClassName].filter(Boolean).join(" ");

  return (
    <div className={wrapperClass}>
      <table className={tableClasses}>
        <thead>
          <tr className="border-b border-border text-left text-fg-muted">
            {columns.map((col) => (
              <th key={col.id} className={cellClasses("px-4 py-3", col.headerClassName)}>
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="px-4 py-8 text-center text-fg-muted">
                {emptyContent ?? "No rows."}
              </td>
            </tr>
          ) : (
            rows.map((row) => (
              <tr key={getRowKey(row)} className="border-b border-border last:border-0">
                {columns.map((col) => (
                  <td key={col.id} className={cellClasses("px-4 py-3", col.cellClassName)}>
                    {col.cell(row)}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
