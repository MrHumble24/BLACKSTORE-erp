import type { LucideIcon } from 'lucide-react';
import {
  ShoppingCart, Search, HandCoins, Undo2, Package, UserRound, Store, Wallet,
  ArrowLeftRight, ClipboardCheck, CalendarCheck, Truck, Landmark, Coins,
  ScanLine, Smartphone, Banknote, UserPlus, Printer, CircleCheck, TrendingDown,
  Receipt, PackageCheck, RefreshCw, FilePlus, TriangleAlert, Tag, NotebookPen,
  Phone, Calculator, MapPin, ListChecks, Hourglass, Percent, Scale, Clock, Lock,
} from 'lucide-react';
import type { Permission } from '@/shared/config/permissions';

/** Who performs a step; drives the circle colour and the "who" label in the dialog. */
export type Who = 'me' | 'owner' | 'app' | 'partner';

/** One step of a task: who does it, which icon to show, and whether it carries a warning line. */
export interface TaskStep {
  who: Who;
  icon: LucideIcon;
  warn?: boolean;
}

/** An everyday task shown as a card; translations live under guide.tasks.<key>.* */
export interface Task {
  key: string;
  section: 'daily' | 'owner';
  icon: LucideIcon;
  permission: Permission;
  link: string;
  steps: TaskStep[];
}

/** Every task, in display order. Seller tasks (daily) never mention cost or profit (FR-29). */
export const TASKS: Task[] = [
  {
    key: 'sell', section: 'daily', icon: ShoppingCart, permission: 'sell', link: '/sell',
    steps: [
      { who: 'me', icon: ScanLine },
      { who: 'app', icon: Smartphone },
      { who: 'me', icon: Banknote, warn: true },
      { who: 'me', icon: UserPlus },
      { who: 'me', icon: Printer },
      { who: 'owner', icon: CircleCheck },
    ],
  },
  {
    key: 'find', section: 'daily', icon: Search, permission: 'view_stock', link: '/items',
    steps: [
      { who: 'me', icon: ScanLine },
      { who: 'app', icon: Smartphone },
    ],
  },
  {
    key: 'debt', section: 'daily', icon: HandCoins, permission: 'sell', link: '/customers',
    steps: [
      { who: 'me', icon: Search },
      { who: 'me', icon: Banknote },
      { who: 'app', icon: TrendingDown },
    ],
  },
  {
    key: 'return', section: 'daily', icon: Undo2, permission: 'sell', link: '/sales',
    steps: [
      { who: 'me', icon: Receipt },
      { who: 'me', icon: PackageCheck },
      { who: 'me', icon: Banknote },
      { who: 'app', icon: RefreshCw },
    ],
  },
  {
    key: 'receive', section: 'daily', icon: Package, permission: 'receive_batch', link: '/batches',
    steps: [
      { who: 'me', icon: FilePlus },
      { who: 'me', icon: ScanLine },
      { who: 'app', icon: TriangleAlert },
      { who: 'owner', icon: Tag },
      { who: 'app', icon: PackageCheck },
    ],
  },
  {
    key: 'walkIn', section: 'daily', icon: UserRound, permission: 'buy_walk_in', link: '/purchases/walk-in',
    steps: [
      { who: 'me', icon: ScanLine },
      { who: 'app', icon: TriangleAlert },
      { who: 'me', icon: NotebookPen },
      { who: 'app', icon: PackageCheck },
      { who: 'owner', icon: CircleCheck },
    ],
  },
  {
    key: 'partner', section: 'daily', icon: Store, permission: 'consign', link: '/partners',
    steps: [
      { who: 'me', icon: ScanLine },
      { who: 'me', icon: Tag },
      { who: 'app', icon: Store },
      { who: 'partner', icon: Phone },
      { who: 'me', icon: CircleCheck },
      { who: 'me', icon: Undo2 },
    ],
  },
  {
    key: 'partnerPay', section: 'daily', icon: Wallet, permission: 'consign', link: '/partners',
    steps: [
      { who: 'app', icon: Calculator },
      { who: 'me', icon: Banknote },
      { who: 'app', icon: CircleCheck },
    ],
  },
  {
    key: 'transfer', section: 'daily', icon: ArrowLeftRight, permission: 'transfer_stock', link: '/transfers/new',
    steps: [
      { who: 'me', icon: MapPin },
      { who: 'me', icon: ScanLine },
      { who: 'app', icon: PackageCheck },
    ],
  },
  {
    key: 'count', section: 'daily', icon: ClipboardCheck, permission: 'stock_count', link: '/stock-counts',
    steps: [
      { who: 'me', icon: MapPin },
      { who: 'me', icon: ScanLine },
      { who: 'app', icon: ListChecks },
    ],
  },
  {
    key: 'closeDay', section: 'owner', icon: CalendarCheck, permission: 'close_day', link: '/close-day',
    steps: [
      { who: 'me', icon: ListChecks },
      { who: 'me', icon: CircleCheck },
      { who: 'me', icon: Banknote },
      { who: 'app', icon: Scale },
      { who: 'me', icon: Lock },
    ],
  },
  {
    key: 'expense', section: 'owner', icon: Wallet, permission: 'manage_expenses', link: '/expenses',
    steps: [
      { who: 'me', icon: NotebookPen },
      { who: 'app', icon: Hourglass },
      { who: 'me', icon: CircleCheck },
    ],
  },
  {
    key: 'supplierPay', section: 'owner', icon: Truck, permission: 'manage_suppliers', link: '/suppliers',
    steps: [
      { who: 'me', icon: Banknote },
      { who: 'me', icon: Percent },
      { who: 'me', icon: UserRound },
      { who: 'app', icon: TrendingDown },
    ],
  },
  {
    key: 'investorMoney', section: 'owner', icon: Landmark, permission: 'manage_investors', link: '/investors',
    steps: [
      { who: 'me', icon: NotebookPen },
      { who: 'app', icon: Scale },
    ],
  },
  {
    key: 'profit', section: 'owner', icon: Coins, permission: 'view_profit', link: '/reports/profit',
    steps: [
      { who: 'app', icon: Tag },
      { who: 'app', icon: Banknote },
      { who: 'app', icon: Coins },
      { who: 'app', icon: Clock, warn: true },
      { who: 'app', icon: Lock },
    ],
  },
];
