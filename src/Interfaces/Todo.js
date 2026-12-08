/**
 * Todo öncelik değerleri.
 * @typedef {'low' | 'medium' | 'high'} TodoPriority
 */

/**
 * @typedef {Object} Todo
 * @property {string} id
 * @property {string} title
 * @property {string} description
 * @property {boolean} completed
 * @property {TodoPriority} priority
 * @property {string} createdAt
 * @property {string} updatedAt
 */

/**
 * @typedef {Object} TodoFormValues
 * @property {string} title
 * @property {string} description
 * @property {TodoPriority} priority
 */

export const TODO_PRIORITIES = /** @type {const} */ (['low', 'medium', 'high'])
