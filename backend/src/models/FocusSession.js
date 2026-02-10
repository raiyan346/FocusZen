import mongoose from 'mongoose';

const focusSessionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    duration: {
      type: Number,
      required: true,
      // Duration in minutes
    },
    focusType: {
      type: String,
      enum: ['full', 'micro'],
      default: 'full',
      // 'full' = 25 min, 'micro' = 2 min
    },
    breakTaken: {
      type: Boolean,
      default: false,
    },
    completed: {
      type: Boolean,
      default: true,
    },
    distractionOccurred: {
      type: Boolean,
      default: false,
    },
    distractionType: String,
    // 'mobile', 'web', 'other', etc.
    xpEarned: {
      type: Number,
      default: 0,
    },
    startTime: {
      type: Date,
      default: Date.now,
    },
    endTime: Date,
    notes: String,
    sessionNumber: {
      type: Number,
      // How many sessions in today's streak
    },
  },
  {
    timestamps: true,
  }
);

// Index for efficient queries
focusSessionSchema.index({ userId: 1, startTime: -1 });

const FocusSession = mongoose.model('FocusSession', focusSessionSchema);

export default FocusSession;
