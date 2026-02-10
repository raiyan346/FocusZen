import Task from '../models/Task.js';
import { getCurrentDate } from '../utils/helpers.js';

export const getTasks = async (req, res) => {
  try {
    const { date } = req.query;
    const userId = req.userId;

    let query = { userId };

    if (date) {
      const targetDate = new Date(date);
      targetDate.setHours(0, 0, 0, 0);
      const nextDate = new Date(targetDate);
      nextDate.setDate(nextDate.getDate() + 1);

      query.date = { $gte: targetDate, $lt: nextDate };
    }

    const tasks = await Task.find(query).sort({ priority: 1, createdAt: -1 });

    res.json({ tasks });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const createTask = async (req, res) => {
  try {
    const { title, description, priority, category, dueDate } = req.body;
    const userId = req.userId;

    // Validation
    if (!title || !priority) {
      return res.status(400).json({ message: 'Title and priority are required' });
    }

    // Check if user already has 3 tasks for today
    const today = getCurrentDate();
    const todayTasks = await Task.find({
      userId,
      date: today,
      completed: false,
    });

    if (todayTasks.length >= 3) {
      return res.status(400).json({
        message: 'You can only have 3 active tasks per day. Complete some first!',
      });
    }

    const task = new Task({
      userId,
      title,
      description,
      priority,
      category,
      dueDate,
    });

    await task.save();

    res.status(201).json({
      message: 'Task created successfully',
      task,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, priority, completed, category, dueDate } = req.body;
    const userId = req.userId;

    let task = await Task.findOne({ _id: id, userId });

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    if (title) task.title = title;
    if (description) task.description = description;
    if (priority) task.priority = priority;
    if (category) task.category = category;
    if (dueDate) task.dueDate = dueDate;
    if (completed !== undefined) {
      task.completed = completed;
      if (completed) {
        task.completedAt = new Date();
      }
    }

    await task.save();

    res.json({
      message: 'Task updated successfully',
      task,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.userId;

    const task = await Task.findOneAndDelete({ _id: id, userId });

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    res.json({ message: 'Task deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const getTodaysTasks = async (req, res) => {
  try {
    const userId = req.userId;
    const today = getCurrentDate();

    const tasks = await Task.find({
      userId,
      date: today,
    }).sort({ priority: 1 });

    const completed = tasks.filter((t) => t.completed).length;
    const total = tasks.length;
    const progress = total > 0 ? Math.round((completed / total) * 100) : 0;

    res.json({ tasks, progress, completed, total });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
