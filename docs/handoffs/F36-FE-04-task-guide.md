Working tree: main repo, `client/` only (no server change, no new dependency). Follow `CLAUDE.md`,
`.claude/agents/frontend-developer.md` and `docs/rules/frontend.md`. Do not commit.
Replaces F36-FE-02 and F36-FE-03 completely. Designed by Claude (Fable), built by Opus.

# F36-FE-04 — "How do I…?" task guide (rebuild from scratch, dead simple)

## Who this is for (read this twice)

The people who use this app sell phones at a bazaar. They are **not** computer people. Many read
slowly on a screen and will not explore. The owner looked at the previous version (a map of boxes,
role filter chips, rule codes like FR-2, a side panel of small text) and rejected it.

So: **no map, no filter, no chart, no calculator, no codes, no pills to decode, no small grey
text.** One idea only: *"What do you want to do?" → tap it → see the steps one at a time.*

Every design choice below serves that reader. If something is not needed to follow the steps,
leave it out.

PRD: **FR-32** (rewritten for this version: everyone can open the guide and sees only the tasks
their permissions allow; seller tasks never mention cost or profit, FR-29).

Fact-check corrections applied after this spec was written: the `transfer` link is `/transfers/new`;
a tenth daily task `find` ("Find a phone", Search, `view_stock`, `/items`) sits right after `sell`:
(1) me · ScanLine · "Scan the phone, or type its code in the box at the top." (2) app · Smartphone ·
"The program opens the phone: where it is and whether it is sold."; the seller-text test checks the
words cost and profit only.

## Delete first

- Everything in `client/src/pages/guide/` (model/, lib/, ui/, all spec files). Start empty.
- The whole `guide` namespace in `en.json`, `ru.json`, `uz.json`. Start empty.
- `client/src/widgets/app-shell/ui/HelpDialog.tsx` and the whole `help` namespace in the three
  locale files. The "?" button in the header (`AppHeader.tsx`) becomes a plain link to `/guide`
  (same icon, same `aria-label`; use the new `guide.title` text for the label).

## Route and navigation (everyone can open it)

- Route `guide` must be reachable by **every logged-in user** (render it like the home page
  `index` route: inside `ProtectedRoute`/`AppShell` but with no permission). Remove it from the
  permission table in `client/src/app/routes/index.tsx`.
- Sidebar (`widgets/app-shell/model/navConfig.ts`): remove the `/guide` item from the `settings`
  group. Show it for everyone directly under Home, outside the collapsible groups, the same way
  `HOME_NAV_ITEM` is shown (icon `CircleHelp`, label `nav.guide`).
- Command palette (`features/command-search/model/useCommandItems.ts`): the guide entry is shown
  to everyone (move it out of the `view_profit` block).
- `nav.guide`: en "How to work", ru "Как работать", uz "Qanday ishlash kerak".

## The page

```
How to work                                  ← h1, big
Tap what you want to do.                     ← one line, 16px

EVERY DAY                                    ← section title
[ 🛒 Sell a phone ] [ 💵 Customer pays a debt ] [ ↩ Customer returns a phone ] ...

FOR THE OWNER                                ← only if the user may see at least one of its tasks
[ 📅 Close the day ] [ 🧾 Write an expense ] ...
```

- Task card = one big button: icon 28 px in a 56 px soft circle (`bg-studio-mist`), title 16–17 px
  `font-medium text-ink`, nothing else. Min height 96 px, whole card is the tap target.
  Grid: 1 column on phones, 2 from `sm`, 3 from `lg`. Generous gaps.
- A task is shown only if the user has its permission (`useAuthStore(s => s.hasPermission)` from
  `@/entities/session`, as the sidebar does). A section with no visible task is not rendered.
- No search, no filter, no tabs.

### Tap a card → the steps, one at a time

Opens a `Dialog` (`@/shared/ui`), `max-w-md`, comfortable padding. On phones it should fill most
of the screen. Inside, top to bottom:

1. Task title (DialogTitle) and "Step 2 of 5" in plain words (DialogDescription).
2. A row of progress dots (current = ink, others = control-gray). Decorative, `aria-hidden`.
3. **Big icon** of the step: 40 px icon in a 96 px circle. Circle colour says who does it:
   - `me` (the reader): `bg-apple-blue/15`, icon `text-apple-blue`
   - `owner`: `bg-ink`, icon `text-white dark:text-black`
   - `app` (the program does it by itself): `bg-control-gray`, icon `text-ink`
   - `partner`: `bg-launch-orange/10`, icon `text-launch-orange`
