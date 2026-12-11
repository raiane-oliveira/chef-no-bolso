import type { Product } from '@/shared/api/types'
import { env } from '@/shared/config/env'
import { useQuery } from '@tanstack/react-query'

export interface GetProductsParams {
  search?: string
  category?: string
  featured?: boolean
  bestSellers?: boolean
  page?: number
  limit?: number
}

export interface GetProductsResponse {
  products: Product[]
  total: number
  page: number
  totalPages: number
}

const API_URL = env.VITE_API_URL || 'http://localhost:3333'

async function getProducts(
  params: GetProductsParams,
  signal?: AbortSignal,
): Promise<GetProductsResponse> {
  const searchParams = new URLSearchParams()

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== '') {
      searchParams.set(key, String(value))
    }
  })

  const response = await fetch(
    `${API_URL}/products?${searchParams.toString()}`,
    { signal },
  )

  if (!response.ok) {
    throw new Error('Não foi possível carregar os produtos')
  }

  return response.json()
}

export function useProducts(params: GetProductsParams = {}) {
  return useQuery({
    queryKey: ['products', params],
    queryFn: ({ signal }) => getProducts(params, signal),
  })
}
