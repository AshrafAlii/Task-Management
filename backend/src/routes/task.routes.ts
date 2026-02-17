import { Router } from 'express';
import { body, param } from 'express-validator';
import {
  getTasks,
  createTask,
  getTask,
  updateTask,
  deleteTask,
  toggleTask,
} from '../controllers/task.controller';
import { authenticate } from '../middleware/auth.middleware';
import { validate } from '../middleware/validation.middleware';

const router = Router();

// All task routes require authentication
router.use(authenticate);

const taskValidation = [
  body('title')
    .optional()
    .trim()
    .isLength({ min: 1, max: 255 })
    .withMessage('Title must be 1-255 characters'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 2000 })
    .withMessage('Description must not exceed 2000 characters'),
  body('status')
    .optional()
    .isIn(['PENDING', 'IN_PROGRESS', 'COMPLETED'])
    .withMessage('Status must be PENDING, IN_PROGRESS, or COMPLETED'),
  body('priority')
    .optional()
    .isIn(['LOW', 'MEDIUM', 'HIGH'])
    .withMessage('Priority must be LOW, MEDIUM, or HIGH'),
  body('dueDate')
    .optional({ nullable: true })
    .isISO8601()
    .withMessage('Due date must be a valid ISO 8601 date'),
];

const idValidation = [
  param('id').isUUID().withMessage('Invalid task ID'),
];

router.get('/', getTasks);

router.post(
  '/',
  [body('title').trim().notEmpty().withMessage('Title is required'), ...taskValidation],
  validate,
  createTask
);

router.get('/:id', idValidation, validate, getTask);
router.patch('/:id', [...idValidation, ...taskValidation], validate, updateTask);
router.delete('/:id', idValidation, validate, deleteTask);
router.post('/:id/toggle', idValidation, validate, toggleTask);

export default router;
