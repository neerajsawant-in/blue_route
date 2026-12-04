import { Schema, model, type InferSchemaType } from 'mongoose';
import { SERVICE_OPTIONS } from '@blueroute/shared';
import { makeReference } from './reference.js';

const contactSchema = new Schema(
  {
    reference: { type: String, unique: true, default: () => makeReference('CT') },
    services: [{ type: String, enum: SERVICE_OPTIONS }],
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true },
    email: { type: String, required: true, lowercase: true, trim: true, index: true },
    street: String,
    apartment: String,
    city: { type: String, required: true },
    state: { type: String, required: true },
    zip: { type: String, required: true },
    country: { type: String, required: true },
    website: String,
    message: { type: String, required: true },
    handled: { type: Boolean, default: false, index: true },
    meta: { ip: String, userAgent: String },
  },
  { timestamps: true },
);

export type ContactDoc = InferSchemaType<typeof contactSchema>;
export const ContactRequest = model('ContactRequest', contactSchema);
