Below you’ll find your challenge. As mentioned, the exercise is 60 minutes long and is designed to evaluate your ability to architect, implement, and reason about reusable components and user interactions in a modern frontend environment.

If you have any questions, feel free to reach out.

Goal

Build a small React + TypeScript feature that demonstrates clean component design, reusability, and basic data interaction.

Requirements

1. Create a reusable component <UserCard />

Props: name, role, status, avatarUrl

Must support two layouts: compact and full

Must be responsive (mobile → desktop)

Create a screen/page called Users

Fetch mock data from the public API:

https://jsonplaceholder.typicode.com/users

Map the data into <UserCard /> components

Include a filter input that filters by name (client-side only)

Add one unit test (React Testing Library)

Test that filtering works (e.g., typing reduces the number of displayed results)

Styling perfection is not required — we’re evaluating structure, clarity, and component design, not fancy CSS.

Deliverable

Send a public GitHub repository link or a ZIP file with your project.

Acceptance Criteria

Reusable component with two layout variants (compact / full)

Users screen fetches and renders the list

Filter input works and is covered by one test

Clean file structure and readable TypeScript/React code

Optional (Bonus Points)

Storybook or component documentation

Simple design system usage (tokens, theme, spacing scale)

Custom hooks (e.g., useUsers())
