export interface Log {
  id?: string;
  level: string;
  message: string;
  resourceId: string;
  timestamp: string;
  traceId: string;
  spanId: string;
  commit: string;
  metadata?: {
    parentResourceId?: string;
  };
}

export interface QueryParams {
  message?: string;
  level?: string;
  resourceId?: string;
  traceId?: string;
  spanId?: string;
  commit?: string;
  parentResourceId?: string;
  startTime?: string;
  endTime?: string;
  page: number;
  limit: number;
}
