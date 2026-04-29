import { ReactNode } from "react";

interface AdminPageHeaderProps {
  title: string;
  action?: ReactNode;
  secondaryAction?: ReactNode;
}

export default function AdminPageHeader({ title, action, secondaryAction }: AdminPageHeaderProps) {
  return (
    <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
      <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
      <div className="flex flex-wrap items-center gap-3">
        {secondaryAction}
        {action}
      </div>
    </div>
  );
}
