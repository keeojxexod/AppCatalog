export interface CategoryInfo {
  id: string;
  label: string;
  icon: string;
  image: string;
  description: string;
}

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'tasks',
    label: 'Tasks',
    icon: 'tasks',
    image: '/categories/tasks.svg',
    description: 'To-do lists, task management, checklists, and daily action items.',
  },
  {
    id: 'projects',
    label: 'Projects',
    icon: 'projects',
    image: '/categories/projects.svg',
    description: 'Kanban boards, milestone roadmaps, sprints, and multi-stage initiatives.',
  },
  {
    id: 'notes',
    label: 'Notes',
    icon: 'notes',
    image: '/categories/notes.svg',
    description: 'Fast note-taking, markdown editors, scratchpads, and meeting logs.',
  },
  {
    id: 'knowledge-base',
    label: 'Knowledge Base',
    icon: 'knowledge-base',
    image: '/categories/knowledge-base.svg',
    description: 'Interlinked wikis, networked thought, Zettelkasten, and personal second brains.',
  },
  {
    id: 'journaling',
    label: 'Journaling',
    icon: 'journaling',
    image: '/categories/journaling.svg',
    description: 'Daily reflections, morning pages, life logging, and personal diaries.',
  },
  {
    id: 'planning',
    label: 'Planning',
    icon: 'planning',
    image: '/categories/planning.svg',
    description: 'Goal setting, quarter planning, time blocking, and strategic roadmaps.',
  },
  {
    id: 'calendar',
    label: 'Calendar',
    icon: 'calendar',
    image: '/categories/calendar.svg',
    description: 'Event scheduling, calendar views, agenda management, and timeline pacing.',
  },
  {
    id: 'habits',
    label: 'Habits',
    icon: 'habits',
    image: '/categories/habits.svg',
    description: 'Routine trackers, habit streaks, daily rituals, and consistency metrics.',
  },
  {
    id: 'tracking',
    label: 'Tracking',
    icon: 'tracking',
    image: '/categories/tracking.svg',
    description: 'Time trackers, expense monitoring, activity logs, and metric dashboards.',
  },
  {
    id: 'bookmarks',
    label: 'Bookmarks',
    icon: 'bookmarks',
    image: '/categories/bookmarks.svg',
    description: 'Link organizers, web clippers, snippet managers, and reference vaults.',
  },
  {
    id: 'reading',
    label: 'Reading',
    icon: 'reading',
    image: '/categories/reading.svg',
    description: 'Read-it-later queues, article highlights, book notes, and PDF readers.',
  },
  {
    id: 'research',
    label: 'Research',
    icon: 'research',
    image: '/categories/research.svg',
    description: 'Academic citations, source synthesis, PDF annotations, and data investigation.',
  },
  {
    id: 'mind-mapping',
    label: 'Mind Mapping',
    icon: 'mind-mapping',
    image: '/categories/mind-mapping.svg',
    description: 'Visual thought trees, concept maps, brainstorm nodes, and idea branching.',
  },
  {
    id: 'whiteboard',
    label: 'Whiteboard',
    icon: 'whiteboard',
    image: '/categories/whiteboard.svg',
    description: 'Infinite visual canvases, diagrams, sticky notes, and spatial thinking.',
  },
  {
    id: 'databases',
    label: 'Databases',
    icon: 'databases',
    image: '/categories/databases.svg',
    description: 'Relational databases, modular records, custom attributes, and structured queries.',
  },
  {
    id: 'spreadsheets',
    label: 'Spreadsheets',
    icon: 'spreadsheets',
    image: '/categories/spreadsheets.svg',
    description: 'Grid-based calculations, formulas, tabular data modeling, and matrix analysis.',
  },
  {
    id: 'collaboration',
    label: 'Collaboration',
    icon: 'collaboration',
    image: '/categories/collaboration.svg',
    description: 'Real-time multiplayer editing, team workspaces, shared docs, and threaded feedback.',
  },
  {
    id: 'automation',
    label: 'Automation',
    icon: 'automation',
    image: '/categories/automation.svg',
    description: 'Workflow triggers, no-code integrations, webhook pipelines, and scheduled scripts.',
  },
];

export const CATEGORIES_MAP = new Map(CATEGORIES.map((c) => [c.id, c]));

export function normalizeCategoryId(input: string): string {
  if (!input) return '';
  const trimmed = input.trim();
  const direct = CATEGORIES.find((c) => c.id.toLowerCase() === trimmed.toLowerCase());
  if (direct) return direct.id;
  const byLabel = CATEGORIES.find((c) => c.label.toLowerCase() === trimmed.toLowerCase());
  if (byLabel) return byLabel.id;
  return trimmed.toLowerCase().replace(/[\s_]+/g, '-').replace(/[^a-z0-9-]/g, '');
}

export function getCategory(input: string): CategoryInfo {
  const id = normalizeCategoryId(input);
  return (
    CATEGORIES_MAP.get(id) || {
      id,
      label: input.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase()),
      icon: 'catalog',
      image: '/categories/notes.svg',
      description: 'Productivity application category.',
    }
  );
}

export function getCategoryById(id: string): CategoryInfo {
  return getCategory(id);
}
