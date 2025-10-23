export default function auth(req, res, next) {
  if (!req.session || !req.session.tokens) {
    return res.status(401).json({ message: 'Unauthorized' });
  }
  next();
}
