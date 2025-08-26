import jwt from 'jsonwebtoken';

const JWT_SECRET = 'nip@47';

export const authenticateToken = (req, res, next) => {
  let token = null;

  if (req.headers['authorization']) {
    const authHeader = req.headers['authorization'];
    if (authHeader.startsWith('Bearer ')) {
      token = authHeader.split(' ')[1];
    }
  } else if (req.cookies && req.cookies.token) {
    token = req.cookies.token;
  }

  console.log('Auth token:', token);

  if (!token) {
    return res.status(401).json({ message: 'Access token missing' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      console.error('JWT verification error:', err);
      return res.status(403).json({ message: 'Invalid token' });
    }
    req.user = user;
    next();
  });
};
