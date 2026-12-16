import { useId, useState } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { Plus } from 'lucide-react';
import { cn } from '@/lib/cn';
import type { FaqItem } from '@/data/content/siteContent';

function FaqRow({ item, index }: { item: FaqItem; index: number }) {
  const [open, setOpen] = useState(false);
  const uid = useId();
  const buttonId = `${uid}-btn`;
  const panelId = `${uid}-panel`;

  const reduceMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <div
      className={cn(
        'border-l-2 transition-colors duration-base',
        open ? 'border-l-forest bg-sage-light/30' : 'border-l-transparent',
      )}
    >
      <h3>
        <button
          id={buttonId}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((value) => !value)}
          className="flex min-h-[48px] w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-medium text-forest transition-colors hover:bg-sage-light/40 sm:px-6"
        >
          <span className="flex items-baseline gap-3">
            <span aria-hidden="true" className="text-xs font-semibold tabular-nums text-sage-deep">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span>{item.question}</span>
          </span>
          <Plus
            aria-hidden="true"
            className={cn(
              'size-4 shrink-0 text-sage-deep transition-transform duration-base',
              open && 'rotate-45 text-forest',
            )}
          />
        </button>
      </h3>

      {reduceMotion ? (
        open ? (
          <div
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            className="px-5 pt-0 pb-5 pl-12 text-sm leading-relaxed text-ink/80 sm:px-6 sm:pl-14"
          >
            {item.answer}
          </div>
        ) : null
      ) : (
        <AnimatePresence initial={false}>
          {open ? (
            <m.div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 0.61, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="px-5 pt-0 pb-5 pl-12 text-sm leading-relaxed text-ink/80 sm:px-6 sm:pl-14">
                {item.answer}
              </div>
            </m.div>
          ) : null}
        </AnimatePresence>
      )}
    </div>
  );
}

export function FaqList({ items }: { items: ReadonlyArray<FaqItem> }) {
  return (
    <div className="divide-y divide-border overflow-hidden rounded-card border border-border bg-paper">
      {items.map((item, index) => (
        <FaqRow key={item.question} item={item} index={index} />
      ))}
    </div>
  );
}
