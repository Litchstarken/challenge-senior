# UserCard Component

Purpose: Displays a user’s avatar, name, role, and status with two layout variants.

Location: `src/components/UserCard.tsx`

## Props

- `name`: string — User’s display name. Required
- `role`: string — Secondary text (e.g., company name or role). Required
- `status`: `'active' | 'inactive'` — Status badge (full layout only). Required
- `avatarUrl`: string — URL to the user’s avatar image. Required
- `layout`: `'compact' | 'full'` — Visual variant. Optional, defaults to `'full'`

## Layout Variants

- `full`: Larger avatar and text; shows a status badge with green/red dot
- `compact`: Smaller avatar and text; status badge hidden to save space

## Accessibility

- The status badge in `full` layout includes `aria-label` set to `status-<active|inactive>` for screen readers.

## Usage

```tsx
import UserCard from '../components/UserCard'

export default function Example() {
  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <UserCard
        name="Leanne Graham"
        role="Romaguera-Crona"
        status="active"
        avatarUrl="https://i.pravatar.cc/80?u=leanne"
        layout="full"
      />

      <UserCard
        name="Ervin Howell"
        role="Deckow-Crist"
        status="inactive"
        avatarUrl="https://i.pravatar.cc/80?u=ervin"
        layout="compact"
      />
    </div>
  )
}
```

## Behavior Notes

- Responsive by default using flex/grid and intrinsic sizing; no external CSS framework required.
- The card sets `data-testid="user-card"` for straightforward testing.

## Integration Example

- See Users page for mapping API data to `UserCard` instances:
  - `src/pages/Users.tsx:83–90` renders a grid of cards
  - Role sourced from `company.name`; status derived from `id` for demo purposes
  - Avatar seeded via `i.pravatar.cc` using `username|id`

## Key References

- Component definition and variants: `src/components/UserCard.tsx:11–75`
- Status badge rendering (full only): `src/components/UserCard.tsx:44–69`
- Users page mapping: `src/pages/Users.tsx:83–90`
- Filter behavior (client-side): `src/pages/Users.tsx:39–43`
- Unit test (filtering): `src/pages/Users.test.tsx:1–33`