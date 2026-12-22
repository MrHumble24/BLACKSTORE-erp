import { useTranslation } from 'react-i18next';
import type { Task } from '../model/tasks';

interface TaskCardProps {
  task: Task;
  onOpen: (task: Task) => void;
}

/** A big tap target: icon in a soft circle plus the task title. The whole card opens the steps. */
export function TaskCard({ task, onOpen }: TaskCardProps) {
  const { t } = useTranslation();
  const Icon = task.icon;

  return (
    <button
      type="button"
      onClick={() => onOpen(task)}
      className="flex min-h-24 w-full items-center gap-4 rounded-2xl border border-hairline-silver bg-gallery-white p-4 text-left transition-colors hover:bg-studio-mist/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-apple-blue/40 cursor-pointer"
    >
      <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-studio-mist">
        <Icon className="h-7 w-7 text-ink" aria-hidden />
      </span>
      <span className="text-[17px] font-medium text-ink">
        {t(`guide.tasks.${task.key}.title`)}
      </span>
    </button>
  );
}
