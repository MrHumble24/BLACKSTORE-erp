import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuthStore } from '@/entities/session';
import { TASKS, type Task } from '../model/tasks';
import { TaskCard } from './TaskCard';
import { TaskSteps } from './TaskSteps';

const SECTIONS = ['daily', 'owner'] as const;

/** One titled section of task cards; renders nothing when the user may see none of its tasks. */
function TaskSection({ section, tasks, onOpen }: {
  section: string;
  tasks: Task[];
  onOpen: (task: Task) => void;
}) {
  const { t } = useTranslation();
  if (tasks.length === 0) return null;
  return (
    <section className="space-y-4">
      <h2 className="text-base font-semibold uppercase tracking-wide text-slate">
        {t(`guide.sections.${section}`)}
      </h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tasks.map((task) => (
          <TaskCard key={task.key} task={task} onOpen={onOpen} />
        ))}
      </div>
    </section>
  );
}

/** "How to work" guide: big everyday task cards; tap one to read its steps one at a time. */
export function GuidePage() {
  const { t } = useTranslation();
  const hasPermission = useAuthStore((s) => s.hasPermission);
  const [activeTask, setActiveTask] = useState<Task | null>(null);

  const visible = TASKS.filter((task) => hasPermission(task.permission));

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <header className="space-y-1">
        <h1 className="text-3xl font-semibold tracking-tight text-ink">{t('guide.title')}</h1>
        <p className="text-base text-slate">{t('guide.subtitle')}</p>
      </header>

      {SECTIONS.map((section) => (
        <TaskSection
          key={section}
          section={section}
          tasks={visible.filter((task) => task.section === section)}
          onOpen={setActiveTask}
        />
      ))}

      <TaskSteps task={activeTask} onClose={() => setActiveTask(null)} />
    </div>
  );
}
