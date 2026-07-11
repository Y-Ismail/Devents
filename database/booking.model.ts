import mongoose, { Document, Model, Schema, Types } from "mongoose";
import { Event } from "./event.model";

export interface IBooking extends Document {
  eventId: Types.ObjectId;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

const bookingSchema = new Schema<IBooking>(
  {
    eventId: {
      type: Schema.Types.ObjectId,
      ref: "Event",
      required: [true, "Event reference is required"],
      index: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
      validate: {
        validator: (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
        message: "Please provide a valid email address",
      },
    },
  },
  {
    timestamps: true,
    strict: true,
  }
);

// Ensure the referenced event exists before saving a booking.
bookingSchema.pre("save", async function (next) {
  const booking = this as IBooking;

  if (!booking.eventId) {
    return next(new Error("Event reference is required"));
  }

  const existingEvent = await Event.findById(booking.eventId);
  if (!existingEvent) {
    return next(new Error("Referenced event does not exist"));
  }

  next();
});

export const Booking: Model<IBooking> = mongoose.models.Booking || mongoose.model<IBooking>("Booking", bookingSchema);
