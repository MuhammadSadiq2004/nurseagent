import { NextRequest, NextResponse } from "next/server";
import { AccessToken, RoomServiceClient, AgentDispatchClient } from "livekit-server-sdk";

const LIVEKIT_API_KEY = process.env.LIVEKIT_API_KEY;
const LIVEKIT_API_SECRET = process.env.LIVEKIT_API_SECRET;
const LIVEKIT_URL = process.env.LIVEKIT_URL || process.env.NEXT_PUBLIC_LIVEKIT_URL;

export async function POST(req: NextRequest) {
  try {
    if (!LIVEKIT_API_KEY || !LIVEKIT_API_SECRET || !LIVEKIT_URL) {
      return NextResponse.json(
        { error: "LiveKit API credentials not configured" },
        { status: 500 }
      );
    }

    const body = await req.json();
    const { roomName, identity, metadata } = body;

    if (!roomName || !identity) {
      return NextResponse.json(
        { error: "roomName and identity are required" },
        { status: 400 }
      );
    }

    // Create room service client
    const roomService = new RoomServiceClient(LIVEKIT_URL, LIVEKIT_API_KEY, LIVEKIT_API_SECRET);

    // If this is a nurse joining, create room with metadata and dispatch agent
    if (identity.startsWith("nurse")) {
      try {
        // Create room with metadata
        await roomService.createRoom({
          name: roomName,
          metadata: metadata ? JSON.stringify(metadata) : undefined,
          emptyTimeout: 300,
          maxParticipants: 10,
        });
        console.log(`[LiveKit Token] Room created: ${roomName}`);
      } catch (roomErr) {
        // Room might already exist, update metadata
        console.log(`[LiveKit Token] Room may exist: ${roomErr}`);
        try {
          await roomService.updateRoomMetadata(roomName, metadata ? JSON.stringify(metadata) : "{}");
        } catch {
          // Ignore
        }
      }

      // Dispatch agent to the room (only for nurse joining)
      // First check if an agent is already in the room or dispatched
      try {
        const agentDispatch = new AgentDispatchClient(LIVEKIT_URL, LIVEKIT_API_KEY, LIVEKIT_API_SECRET);
        
        // Check existing dispatches
        const existingDispatches = await agentDispatch.listDispatch(roomName);
        const hasActiveAgent = existingDispatches && existingDispatches.length > 0;
        
        // Also check participants for existing agents
        let hasAgentParticipant = false;
        try {
          const participants = await roomService.listParticipants(roomName);
          hasAgentParticipant = participants.some(p => 
            p.identity?.toLowerCase().startsWith("agent-") || 
            p.identity?.toLowerCase().includes("agent")
          );
        } catch {
          // Room might not exist yet
        }
        
        if (hasActiveAgent || hasAgentParticipant) {
          console.log(`[LiveKit Token] Agent already present/dispatched - skipping dispatch for: ${roomName}`);
        } else {
          await agentDispatch.createDispatch(roomName, "");
          console.log(`[LiveKit Token] ✓ Agent dispatched to room: ${roomName}`);
        }
      } catch (dispatchErr) {
        console.error(`[LiveKit Token] Agent dispatch note: ${dispatchErr}`);
        // This is okay - agent might already be dispatched
      }
    }

    // Create access token
    const token = new AccessToken(LIVEKIT_API_KEY, LIVEKIT_API_SECRET, {
      identity,
      ttl: "1h",
    });

    // Grant permissions for the room
    token.addGrant({
      room: roomName,
      roomJoin: true,
      canPublish: true,
      canSubscribe: true,
      canPublishData: true,
    });

    // Set metadata in token
    if (metadata) {
      token.metadata = JSON.stringify(metadata);
    }

    const jwt = await token.toJwt();

    return NextResponse.json({
      token: jwt,
      url: LIVEKIT_URL,
    });
  } catch (error) {
    console.error("[LiveKit Token] Error:", error);
    return NextResponse.json(
      { error: "Failed to generate token" },
      { status: 500 }
    );
  }
}
