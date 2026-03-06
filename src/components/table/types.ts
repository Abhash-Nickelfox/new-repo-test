interface TableData {
  id: number;
  name: string;
}

interface TableProps {
  data: TableData[];
  columns: string[];
  isLoading: boolean;
}

export type { TableData, TableProps };
