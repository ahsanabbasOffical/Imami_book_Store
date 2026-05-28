// app/api/tts/webhook/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { headers } from 'next/headers';

// Types for TTS webhook payload
interface TTSWebhookPayload {
  jobId: string;
  bookId: string;
  status: 'QUEUED' | 'PROCESSING' | 'COMPLETED' | 'FAILED';
  progress: number;
  currentChapter: number;
  totalChapters: number;
  audioUrl?: string;
  duration?: number;
  fileSize?: number;
  error?: string;
  completedAt?: string;
  metadata?: {
    voiceName: string;
    speakingRate: number;
    pitch: number;
    quality: string;
  };
}

// Store for tracking webhook deliveries (in production, use Redis or database)
const webhookDeliveries = new Map<string, { receivedAt: string, payload: TTSWebhookPayload }>();

// Verify webhook signature (implement based on your ASP.NET backend's signing method)
const verifyWebhookSignature = async (req: NextRequest): Promise<boolean> => {
  const headersList = await headers();
  const signature = headersList.get('x-webhook-signature');
  const timestamp = headersList.get('x-webhook-timestamp');
  
  // Get the raw body
  const rawBody = await req.text();
  
  // TODO: Implement signature verification based on your backend's secret
  // This is a placeholder - implement actual verification
  const expectedSignature = process.env.TTS_WEBHOOK_SECRET;
  
  // For development, you might skip verification
  if (process.env.NODE_ENV === 'development') {
    return true;
  }
  
  // Verify signature (implement your verification logic)
  // const isValid = verifySignature(rawBody, signature, timestamp, expectedSignature);
  
  return true; // Placeholder - implement actual verification
};

// Process completed TTS job
const handleCompletedJob = async (payload: TTSWebhookPayload) => {
  console.log(`TTS job completed: ${payload.jobId} for book ${payload.bookId}`);
  console.log(`Audio URL: ${payload.audioUrl}`);
  console.log(`Duration: ${payload.duration} seconds`);
  console.log(`File size: ${payload.fileSize} bytes`);
  
  // TODO: Update database with audiobook URL
  // await prisma.book.update({
  //   where: { id: payload.bookId },
  //   data: {
  //     audiobookUrl: payload.audioUrl,
  //     ttsStatus: 'COMPLETED',
  //     ttsProgress: 100,
  //   },
  // });
  
  // TODO: Notify author via email/SMS that audiobook is ready
  // await sendNotification(payload.bookId, 'Audiobook generation completed');
  
  // TODO: Trigger any post-processing (e.g., generate preview clips)
  // await generatePreviewClips(payload.audioUrl, payload.bookId);
  
  return { processed: true, action: 'completed' };
};

// Process failed TTS job
const handleFailedJob = async (payload: TTSWebhookPayload) => {
  console.error(`TTS job failed: ${payload.jobId} for book ${payload.bookId}`);
  console.error(`Error: ${payload.error}`);
  
  // TODO: Update database with failure status
  // await prisma.book.update({
  //   where: { id: payload.bookId },
  //   data: {
  //     ttsStatus: 'FAILED',
  //     ttsError: payload.error,
  //   },
  // });
  
  // TODO: Notify author about failure
  // await sendFailureNotification(payload.bookId, payload.error);
  
  // TODO: Queue for retry if needed
  // await queueRetryJob(payload.bookId);
  
  return { processed: true, action: 'failed' };
};

// Process progress update
const handleProgressUpdate = async (payload: TTSWebhookPayload) => {
  console.log(`TTS progress: ${payload.jobId} - ${payload.progress}% (Chapter ${payload.currentChapter}/${payload.totalChapters})`);
  
  // TODO: Update progress in database
  // await prisma.book.update({
  //   where: { id: payload.bookId },
  //   data: {
  //     ttsStatus: 'GENERATING',
  //     ttsProgress: payload.progress,
  //   },
  // });
  
  // TODO: Push real-time update via WebSocket/SignalR
  // await pushProgressUpdate(payload.bookId, payload.progress);
  
  return { processed: true, action: 'progress' };
};

// Process queued job
const handleQueuedJob = async (payload: TTSWebhookPayload) => {
  console.log(`TTS job queued: ${payload.jobId} for book ${payload.bookId}`);
  
  // TODO: Update database status
  // await prisma.book.update({
  //   where: { id: payload.bookId },
  //   data: { ttsStatus: 'QUEUED' },
  // });
  
  return { processed: true, action: 'queued' };
};

// Main webhook handler
export async function POST(req: NextRequest) {
  try {
    // Verify webhook signature for security
    const isValid = await verifyWebhookSignature(req);
    if (!isValid) {
      return NextResponse.json(
        { error: 'Invalid webhook signature' },
        { status: 401 }
      );
    }
    
    // Parse the webhook payload
    const payload: TTSWebhookPayload = await req.json();
    
    // Validate required fields
    if (!payload.jobId || !payload.bookId || !payload.status) {
      return NextResponse.json(
        { error: 'Missing required fields: jobId, bookId, or status' },
        { status: 400 }
      );
    }
    
    // Store delivery record
    webhookDeliveries.set(payload.jobId, {
      receivedAt: new Date().toISOString(),
      payload,
    });
    
    // Clean up old deliveries (keep last 1000)
    if (webhookDeliveries.size > 1000) {
      const firstKey = webhookDeliveries.keys().next().value;
      webhookDeliveries.delete(firstKey);
    }
    
    // Process based on status
    let result;
    switch (payload.status) {
      case 'COMPLETED':
        result = await handleCompletedJob(payload);
        break;
      case 'FAILED':
        result = await handleFailedJob(payload);
        break;
      case 'PROCESSING':
        result = await handleProgressUpdate(payload);
        break;
      case 'QUEUED':
        result = await handleQueuedJob(payload);
        break;
      default:
        return NextResponse.json(
          { error: `Unknown status: ${payload.status}` },
          { status: 400 }
        );
    }
    
    // Return success response
    return NextResponse.json({
      success: true,
      message: `Webhook processed successfully`,
      jobId: payload.jobId,
      status: payload.status,
      ...result,
    }, { status: 200 });
    
  } catch (error) {
    console.error('Webhook processing error:', error);
    
    return NextResponse.json(
      {
        error: 'Internal server error',
        message: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}

// Optional: GET endpoint to check webhook status/deliveries
export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const jobId = searchParams.get('jobId');
  
  if (!jobId) {
    return NextResponse.json({
      totalDeliveries: webhookDeliveries.size,
      deliveries: Array.from(webhookDeliveries.entries()).map(([id, data]) => ({
        jobId: id,
        receivedAt: data.receivedAt,
        status: data.payload.status,
      })),
    });
  }
  
  const delivery = webhookDeliveries.get(jobId);
  if (!delivery) {
    return NextResponse.json(
      { error: `No webhook delivery found for jobId: ${jobId}` },
      { status: 404 }
    );
  }
  
  return NextResponse.json({
    jobId,
    receivedAt: delivery.receivedAt,
    payload: delivery.payload,
  });
}

// Health check endpoint
export async function HEAD() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Webhook-Status': 'active',
      'Webhook-Version': '1.0.0',
    },
  });
}