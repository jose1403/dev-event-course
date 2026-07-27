import mongoose, { Schema, Model, Document } from 'mongoose';
import Event from './event.model';

// TypeScript interface para el documento Booking
export interface IBooking extends Document {
  eventId: mongoose.Types.ObjectId;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

// Schema de Booking con validaciones
const BookingSchema: Schema = new Schema(
  {
    eventId: {
      type: Schema.Types.ObjectId,
      ref: 'Event',
      required: [true, 'Event ID is required'],
      index: true, // Índice para búsquedas rápidas por eventId
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      lowercase: true,
      validate: {
        validator: (value: string) => {
          // Validación de formato de email usando regex
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          return emailRegex.test(value);
        },
        message: 'Invalid email format',
      },
    },
  },
  {
    timestamps: true, // Habilita createdAt y updatedAt automáticamente
  }
);

// Pre-save hook: verifica que el eventId referencie un Event existente
BookingSchema.pre('save', async function (next) {
  const booking = this as IBooking;

  // Verificar que el evento existe
  const eventExists = await Event.findById(booking.eventId);
  if (!eventExists) {
    return next(new Error('Referenced event does not exist'));
  }

  next();
});

// Evitar recreación del modelo si ya existe (para hot-reloading)
const Booking: Model<IBooking> = mongoose.models.Booking || mongoose.model<IBooking>('Booking', BookingSchema);

export default Booking;
