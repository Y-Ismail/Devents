import mongoose, { Document, Model, Schema } from "mongoose";

export interface IEvent extends Document {
  title: string;
  slug: string;
  description: string;
  overview: string;
  image: string;
  venue: string;
  location: string;
  date: string;
  time: string;
  mode: string;
  audience: string;
  agenda: string[];
  organizer: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

const eventSchema = new Schema<IEvent>(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      minlength: [3, "Title must be at least 3 characters"],
    },
    slug: {
      type: String,
      unique: true,
      trim: true,
      sparse: true,
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
      minlength: [10, "Description must be at least 10 characters"],
    },
    overview: {
      type: String,
      required: [true, "Overview is required"],
      trim: true,
      minlength: [10, "Overview must be at least 10 characters"],
    },
    image: {
      type: String,
      required: [true, "Image is required"],
      trim: true,
    },
    venue: {
      type: String,
      required: [true, "Venue is required"],
      trim: true,
    },
    location: {
      type: String,
      required: [true, "Location is required"],
      trim: true,
    },
    date: {
      type: String,
      required: [true, "Date is required"],
      trim: true,
    },
    time: {
      type: String,
      required: [true, "Time is required"],
      trim: true,
    },
    mode: {
      type: String,
      required: [true, "Mode is required"],
      enum: ["online", "offline", "hybrid"],
    },
    audience: {
      type: String,
      required: [true, "Audience is required"],
      trim: true,
    },
    agenda: {
      type: [String],
      required: [true, "Agenda is required"],
      validate: {
        validator: (value: string[]) => Array.isArray(value) && value.length > 0,
        message: "Agenda must contain at least one item",
      },
    },
    organizer: {
      type: String,
      required: [true, "Organizer is required"],
      trim: true,
    },
    tags: {
      type: [String],
      required: [true, "Tags are required"],
      validate: {
        validator: (value: string[]) => Array.isArray(value) && value.length > 0,
        message: "Tags must contain at least one item",
      },
    },
  },
  {
    timestamps: true,
    strict: true,
  }
);

// Generate a URL-friendly slug from the title only when needed.
eventSchema.pre("save", function (next) {
  const doc = this as IEvent;

  if (doc.isModified("title")) {
    doc.slug = doc.title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  }

  if (doc.isModified("date")) {
    const parsedDate = new Date(doc.date);
    if (!Number.isNaN(parsedDate.getTime())) {
      doc.date = parsedDate.toISOString().split("T")[0];
    }
  }

  if (doc.isModified("time")) {
    const normalizedTime = doc.time.trim().toLowerCase();
    const match = normalizedTime.match(/^(\d{1,2})(?::(\d{2}))?\s?(am|pm)$/i);

    if (match) {
      const hours = Number(match[1]);
      const minutes = match[2] ? match[2] : "00";
      const suffix = match[3].toUpperCase();
      const formattedHours = hours % 12 === 0 ? 12 : hours % 12;
      doc.time = `${formattedHours}:${minutes} ${suffix}`;
    }
  }

  // Ensure required text fields are not empty after trimming.
  const requiredFields = [
    doc.title,
    doc.description,
    doc.overview,
    doc.image,
    doc.venue,
    doc.location,
    doc.date,
    doc.time,
    doc.mode,
    doc.audience,
    doc.organizer,
  ] as string[];

  const hasEmptyField = requiredFields.some((value) => value.trim().length === 0);

  if (hasEmptyField) {
    return next(new Error("Required event fields cannot be empty"));
  }

  next();
});

eventSchema.index({ slug: 1 }, { unique: true });

export const Event: Model<IEvent> = mongoose.models.Event || mongoose.model<IEvent>("Event", eventSchema);
