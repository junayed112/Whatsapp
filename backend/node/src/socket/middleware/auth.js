import jwt from 'jsonwebtoken';

/**
 * Socket.IO middleware — verifies the JWT passed in the handshake.
 * The client must send: socket = io(URL, { auth: { token: '<access_token>' } })
 */
const socketAuthMiddleware = (socket, next) => {
  const token = socket.handshake.auth?.token;

  if (!token) {
    return next(new Error('Authentication token missing'));
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);

    if (payload.type !== 'access') {
      return next(new Error('Invalid token type'));
    }

    // Attach user info to socket for use in event handlers
    socket.userId = payload.sub;
    socket.userIdentifier = payload.identifier;

    next();
  } catch {
    next(new Error('Invalid or expired token'));
  }
};

export default socketAuthMiddleware;
