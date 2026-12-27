import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode } from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { Activity, Blocks, Box, Check, ChevronDown, ChevronRight, CircleHelp, Cpu, Database, Eye, EyeOff, Folder, FolderOpen, Link2, Plus, Search, Settings, SlidersHorizontal, Star, Trash2, X } from 'lucide-react';

const iconMap = { folder: Folder, cpu: Cpu, box: Box, 'folder-open': FolderOpen, blocks: Blocks, database: Database, activity: Activity, settings: Settings } as const;
export function NavIcon({ name }: { name: keyof typeof iconMap }) { const Icon = iconMap[name]; return <Icon size={19} strokeWidth={1.8} aria-hidden="true" />; }
export { Check, ChevronDown, ChevronRight, CircleHelp, Eye, EyeOff, Link2, Plus, Search, SlidersHorizontal, Star, Trash2, X };

export function Button({ className = '', variant = 'default', ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'default' | 'ghost' | 'danger' }) {
  return <button className={`button button-${variant} ${className}`} {...props} />;
}
export function IconButton({ label, children, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { label: string; children: ReactNode }) {
  return <button className="icon-button" aria-label={label} title={label} {...props}>{children}</button>;
}
export function Field({ label, hint, children }: { label: string; hint?: ReactNode; children: ReactNode }) {
  return <label className="field"><span className="field-label"><span>{label}</span>{hint && <span className="field-hint">{hint}</span>}</span>{children}</label>;
}
export function TextInput(props: InputHTMLAttributes<HTMLInputElement>) { return <input className="text-input" {...props} />; }
export function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (value: boolean) => void; label: string }) {
  return <button type="button" role="switch" aria-checked={checked} aria-label={label} className={`toggle ${checked ? 'on' : ''}`} onClick={() => onChange(!checked)}><span /></button>;
}
export function Status({ children, tone = 'muted' }: { children: ReactNode; tone?: 'muted' | 'green' | 'blue' | 'amber' }) { return <span className={`status status-${tone}`}><i />{children}</span>; }
export function Panel({ title, description, actions, children, className = '' }: { title: string; description?: string; actions?: ReactNode; children: ReactNode; className?: string }) {
  return <section className={`panel ${className}`}><header className="panel-heading"><div><h2>{title}</h2>{description && <p>{description}</p>}</div>{actions}</header>{children}</section>;
}
export function PageHeader({ title, description, action }: { title: string; description: string; action?: ReactNode }) {
  return <div className="page-header"><div><h1>{title}</h1><p>{description}</p></div>{action}</div>;
}
export function Dialog({ title, description, open, onOpenChange, children, footer }: { title: string; description?: string; open: boolean; onOpenChange: (open: boolean) => void; children: ReactNode; footer?: ReactNode }) {
  return <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}><DialogPrimitive.Portal><DialogPrimitive.Overlay className="dialog-overlay"/><DialogPrimitive.Content className="dialog-content"><div className="dialog-head"><div><DialogPrimitive.Title>{title}</DialogPrimitive.Title>{description && <DialogPrimitive.Description>{description}</DialogPrimitive.Description>}</div><DialogPrimitive.Close asChild><IconButton label="Close"><X size={17}/></IconButton></DialogPrimitive.Close></div><div className="dialog-body">{children}</div>{footer && <div className="dialog-footer">{footer}</div>}<DialogPrimitive.Close className="sr-only">Close</DialogPrimitive.Close></DialogPrimitive.Content></DialogPrimitive.Portal></DialogPrimitive.Root>;
}
