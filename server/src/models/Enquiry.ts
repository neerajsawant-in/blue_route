import { Schema, model, type InferSchemaType } from 'mongoose';
import { INCOTERMS, SERVICE_OPTIONS, TRANSPORT_MODES } from '@blueroute/shared';
import { makeReference } from './reference.js';

const enquirySchema = new Schema(
  {
    reference: { type: String, unique: true, default: () => makeReference('EQ') },
    type: { type: String, enum: ['Import', 'Export'], required: true },
    services: [{ type: String, enum: SERVICE_OPTIONS }],
    name: { type: String, required: true, trim: true },
    company: String,
    phone: { type: String, required: true },
    email: { type: String, required: true, lowercase: true, trim: true, index: true },
    origin: { type: String, required: true },
    destination: { type: String, required: true },
    mode: { type: String, enum: TRANSPORT_MODES },
    cargo: String,
    weight: Number,
    dimensions: String,
    readyDate: String,
    incoterms: { type: String, enum: INCOTERMS },
    message: { type: String, required: true },
    status: { type: String, enum: ['new', 'quoted', 'won', 'lost'], default: 'new', index: true },
    meta: { ip: String, userAgent: String },
  },
  { timestamps: true },
);

export type EnquiryDoc = InferSchemaType<typeof enquirySchema>;
export const Enquiry = model('Enquiry', enquirySchema);
