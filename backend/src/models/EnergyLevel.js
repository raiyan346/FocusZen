import mongoose from 'mongoose';

const energyLevelSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    level: {
      type: Number,
      enum: [1, 2, 3, 4, 5],
      required: true,
      // 1 = Very Low, 5 = Very High
    },
    timeOfDay: {
      type: String,
      enum: ['morning', 'afternoon', 'evening', 'night'],
      required: true,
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

energyLevelSchema.index({ userId: 1, date: -1 });

const EnergyLevel = mongoose.model('EnergyLevel', energyLevelSchema);

export default EnergyLevel;
