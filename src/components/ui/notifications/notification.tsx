import { Info, CircleAlert, CircleX, CircleCheck, X } from 'lucide-react';

const icons = {
  info: <Info className="size-5 text-primary" aria-hidden="true" />,
  success: (
    <CircleCheck
      className="size-5 text-[hsl(150_55%_32%)]"
      aria-hidden="true"
    />
  ),
  warning: (
    <CircleAlert className="size-5 text-[hsl(35_90%_38%)]" aria-hidden="true" />
  ),
  error: <CircleX className="size-5 text-destructive" aria-hidden="true" />,
};

export type NotificationProps = {
  notification: {
    id: string;
    type: keyof typeof icons;
    title: string;
    message?: string;
  };
  onDismiss: (id: string) => void;
};

export const Notification = ({
  notification: { id, type, title, message },
  onDismiss,
}: NotificationProps) => {
  return (
    <div className="flex w-full flex-col items-center space-y-4 sm:items-end">
      <div className="pointer-events-auto w-full max-w-sm overflow-hidden rounded-md border bg-card shadow-[0_1px_2px_rgb(16_24_40/0.06),0_12px_28px_-8px_rgb(30_40_110/0.25)]">
        <div
          className="p-4"
          role={type === 'error' ? 'alert' : 'status'}
          aria-label={title}
        >
          <div className="flex items-start">
            <div className="shrink-0">{icons[type]}</div>
            <div className="ml-3 w-0 flex-1 pt-0.5">
              <p className="font-display text-base font-bold uppercase leading-tight tracking-[0.02em]">
                {title}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{message}</p>
            </div>
            <div className="ml-4 flex shrink-0">
              <button
                className="inline-grid size-8 place-items-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground"
                onClick={() => {
                  onDismiss(id);
                }}
              >
                <span className="sr-only">Fermer</span>
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
