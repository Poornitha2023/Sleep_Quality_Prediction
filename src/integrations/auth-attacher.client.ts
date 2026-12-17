import { createMiddleware } from '@tanstack/react-start'
import { getAuthToken } from './auth.client'

export const attachAuthToken = createMiddleware({ type: 'function' }).client(
  async ({ next }) => {
    const token = getAuthToken();
    return next({
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    })
  },
)
