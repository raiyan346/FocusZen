import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: {
      type: String,
      required: [true, 'Please provide a task title'],
      trim: true,
      maxlength: [200, 'Title cannot exceed 200 characters'],
    },
    description: {
      type: String,
      maxlength: [1000, 'Description cannot exceed 1000 characters'],
    },
    priority: {
      type: Number,
      enum: [1, 2, 3],
      required: true,
      // 1 = Top priority, 2 = Medium, 3 = Low
    },
    completed: {
      type: Boolean,
      default: false,
    },
    completedAt: Date,
    dueDate: Date,
    category: {
      type: String,
      enum: ['work', 'study', 'personal', 'health', 'other'],
      default: 'work',
    },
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

// Index for efficient queries
taskSchema.index({ userId: 1, date: -1 });

const Task = mongoose.model('Task', taskSchema);

export default Task;
