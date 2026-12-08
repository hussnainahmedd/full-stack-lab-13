// Checks that tasksReducer is pure: it never changes its input.
// Run with: node scripts/reducer-check.js
import { tasksReducer } from '../src/context/tasksReducer.js';

const before = [];
const after = tasksReducer(before, {
  type: 'add',
  task: { id: 1, title: 'Read', priority: 'high', done: false, createdAt: 0 },
});

console.log('before (must still be []):', before);
console.log('after (must have one task):', after);
console.log('before is unchanged:', before.length === 0);
console.log('after is a new array:', before !== after);

const toggled = tasksReducer(after, { type: 'toggle', id: 1 });
console.log('after toggle (must still have one task, done = true):', toggled);
console.log('after is unchanged by the toggle:', after[0].done === false);

try {
  tasksReducer(after, { type: 'unknown' });
  console.log('unknown action: NO ERROR (wrong!)');
} catch (error) {
  console.log('unknown action throws:', error.message);
}
