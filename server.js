const 【entity-express¦canonical_name=express】 = require('【entity-express¦canonical_name=express】');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const app = 【entity-express¦canonical_name=express】();
app.use(cors());
app.use(【entity-express¦canonical_name=express】.json());
const SECRET = 'erning-super-secret-12345';
let users = [];
app.get('/', (req, res) => res.json({ ok: true, msg: 'erning backend running' }));
app.post('/api/auth/register', (req, res) => {
  const { name, phone, password } = req.body;
  if (!phone || !password) return res.json({ success: false, msg: 'phone password chahiye' });
  if (users.find(u => u.phone === phone)) return res.json({ success: false, msg: 'user already hai' });
  let user = { id: Date.now(), name, phone, password };
  users.push(user);
  const token = jwt.sign({ id: user.id, phone }, SECRET);
  return res.json({ success: true, token, user: { id: user.id, name, phone } });
});
app.post('/api/auth/login', (req, res) => {
  const { phone, password } = req.body;
  let user = users.find(u => u.phone === phone && u.password === password);
  if (!user) return res.json({ success: false, msg: 'galat phone ya password' });
  const token = jwt.sign({ id: user.id, phone }, SECRET);
  return res.json({ success: true, token, user: { id: user.id, name: user.name, phone } });
});
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('running on ' + PORT));
