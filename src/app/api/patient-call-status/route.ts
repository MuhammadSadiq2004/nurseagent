import { NextRequest, NextResponse } from "next/server";

// In-memory store for active calls (in production, use Redis or database)
// This is a simple example - in production you'd want persistent storage
const activeCalls = new Map<string, { roomName: string; callerName: string; startedAt: number }>();

// Export the active calls map so other routes can access it
export { activeCalls };

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const patientId = searchParams.get("patientId");

  if (!patientId) {
    return NextResponse.json({ error: "patientId is required" }, { status: 400 });
  }

  // Check if there's an active call for this patient
  const call = activeCalls.get(patientId);

  if (call) {
    // Check if call is still valid (not older than 60 seconds without being answered)
    const age = Date.now() - call.startedAt;
    if (age > 60000) {
      // Call expired
      activeCalls.delete(patientId);
      return NextResponse.json({ hasIncomingCall: false });
    }

    return NextResponse.json({
      hasIncomingCall: true,
      roomName: call.roomName,
      callerName: call.callerName,
    });
  }

  return NextResponse.json({ hasIncomingCall: false });
}

// POST to initiate a call to a patient (called by nurse)
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { patientId, roomName, callerName } = body;

    if (!patientId || !roomName) {
      return NextResponse.json(
        { error: "patientId and roomName are required" },
        { status: 400 }
      );
    }

    // Store the incoming call
    activeCalls.set(patientId, {
      roomName,
      callerName: callerName || "Healthcare Provider",
      startedAt: Date.now(),
    });

    console.log(`[API] Incoming call registered for patient ${patientId}, room: ${roomName}`);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[API] Error registering call:", error);
    return NextResponse.json({ error: "Failed to register call" }, { status: 500 });
  }
}

// DELETE to clear a call (when answered or declined)
export async function DELETE(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const patientId = searchParams.get("patientId");

  if (!patientId) {
    return NextResponse.json({ error: "patientId is required" }, { status: 400 });
  }

  activeCalls.delete(patientId);
  return NextResponse.json({ success: true });
}
