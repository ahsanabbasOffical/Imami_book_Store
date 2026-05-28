// app/api/proxy/[...path]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth/auth-options';

// Configuration
const BACKEND_URL = process.env.BACKEND_API_URL || 'http://localhost:5000/api';
const TIMEOUT_MS = 30000; // 30 seconds timeout

// Routes that don't require authentication
const publicRoutes = [
  '/auth/login',
  '/auth/register',
  '/books',
  '/books/',
  '/authors',
  '/authors/',
  '/genres',
  '/search',
  '/health',
  '/ping',
];

// Helper to check if route is public
const isPublicRoute = (path: string): boolean => {
  return publicRoutes.some(route => path.startsWith(route));
};

// Helper to add timeout to fetch
const fetchWithTimeout = async (url: string, options: RequestInit, timeout: number): Promise<Response> => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);
  
  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    });
    clearTimeout(timeoutId);
    return response;
  } catch (error) {
    clearTimeout(timeoutId);
    if (error instanceof Error && error.name === 'AbortError') {
      throw new Error('Request timeout');
    }
    throw error;
  }
};

// Helper to clean URL (remove duplicate slashes)
const cleanUrl = (url: string): string => {
  return url.replace(/([^:]\/)\/+/g, '$1');
};

// GET handler - params is now a Promise
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ path: string[] }> }
) {
  try {
    const { path } = await params;
    const pathString = path.join('/');
    const queryString = req.nextUrl.searchParams.toString();
    const fullPath = queryString ? `${pathString}?${queryString}` : pathString;
    
    // Get session for authentication
    const session = await getServerSession(authOptions);
    const accessToken = (session?.user as any)?.accessToken || session?.user?.accessToken;
    
    // Build backend URL
    let backendUrl = `${BACKEND_URL}/${fullPath}`;
    backendUrl = cleanUrl(backendUrl);
    
    // Prepare headers
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };
    
    // Add authorization token if not public route
    if (!isPublicRoute(pathString) && accessToken) {
      headers['Authorization'] = `Bearer ${accessToken}`;
    }
    
    // Forward important headers
    const clientIp = req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip');
    if (clientIp) {
      headers['X-Forwarded-For'] = clientIp;
    }
    
    const userAgent = req.headers.get('user-agent');
    if (userAgent) {
      headers['User-Agent'] = userAgent;
    }
    
    // Make request to backend
    const response = await fetchWithTimeout(backendUrl, {
      method: 'GET',
      headers,
      cache: 'no-store',
    }, TIMEOUT_MS);
    
    // Get response data
    const data = await response.json();
    
    // Return response with same status
    return NextResponse.json(data, {
      status: response.status,
      headers: {
        'Cache-Control': 'no-cache, no-store, must-revalidate',
      },
    });
    
  } catch (error) {
    console.error('Proxy GET error:', error);
    
    if (error instanceof Error && error.message === 'Request timeout') {
      return NextResponse.json(
        { error: 'Backend service timeout', message: 'The request took too long to process' },
        { status: 504 }
      );
    }
    
    return NextResponse.json(
      { error: 'Proxy error', message: 'Failed to connect to backend service' },
      { status: 502 }
    );
  }
}

// POST handler - params is now a Promise
export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ path: string[] }> }
) {
  try {
    const { path } = await params;
    const pathString = path.join('/');
    const queryString = req.nextUrl.searchParams.toString();
    const fullPath = queryString ? `${pathString}?${queryString}` : pathString;
    
    // Get session for authentication
    const session = await getServerSession(authOptions);
    const accessToken = (session?.user as any)?.accessToken || session?.user?.accessToken;
    
    // Build backend URL
    let backendUrl = `${BACKEND_URL}/${fullPath}`;
    backendUrl = cleanUrl(backendUrl);
    
    // Get request body
    let body: any;
    const contentType = req.headers.get('content-type');
    
    if (contentType?.includes('multipart/form-data')) {
      body = await req.formData();
    } else if (contentType?.includes('application/json')) {
      body = await req.json();
    } else {
      body = await req.text();
    }
    
    // Prepare headers
    const headers: HeadersInit = {};
    
    // Don't set Content-Type for FormData (browser will set with boundary)
    if (!contentType?.includes('multipart/form-data')) {
      headers['Content-Type'] = contentType || 'application/json';
    }
    
    // Add authorization token if not public route
    if (!isPublicRoute(pathString) && accessToken) {
      headers['Authorization'] = `Bearer ${accessToken}`;
    }
    
    // Forward client info
    const clientIp = req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip');
    if (clientIp) {
      headers['X-Forwarded-For'] = clientIp;
    }
    
    // Make request to backend
    const response = await fetchWithTimeout(backendUrl, {
      method: 'POST',
      headers,
      body: body instanceof FormData ? body : JSON.stringify(body),
      cache: 'no-store',
    }, TIMEOUT_MS);
    
    // Get response data
    let data;
    const responseContentType = response.headers.get('content-type');
    if (responseContentType?.includes('application/json')) {
      data = await response.json();
    } else {
      data = await response.text();
    }
    
    // Return response with same status
    return NextResponse.json(data, {
      status: response.status,
    });
    
  } catch (error) {
    console.error('Proxy POST error:', error);
    
    if (error instanceof Error && error.message === 'Request timeout') {
      return NextResponse.json(
        { error: 'Backend service timeout', message: 'The request took too long to process' },
        { status: 504 }
      );
    }
    
    return NextResponse.json(
      { error: 'Proxy error', message: 'Failed to connect to backend service' },
      { status: 502 }
    );
  }
}

