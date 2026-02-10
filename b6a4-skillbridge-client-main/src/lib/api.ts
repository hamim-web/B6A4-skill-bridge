const getAuthToken = (): string | null => {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('skillbridge-token');
};

const getApiBaseUrl = (): string => {
  return process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5000/api/v1';
};

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  body?: object | null;
  headers?: Record<string, string>;
  // Add other fetch options as needed
}

export const api = async <T>(endpoint: string, options: RequestOptions = {}): Promise<T> => {
  const { method = 'GET', body = null, headers = {} } = options;

  const authToken = getAuthToken();
  const defaultHeaders: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (authToken) {
    defaultHeaders['Authorization'] = `Bearer ${authToken}`;
  }

  const config: RequestInit = {
    method,
    headers: { ...defaultHeaders, ...headers },
    body: body ? JSON.stringify(body) : null,
  };

  try {
    const response = await fetch(`${getApiBaseUrl()}/${endpoint}`, config);

    if (!response.ok) {
      // Try to parse error response from the server
      const errorData = await response.json().catch(() => ({ message: 'An unknown error occurred' }));
      throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
    }
    
    // Handle cases with no content
    if (response.status === 204) {
        return {} as T;
    }

    return await response.json() as T;
  } catch (error) {
    console.error('API call failed:', error);
    // Re-throw the error so it can be caught by the caller (e.g., in a try/catch block or by React Query)
    throw error;
  }
};
