import { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { TriangleAlert } from 'lucide-react';
import {
  Button, Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription,
} from '@/shared/ui';
import { cn } from '@/shared/lib';
import type { Task, TaskStep, Who } from '../model/tasks';

/** Circle and icon colours that tell the reader at a glance who does each step. */
const WHO_STYLES: Record<Who, { circle: string; icon: string }> = {
  me: { circle: 'bg-apple-blue/15', icon: 'text-apple-blue' },
  owner: { circle: 'bg-ink', icon: 'text-white dark:text-black' },
  app: { circle: 'bg-control-gray', icon: 'text-ink' },
  partner: { circle: 'bg-launch-orange/10', icon: 'text-launch-orange' },
};

const PRIMARY = 'h-12 w-full sm:w-auto bg-ink text-white dark:text-black hover:bg-ink/90 text-[15px]';
const PLAIN = 'h-12 w-full sm:w-auto text-[15px]';

/** Decorative row of dots marking how far through the task the reader is. */
function ProgressDots({ total, current }: { total: number; current: number }) {
  return (
    <div className="flex justify-center gap-2" aria-hidden>
      {Array.from({ length: total }, (_, i) => i).map((dot) => (
        <span key={dot} className={cn('h-2 w-2 rounded-full', dot === current ? 'bg-ink' : 'bg-control-gray')} />
      ))}
    </div>
  );
}

/** The one step on screen: big icon, who does it, the sentence and an optional warning. */
function StepView({ taskKey, step, index }: { taskKey: string; step: TaskStep; index: number }) {
  const { t } = useTranslation();
  const Icon = step.icon;
  const style = WHO_STYLES[step.who];
  return (
    <div className="flex flex-col items-center gap-4 animate-in fade-in-0 duration-150 motion-reduce:animate-none">
      <span className={cn('flex h-24 w-24 items-center justify-center rounded-full', style.circle)}>
        <Icon className={cn('h-10 w-10', style.icon)} aria-hidden />
      </span>
      <p className="text-sm text-slate">{t(`guide.who.${step.who}`)}</p>
      <p className="text-center text-[19px] leading-snug text-ink">{t(`guide.tasks.${taskKey}.s${index + 1}`)}</p>
      {step.warn && (
        <div className="flex items-start gap-2 rounded-xl bg-launch-orange/10 p-3 text-launch-orange">
          <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          <p className="text-[15px]">{t(`guide.tasks.${taskKey}.w${index + 1}`)}</p>
        </div>
      )}
    </div>
  );
}

interface FooterProps {
  index: number;
  isLast: boolean;
  onBack: () => void;
  onNext: () => void;
  onOpen: () => void;
  onClose: () => void;
}

/** Large bottom buttons: Back, then Next or (on the last step) Open this page and Close. */
function StepFooter({ index, isLast, onBack, onNext, onOpen, onClose }: FooterProps) {
  const { t } = useTranslation();
  return (
    <div className="flex flex-col-reverse gap-2 sm:flex-row [&>*]:sm:flex-1">
      {index > 0 && (
        <Button variant="outline" onClick={onBack} className={PLAIN}>{t('guide.back')}</Button>
      )}
      {isLast ? (
        <>
          <Button variant="secondary" onClick={onClose} className={PLAIN}>{t('guide.close')}</Button>
          <Button onClick={onOpen} className={PRIMARY}>{t('guide.open')}</Button>
        </>
      ) : (
        <Button onClick={onNext} className={PRIMARY}>{t('guide.next')}</Button>
      )}
    </div>
  );
}

/** Step walker for one task: tracks the current step, arrow keys, and the final page jump. */
function TaskStepsContent({ task, onClose }: { task: Task; onClose: () => void }) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [index, setIndex] = useState(0);
  const total = task.steps.length;

  const goNext = useCallback(() => setIndex((i) => Math.min(i + 1, total - 1)), [total]);
  const goBack = useCallback(() => setIndex((i) => Math.max(i - 1, 0)), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') goNext();
      else if (e.key === 'ArrowLeft') goBack();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [goNext, goBack]);

  return (
    <DialogContent className="max-w-md">
      <DialogHeader>
        <DialogTitle>{t(`guide.tasks.${task.key}.title`)}</DialogTitle>
        <DialogDescription>{t('guide.stepOf', { n: index + 1, total })}</DialogDescription>
      </DialogHeader>
      <ProgressDots total={total} current={index} />
      <StepView key={index} taskKey={task.key} step={task.steps[index]} index={index} />
      <StepFooter
        index={index}
        isLast={index === total - 1}
        onBack={goBack}
        onNext={goNext}
        onOpen={() => { onClose(); navigate(task.link); }}
        onClose={onClose}
      />
    </DialogContent>
  );
}

/** Dialog that walks through one task's steps, one per screen. Null task keeps it closed. */
export function TaskSteps({ task, onClose }: { task: Task | null; onClose: () => void }) {
  return (
    <Dialog open={!!task} onOpenChange={(open) => { if (!open) onClose(); }}>
      {task && <TaskStepsContent key={task.key} task={task} onClose={onClose} />}
    </Dialog>
  );
}
