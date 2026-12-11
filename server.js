const 【entity-express¦canonical_name=express】 = require('【entity-express¦canonical_name=express】');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const app = 【entity-express¦canonical_name=express】();
app.use(cors());
app.use(【entity-express¦canonical_name=express】.json());
const SECRET = 'erning-super-secret-12345';
let users = [];
app.get('/', (req,res)=> res.json({ok:true, msg:'Backend chal raha hai'}));
app.post('/api/auth/register', (req,res)=>{
  const {name, phone, password} = req.body;
  if(!phone || !password) return res.json({success:false, message:'Phone aur password chahiye'});
  if(users.find(u=>u.phone===phone)) return res.json({success:false, message:'Pehle se bana hai, Login karo'});
  let u = {id: Date.now(), name: name||'User', phone, password, balance: 10, coins: 0};
  users.push(u);
  let token = jwt.sign({id:u.id, phone}, SECRET);
  res.json({success:true, token, user:u});
});
app.post('/api/auth/login', (req,res)=>{
  const {phone, password} = req.body;
  let u = users.find(x=>x.phone===phone && x.password===password);
  if(!u) return res.json({success:false, message:'Galat phone ya password'});
  let token = jwt.sign({id:u.id, phone}, SECRET);
  res.json({success:true, token, user:u});
});
app.get('/api/user/me', (req,res)=>{
  res.json({success:true, user: users[0] || {name:'Demo User', balance:10}});
});
const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=> console.log('Chal gaya '+PORT));