// PUT handler - params is now a Promise
export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ path: string[] }> }
) {
  try {
    const { path } = await params;
    const pathString = path.join('/');
    const queryString = req.nextUrl.searchParams.toString();
    const fullPath = queryString ? `${pathString}?${queryString}` : pathString;
    
    // Get session for authentication
    const session = await getServerSession(authOptions);
    const accessToken = (session?.user as any)?.accessToken || session?.user?.accessToken;
    
    // Build backend URL
    let backendUrl = `${BACKEND_URL}/${fullPath}`;
    backendUrl = cleanUrl(backendUrl);
    
    // Get request body
    const body = await req.json();
    
    // Prepare headers
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };
    
    // Add authorization token
    if (accessToken) {
      headers['Authorization'] = `Bearer ${accessToken}`;
    }
    
    // Make request to backend
    const response = await fetchWithTimeout(backendUrl, {
      method: 'PUT',
      headers,
      body: JSON.stringify(body),
      cache: 'no-store',
    }, TIMEOUT_MS);
    
    // Get response data
    const data = await response.json();
    
    // Return response with same status
    return NextResponse.json(data, {
      status: response.status,
    });
    
  } catch (error) {
    console.error('Proxy PUT error:', error);
    return NextResponse.json(
      { error: 'Proxy error', message: 'Failed to connect to backend service' },
      { status: 502 }
    );
  }
}

// PATCH handler - params is now a Promise
export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ path: string[] }> }
) {
  try {
    const { path } = await params;
    const pathString = path.join('/');
    const queryString = req.nextUrl.searchParams.toString();
    const fullPath = queryString ? `${pathString}?${queryString}` : pathString;
    
    // Get session for authentication
    const session = await getServerSession(authOptions);
    const accessToken = (session?.user as any)?.accessToken || session?.user?.accessToken;
    
    // Build backend URL
    let backendUrl = `${BACKEND_URL}/${fullPath}`;
    backendUrl = cleanUrl(backendUrl);
    
    // Get request body
    const body = await req.json();
    
    // Prepare headers
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };
    
    // Add authorization token
    if (accessToken) {
      headers['Authorization'] = `Bearer ${accessToken}`;
    }
    
    // Make request to backend
    const response = await fetchWithTimeout(backendUrl, {
      method: 'PATCH',
      headers,
      body: JSON.stringify(body),
      cache: 'no-store',
    }, TIMEOUT_MS);
    
    // Get response data
    const data = await response.json();
    
    // Return response with same status
    return NextResponse.json(data, {
      status: response.status,
    });
    
  } catch (error) {
    console.error('Proxy PATCH error:', error);
    return NextResponse.json(
      { error: 'Proxy error', message: 'Failed to connect to backend service' },
      { status: 502 }
    );
  }
}

// DELETE handler - params is now a Promise
export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ path: string[] }> }
) {
  try {
    const { path } = await params;
    const pathString = path.join('/');
    const queryString = req.nextUrl.searchParams.toString();
    const fullPath = queryString ? `${pathString}?${queryString}` : pathString;
    
    // Get session for authentication
    const session = await getServerSession(authOptions);
    const accessToken = (session?.user as any)?.accessToken || session?.user?.accessToken;
    
    // Build backend URL
    let backendUrl = `${BACKEND_URL}/${fullPath}`;
    backendUrl = cleanUrl(backendUrl);
    
    // Prepare headers
    const headers: HeadersInit = {};
    
    // Add authorization token
    if (accessToken) {
      headers['Authorization'] = `Bearer ${accessToken}`;
    }
    
    // Make request to backend
    const response = await fetchWithTimeout(backendUrl, {
      method: 'DELETE',
      headers,
      cache: 'no-store',
    }, TIMEOUT_MS);
    
    // Get response data
    let data;
    const contentType = response.headers.get('content-type');
    if (contentType?.includes('application/json')) {
      data = await response.json();
    } else {
      data = await response.text();
    }
    
    // Return response with same status
    return NextResponse.json(data, {
      status: response.status,
    });
    
  } catch (error) {
    console.error('Proxy DELETE error:', error);
    return NextResponse.json(
      { error: 'Proxy error', message: 'Failed to connect to backend service' },
      { status: 502 }
    );
  }
}

// OPTIONS handler for CORS preflight
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Requested-With',
      'Access-Control-Max-Age': '86400',
    },
  });
}