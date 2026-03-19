import mongoose, { Document, Schema } from 'mongoose';

export interface IMetadata {
  parentResourceId?: string;
}

export interface ILog extends Document {
  level: string;
  message: string;
  resourceId: string;
  timestamp: Date | string;
  traceId?: string;
  spanId?: string;
  commit?: string;
  metadata?: IMetadata;
}

const MetadataSchema = new Schema({
  parentResourceId: { type: String, index: true }
}, { _id: false });

const LogSchema = new Schema({
  level: { type: String, index: true, required: true },
  message: { type: String, index: 'text', required: true },
  resourceId: { type: String, index: true, required: true },
  timestamp: { type: Date, index: true, required: true },
  traceId: { type: String, index: true },
  spanId: { type: String, index: true },
  commit: { type: String, index: true },
  metadata: { type: MetadataSchema, required: false }
});

export const Log = mongoose.model<ILog>('Log', LogSchema);
