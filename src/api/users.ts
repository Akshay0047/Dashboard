import { request } from './client'

export interface User {
  id: number
  firstName: string
  lastName: string
  email: string
  phone: string
  age: number
  gender: string
  image: string
  address: {
    city: string
    state: string
    country: string
  }
  company: {
    name: string
    department: string
    title: string
  }
  username: string
}

export interface UsersResponse {
  users: User[]
  total: number
  skip: number
  limit: number
}

export interface GetUsersParams {
  q?: string
  limit?: number
  skip?: number
}

export function getUsers({ q, limit = 10, skip = 0 }: GetUsersParams): Promise<UsersResponse> {
  const base = q ? `/users/search` : `/users`
  const params = new URLSearchParams({
    limit: String(limit),
    skip: String(skip),
    ...(q ? { q } : {}),
  })
  return request<UsersResponse>(`${base}?${params}`)
}

export function getUserById(id: number): Promise<User> {
  return request<User>(`/users/${id}`)
}
