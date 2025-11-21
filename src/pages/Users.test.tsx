import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Users from './Users'

const mockUsers = [
  { id: 1, name: 'Leanne Graham', username: 'Bret', email: 'leanne@example.com', company: { name: 'Romaguera-Crona' } },
  { id: 2, name: 'Ervin Howell', username: 'Antonette', email: 'ervin@example.com', company: { name: 'Deckow-Crist' } },
  { id: 3, name: 'Clementine Bauch', username: 'Samantha', email: 'clem@example.com', company: { name: 'Robel-Corkery' } },
]

beforeEach(() => {
  vi.stubGlobal('fetch', vi.fn(async () => ({ ok: true, json: async () => mockUsers } as Response)))
})

afterEach(() => {
  vi.unstubAllGlobals()
})

it('filters users by name', async () => {
  render(<Users />)

  const input = await screen.findByPlaceholderText('Filter by name')
  const getCards = () => screen.queryAllByTestId('user-card')

  expect(getCards().length).toBe(mockUsers.length)

  await userEvent.type(input, 'Leanne')
  expect(getCards().length).toBe(1)

  await userEvent.clear(input)
  await userEvent.type(input, 'xyz')
  expect(getCards().length).toBe(0)
})