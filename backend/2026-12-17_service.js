// Type      : Backend Utility
// Date      : 2026-12-17
// ───────────────────────────────────────────────────────
const { Server, Socket } = require('socket.io');

class RoomManager {
    #io;
    #roomUsers;

    /**
     * Initializes the RoomManager with a Socket.io server instance.
     * @param {Server} io - The Socket.io server instance.
     */
    constructor(io) {
        if (!io) {
            throw new Error('Socket.io server instance is required for RoomManager.');
        }
        this.#io = io;
        this.#roomUsers = new Map();
    }

    /**
     * Registers all WebSocket event handlers for a connected socket.
     * @param {Socket} socket - The connected socket instance.
     */
    handleConnection(socket) {
        socket.on('join_room', async ({ room, username }, callback) => {
            try {
                if (!room || !username) {
                    return callback?.({ success: false, error: 'Room and username are required.' });
                }

                await socket.join(room);
                
                if (!this.#roomUsers.has(room)) {
                    this.#roomUsers.set(room, new Map());
                }
                this.#roomUsers.get(room).set(socket.id, username);

                const onlineUsers = Array.from(this.#roomUsers.get(room).values());
                
                this.#io.to(room).emit('room_users_update', { room, users: onlineUsers });
                socket.to(room).emit('user_joined', { username, timestamp: Date.now() });

                callback?.({ success: true, users: onlineUsers });
            } catch (error) {
                console.error(`Error joining room ${room}:`, error);
                callback?.({ success: false, error: 'Internal server error while joining room.' });
            }
        });

        socket.on('room_message', async ({ room, message }, callback) => {
            try {
                if (!room || !message) {
                    return callback?.({ success: false, error: 'Room and message content are required.' });
                }

                const roomMap = this.#roomUsers.get(room);
                const username = roomMap?.get(socket.id);

                if (!username) {
                    return callback?.({ success: false, error: 'You are not a member of this room.' });
                }

                const payload = { username, message, timestamp: Date.now() };
                this.#io.to(room).emit('receive_message', payload);
                callback?.({ success: true });
            } catch (error) {
                console.error(`Error broadcasting message to room ${room}:`, error);
                callback?.({ success: false, error: 'Internal server error while sending message.' });
            }
        });

        socket.on('leave_room', async ({ room }, callback) => {
            try {
                if (!room) {
                    return callback?.({ success: false, error: 'Room is required.' });
                }

                await this.#cleanupSocketFromRoom(socket, room);
                callback?.({ success: true });
            } catch (error) {
                console.error(`Error leaving room ${room}:`, error);
                callback?.({ success: false, error: 'Internal server error while leaving room.' });
            }
        });

        socket.on('disconnect', async () => {
            try {
                for (const room of socket.rooms) {
                    if (room !== socket.id) {
                        await this.#cleanupSocketFromRoom(socket, room);
                    }
                }
            } catch (error) {
                console.error(`Error during disconnect cleanup for socket ${socket.id}:`, error);
            }
        });
    }

    /**
     * Internal helper to clean up socket state from a specific room.
     * @param {Socket} socket - The socket instance.
     * @param {string} room - The room identifier.
     */
    async #cleanupSocketFromRoom(socket, room) {
        await socket.leave(room);
        const roomMap = this.#roomUsers.get(room);
        
        if (roomMap) {
            const username = roomMap.get(socket.id);
            roomMap.delete(socket.id);

            if (roomMap.size === 0) {
                this.#roomUsers.delete(room);
            } else if (username) {
                const onlineUsers = Array.from(roomMap.values());
                this.#io.to(room).emit('room_users_update', { room, users: onlineUsers });
                socket.to(room).emit('user_left', { username, timestamp: Date.now() });
            }
        }
    }
}

module.exports = RoomManager;
