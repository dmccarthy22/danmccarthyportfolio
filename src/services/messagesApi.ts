export interface Message {
  id: string
  message: string
  author: string
  likeCount: number
  timestamp: string
}

export interface PostMessagePayload {
  author: string
  message: string
}

export interface PageResponse<T> {
  content: T[]
  pageNumber?: number
  size?: number
  totalSize?: number
  totalPages?: number
}

export interface FetchMessagesResult {
  messages: Message[]
  pageNumber: number
  totalPages: number
  totalSize: number
}

export function getApiBaseUrl(): string {
  const url = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'
  return url.replace(/\/$/, '')
}

export async function fetchMessages(page = 0, size = 15): Promise<FetchMessagesResult> {
  const baseUrl = getApiBaseUrl()
  const response = await fetch(`${baseUrl}/messages?page=${page}&size=${size}&sort=timestamp,desc`, {
    headers: {
      Accept: 'application/json',
    },
  })

  if (!response.ok) {
    throw new Error(`Failed to fetch messages: ${response.status} ${response.statusText}`)
  }

  const data = await response.json()

  // Handle both Micronaut Page<Message> structure and plain array fallback
  if (Array.isArray(data)) {
    return {
      messages: data,
      pageNumber: page,
      totalPages: 1,
      totalSize: data.length,
    }
  }

  if (data && Array.isArray(data.content)) {
    return {
      messages: data.content,
      pageNumber: typeof data.pageNumber === 'number' ? data.pageNumber : page,
      totalPages: typeof data.totalPages === 'number' ? data.totalPages : 1,
      totalSize: typeof data.totalSize === 'number' ? data.totalSize : data.content.length,
    }
  }

  return {
    messages: [],
    pageNumber: page,
    totalPages: 1,
    totalSize: 0,
  }
}

export async function createMessage(payload: PostMessagePayload): Promise<Message> {
  const baseUrl = getApiBaseUrl()
  const response = await fetch(`${baseUrl}/messages`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  })

  if (!response.ok) {
    const errorBody = await response.text().catch(() => '')
    throw new Error(errorBody || `Failed to post message (${response.status} ${response.statusText})`)
  }

  return response.json()
}
