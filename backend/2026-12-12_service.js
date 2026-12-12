// Type      : Backend Utility
// Date      : 2026-12-12
// ───────────────────────────────────────────────────────
const { Server, Socket } = require('socket.io');

/**
 * Manages WebSocket events, room subscriptions, and online user tracking.
 */
class RoomManager {
  /**
   * Initializes the RoomManager with a Socket.io server instance.
   * @param {Server} io - The Socket.io server instance.
   */
  constructor(io) {
    if (!io) {
      throw new Error('Socket.io server instance is required for RoomManager');
    }
    this.io = io;
    this.roomUsers = new Map();
  }

  /**
   * Registers all socket event listeners for a newly connected client.
   * @param {Socket} socket - The connected socket instance.
   */
  handleConnection(socket) {
    const userId = socket.handshake.auth?.userId || socket.id;

    socket.on('join_room', async ({ room }, callback) => {
      try {
        if (!room || typeof room !== 'string') {
          return callback?.({ success: false, error: 'Invalid room name provided' });
        }

        await socket.join(room);

        if (!this.roomUsers.has(room)) {
          this.roomUsers.set(room, new Set());
        }
        this.roomUsers.get(room).add(userId);

        this.io.to(room).emit('user_joined', {
          userId,
          room,
          onlineCount: this.roomUsers.get(room).size,
          timestamp: new Date().toISOString()
        });

        callback?.({ success: true, room });
      } catch (error) {
        console.error(`Error joining room ${room}:`, error);
        callback?.({ success: false, error: 'Internal server error while joining room' });
      }
    });

    socket.on('leave_room', async ({ room }, callback) => {
      try {
        if (!room || !this.roomUsers.has(room)) {
          return callback?.({ success: false, error: 'Room does not exist or not provided' });
        }

        await socket.leave(room);
        this._removeUserFromRoom(room, userId, socket);

        callback?.({ success: true, room });
      } catch (error) {
        console.error(`Error leaving room ${room}:`, error);
        callback?.({ success: false, error: 'Internal server error while leaving room' });
      }
    });

    socket.on('room_message', async ({ room, message }, callback) => {
      try {
        if (!room || !message) {
          return callback?.({ success: false, error: 'Room and message content are required' });
        }

        if (!socket.rooms.has(room)) {
          return callback?.({ success: false, error: 'You must join the room before broadcasting' });
        }

        const payload = {
          senderId: userId,
          message,
          timestamp: new Date().toISOString()
        };

        this.io.to(room).emit('room_message', payload);
        callback?.({ success: true });
      } catch (error) {
        console.error(`Error broadcasting message to room ${room}:`, error);
        callback?.({ success: false, error: 'Failed to broadcast message' });
      }
    });

    socket.on('disconnect', (reason) => {
      for (const room of socket.rooms) {
        if (room !== socket.id) {
          this._removeUserFromRoom(room, userId, socket);
        }
      }
    });
  }

  /**
   * Internal helper to clean up user tracking when leaving or disconnecting.
   * @private
   * @param {string} room - The room identifier.
   * @param {string} userId - The user identifier.
   * @param {Socket} socket - The socket instance.
   */
  _removeUserFromRoom(room, userId, socket) {
    const users = this.roomUsers.get(room);
    if (users) {
      users.delete(userId);
      if (users.size === 0) {
        this.roomUsers.delete(room);
      } else {
        this.io.to(room).emit('user_left', {
          userId,
          room,
          onlineCount: users.size,
          timestamp: new Date().toISOString()
        });
      }
    }
  }
}

module.exports = RoomManager;
