// Generates fake tasks for the useMemo demo (Task 2).
// Deterministic: the same input always gives the same list, so the demo
// is stable across renders.

const TOPICS = [
  'Maths', 'Physics', 'Chemistry', 'Biology', 'English', 'Urdu', 'History',
  'Programming', 'Databases', 'Networks', 'Operating Systems', 'AI',
  'Statistics', 'Economics', 'Psychology', 'Geography',
];

const ACTIONS = [
  'Read chapter', 'Revise', 'Practise problems for', 'Write notes on',
  'Watch a lecture on', 'Solve past papers for', 'Summarise', 'Quiz myself on',
];

const PRIORITIES = ['low', 'medium', 'high'];

// Small seeded random generator: same seed -> same sequence every time.
function seededRandom(seed) {
  let value = seed;
  return () => {
    value = (value * 9301 + 49297) % 233280;
    return value / 233280;
  };
}

export function generateTasks(count = 5000) {
  const random = seededRandom(42);
  const tasks = [];
  for (let i = 0; i < count; i += 1) {
    const topic = TOPICS[Math.floor(random() * TOPICS.length)];
    const action = ACTIONS[Math.floor(random() * ACTIONS.length)];
    tasks.push({
      id: `fake-${i + 1}`,
      title: `${action} ${topic} ${Math.floor(random() * 12) + 1}`,
      priority: PRIORITIES[Math.floor(random() * PRIORITIES.length)],
      done: random() < 0.3,
      createdAt: 0,
    });
  }
  return tasks;
}
