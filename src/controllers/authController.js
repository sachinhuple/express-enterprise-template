import { v4 as uuidv4 } from 'uuid';

/**
 * Example login controller
 * @param {*} req
 * @param {*} res
 */
export async function login(req, res) {
  const { username } = req.body;
  // fake auth - in real setup validate and issue JWT
  const token = uuidv4();
  req.log.info({ trace_id: req.trace_id, username }, 'User login success');
  return res.json({ token });
}
