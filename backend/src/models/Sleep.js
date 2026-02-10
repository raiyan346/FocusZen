import mongoose from 'mongoose';

const sleepSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    sleepTime: {
      type: Date,
      required: true,
    },
    wakeTime: {
      type: Date,
      required: true,
    },
    duration: {
      type: Number,
      // Duration in minutes
    },
    quality: {
      type: Number,
      enum: [1, 2, 3, 4, 5],
      default: 3,
      // 1 = Poor, 5 = Excellent
    },
    notes: String,
    date: {
      type: Date,
      default: () => {
        const now = new Date();
        now.setHours(0, 0, 0, 0);
        return now;
      },
    },
  },
  {
    timestamps: true,
  }
);

sleepSchema.index({ userId: 1, date: -1 });

const Sleep = mongoose.model('Sleep', sleepSchema);

export default Sleep;