4. **Who** in one or two words, 14 px, under the circle: "You" / "The owner" / "The program does
   it" / "The partner shop" (`guide.who.*`).
5. **The sentence**: 18–20 px, `text-ink`, centred, max ~2 lines. This is the main thing on screen.
6. Optional **warning line** (only where listed below): amber/orange tinted box
   (`bg-launch-orange/10 text-launch-orange`), `TriangleAlert` icon, 15 px text.
7. Buttons, large (`h-12`, full width on phones): **Back** (outline, hidden on step 1) and
   **Next** (primary, ink). On the last step **Next** is replaced by **Open this page**
   (primary; closes the dialog and navigates to the task's `link`), and a secondary **Close**.

Left/Right arrow keys move between steps; Esc closes (Dialog already does). Step change: a 150 ms
fade only, `motion-reduce:transition-none`. Opening a task always starts at step 1.
Must be readable in light and dark mode (tokens only, as listed above).

## Files (keep it this small)

```
pages/guide/
  index.ts                 export * from './ui/GuidePage'
  model/tasks.ts           Task[] : key, section, icon, permission, link, steps[{ who, icon, warn? }]
  model/tasks.spec.ts      every key the model points to exists in en.json; no unused guide.* key;
                           every task link is a route that exists; no seller task text contains
                           the words cost / profit / investor (checked on en.json)
  ui/GuidePage.tsx         header + sections of cards + the dialog state (useState)
  ui/TaskCard.tsx
  ui/TaskSteps.tsx         the dialog
```

Text only in the locale files: `guide.title`, `guide.subtitle`, `guide.sections.daily|owner`,
`guide.who.me|owner|app|partner`, `guide.stepOf` ("Step {{n}} of {{total}}"), `guide.back`,
`guide.next`, `guide.open`, `guide.close`, `guide.tasks.<key>.title`, `.s1…`, `.w<n>` (warning of
step n). Files ≤ 300 lines, functions ≤ 50, no `any`, comments on exports.

## The tasks (English is final; facts were checked against the server — do not add or change facts)

Format: `who` · icon · sentence · (⚠ warning).

### Section `daily` — "Every day"

**`sell` — "Sell a phone"** · icon ShoppingCart · permission `sell` · link `/sell`
1. me · ScanLine · "Scan the phone."
2. app · Smartphone · "The screen shows the phone and its lowest price."
3. me · Banknote · "Type the price and choose cash or card." ⚠ "You cannot sell below the lowest price. Ask the owner."
4. me · UserPlus · "If the customer does not pay everything, write their name and phone number."
5. me · Printer · "Give the receipt."
6. owner · CircleCheck · "The owner checks the sale at the end of the day."

**`debt` — "Customer pays a debt"** · HandCoins · `sell` · `/customers`
1. me · Search · "Find the customer."
2. me · Banknote · "Type how much they paid. Any amount is fine."
3. app · TrendingDown · "The debt gets smaller by itself. At zero, the debt is closed."

**`return` — "Customer returns a phone"** · Undo2 · `sell` · `/sales`
1. me · Receipt · "Find the sale and press Return."
2. me · PackageCheck · "Choose: the phone goes back on the shelf, or it is broken."
3. me · Banknote · "Type how much money you gave back."
4. app · RefreshCw · "The program fixes the stock and the debt by itself."

**`receive` — "Goods arrived"** · Package · `receive_batch` · `/batches`
1. me · FilePlus · "Open a new batch: who sent it, the date and whose goods they are."
2. me · ScanLine · "Choose the model and scan every phone, one by one."
3. app · TriangleAlert · "If a code is already in the program, it warns you."
4. owner · Tag · "The owner types the prices."
5. app · PackageCheck · "The phones are now in stock."

**`walkIn` — "Buy a phone from a person"** · UserRound · `buy_walk_in` · `/purchases/walk-in`
1. me · ScanLine · "Scan the phone or type its IMEI."
2. app · TriangleAlert · "If this phone was here before, the program tells you."
3. me · NotebookPen · "Write the seller's name, phone number, the price and the phone's condition."
4. app · PackageCheck · "The phone is now in stock and can be sold."
5. owner · CircleCheck · "The owner confirms that the money was paid."

**`partner` — "Give phones to a partner shop"** · Store · `consign` · `/partners`
1. me · ScanLine · "Choose the shop and scan the phones."
2. me · Tag · "Set the lowest price for each phone. You can add a return date."
3. app · Store · "The phones are still ours. They are only staying at the partner."
4. partner · Phone · "The partner calls when a phone is sold."
5. me · CircleCheck · "Mark that phone as sold."
6. me · Undo2 · "Phones that were not sold come back to stock."

**`partnerPay` — "Partner shop pays"** · Wallet · `consign` · `/partners`
1. app · Calculator · "The program shows how much the shop owes."
2. me · Banknote · "Type how much they paid."
3. app · CircleCheck · "When everything is paid, the phone counts as sold."

**`transfer` — "Move phones to another place"** · ArrowLeftRight · `transfer_stock` · `/transfers/new`
1. me · MapPin · "Choose from where and to where."
2. me · ScanLine · "Scan the phones."
3. app · PackageCheck · "The phones are in the new place at once."

**`count` — "Count the stock"** · ClipboardCheck · `stock_count` · `/stock-counts`
1. me · MapPin · "Choose the place and start the count."
2. me · ScanLine · "Scan everything on the shelf."
3. app · ListChecks · "The program shows what is missing and what is extra."

### Section `owner` — "For the owner"

**`closeDay` — "Close the day"** · CalendarCheck · `close_day` · `/close-day`
1. me · ListChecks · "Look at everything that happened today."
2. me · CircleCheck · "Confirm the sales, the payouts and the expenses."
3. me · Banknote · "Count the cash and the card money and type the amounts."
4. app · Scale · "The program shows if money is missing or extra."
5. me · Lock · "Close the day. A new day opens by itself."

**`expense` — "Write an expense"** · Wallet · `manage_expenses` · `/expenses`
1. me · NotebookPen · "Write the expense and choose its type."
2. app · Hourglass · "It waits for your decision."
3. me · CircleCheck · "Confirm it and it lowers the profit. Leave it out and it does not."

**`supplierPay` — "Pay a supplier"** · Truck · `manage_suppliers` · `/suppliers`
1. me · Banknote · "Open the supplier and type how much you sent."
2. me · Percent · "Type the transfer fee, if there was one."
3. me · UserRound · "If it was an investor's money, choose the investor."
4. app · TrendingDown · "What you owe the supplier gets smaller."

**`investorMoney` — "Investor money"** · Landmark · `manage_investors` · `/investors`
1. me · NotebookPen · "Write the money an investor gives you, and the money you give back."
2. app · Scale · "The program shows who owes whom."

**`profit` — "How the profit is shared"** · Coins · `view_profit` · `/reports/profit`
1. app · Tag · "Bought for $1,000, plus $30 for delivery. The phone cost $1,030."
2. app · Banknote · "Sold for $1,200. The profit is $170."
3. app · Coins · "The investor gets 70%: $119. You keep $51."
4. app · Clock · "Profit counts only when the phone is fully paid." ⚠ "A phone sold on debt or staying at a partner gives no profit yet."
5. app · Lock · "Old sales never change, even if you change the share later."

In owner tasks `me` is the owner, so the label still reads "You".

## Translations (this matters more than the code)

Write Uzbek (Latin) and Russian the way people talk at the bazaar: short, everyday words, the
polite "siz" form in Uzbek, no office language, no English loanwords where a common word exists.
Use the words the app already shows for the same things (look up page names and status names in
the locale files: "Mavjud", "Nasiya", "Sotilgan", "Partiya", "Hamkor"), so the guide matches what
is on screen. Keep every sentence as short as the English one. Money stays as `$1,000`.

## Acceptance

- `/guide` shows only big task cards in one or two sections. No map, filter, chart, calculator or
  rule code anywhere.
- A Staff user sees the ten "Every day" tasks and no "For the owner" section; no text they can
  open mentions cost, profit or investors. Admin sees both sections.
- Tapping a card shows one step per screen with a big icon, who does it and one sentence; Next/Back
  work, arrow keys work, the last step offers "Open this page" which goes to the right page.
- The header "?" button and the sidebar item under Home both open `/guide`, for every role.
- Text is at least 16 px everywhere on the page; every tap target at least 48 px high.
- 360 px wide: one column of cards, dialog fits, no sideways scroll. Light and dark both readable.
- From `client/`: `pnpm run lint`, `pnpm run build`, `pnpm test` pass.
