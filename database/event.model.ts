import mongoose, { Schema, Model, Document } from 'mongoose';

// TypeScript interface para el documento Event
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

// Schema de Event con validaciones
const EventSchema: Schema = new Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      validate: {
        validator: (value: string) => value.length > 0,
        message: 'Title cannot be empty',
      },
    },
    slug: {
      type: String,
      unique: true,
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      validate: {
        validator: (value: string) => value.length > 0,
        message: 'Description cannot be empty',
      },
    },
    overview: {
      type: String,
      required: [true, 'Overview is required'],
      trim: true,
      validate: {
        validator: (value: string) => value.length > 0,
        message: 'Overview cannot be empty',
      },
    },
    image: {
      type: String,
      required: [true, 'Image is required'],
      trim: true,
    },
    venue: {
      type: String,
      required: [true, 'Venue is required'],
      trim: true,
    },
    location: {
      type: String,
      required: [true, 'Location is required'],
      trim: true,
    },
    date: {
      type: String,
      required: [true, 'Date is required'],
      trim: true,
    },
    time: {
      type: String,
      required: [true, 'Time is required'],
      trim: true,
    },
    mode: {
      type: String,
      required: [true, 'Mode is required'],
      enum: ['online', 'offline', 'hybrid'],
    },
    audience: {
      type: String,
      required: [true, 'Audience is required'],
      trim: true,
    },
    agenda: {
      type: [String],
      required: [true, 'Agenda is required'],
      validate: {
        validator: (value: string[]) => Array.isArray(value) && value.length > 0,
        message: 'Agenda must be a non-empty array',
      },
    },
    organizer: {
      type: String,
      required: [true, 'Organizer is required'],
      trim: true,
    },
    tags: {
      type: [String],
      required: [true, 'Tags is required'],
      validate: {
        validator: (value: string[]) => Array.isArray(value) && value.length > 0,
        message: 'Tags must be a non-empty array',
      },
    },
  },
  {
    timestamps: true, // Habilita createdAt y updatedAt automáticamente
  }
);

// Índice único en slug para búsquedas rápidas
//EventSchema.index({ slug: 1 });

// Pre-save hook: genera slug desde title, normaliza fecha y tiempo
EventSchema.pre('save', function (this: IEvent) {
    const event = this;

    // Generar slug solo si el título cambió o no existe slug
    if (event.isModified('title') || !event.slug) {
        // Convertir a minúsculas, reemplazar espacios y caracteres especiales con guiones
        event.slug = event.title
            .toLowerCase()
            .trim()
            .replace(/[^\w\s-]/g, '') // Eliminar caracteres especiales
            .replace(/\s+/g, '-') // Reemplazar espacios con guiones
            .replace(/-+/g, '-'); // Eliminar guiones múltiples
    }

    // Validar y normalizar fecha a formato ISO
    if (event.isModified('date')) {
        const parsedDate = new Date(event.date);
        if (isNaN(parsedDate.getTime())) {
            throw new Error('Invalid date format');
        }
        event.date = parsedDate.toISOString().split('T')[0]; // YYYY-MM-DD
    }

    // Normalizar formato de tiempo (HH:MM AM/PM o 24h)
    if (event.isModified('time')) {
        const timeRegex = /^([01]?[0-9]|2[0-3]):[0-5][0-9](\s?[AP]M)?$/i;
        if (!timeRegex.test(event.time)) {
            throw new Error('Invalid time format. Use HH:MM or HH:MM AM/PM');
        }
    }
});

// Evitar recreación del modelo si ya existe (para hot-reloading)
const Event: Model<IEvent> = mongoose.models.Event || mongoose.model<IEvent>('Event', EventSchema);

export default Event;