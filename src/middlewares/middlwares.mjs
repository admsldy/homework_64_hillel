export function logRequests(req, res, next) {
  console.log(`${new Date().toISOString()} - ${req.method} request to ${req.url}`);
  next();
}

export function validateUserInput(req, res, next) {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).send('Missing required fields: email and password');
  }
  next();
}

export function bookAccess(req, res, next) {
  const role = req.headers['role'];
  if (role !== 'admin') {
    return res.status(403).send('Forbidden.');
  }
  next();
}

export default function ensureAuthenticated(req, res, next) {
  if (req.isAuthenticated()) {
    return next();
  }

  res.status(401).send('Unauthorized');
}




