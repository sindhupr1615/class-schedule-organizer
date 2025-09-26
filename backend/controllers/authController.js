const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
exports.register = async (req,res)=>{
  try{
    const { name,email,password } = req.body;
    let user = await User.findOne({ email });
    if(user) return res.status(400).json({ msg: 'User exists' });
    const hashed = await bcrypt.hash(password, 10);
    user = new User({ name,email,password:hashed });
    await user.save();
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'secret', { expiresIn:'7d' });
    res.json({ token, user: { id:user._id, name:user.name, email:user.email }});
  }catch(err){ console.error(err); res.status(500).send('Server error');}
};
exports.login = async (req,res)=>{
  try{
    const { email,password } = req.body;
    const user = await User.findOne({ email });
    if(!user) return res.status(400).json({ msg:'Invalid credentials' });
    const ok = await bcrypt.compare(password, user.password);
    if(!ok) return res.status(400).json({ msg:'Invalid credentials' });
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'secret', { expiresIn:'7d' });
    res.json({ token, user: { id:user._id, name:user.name, email:user.email }});
  }catch(err){ console.error(err); res.status(500).send('Server error');}
};
