const Class = require('../models/Class');
// helper to check conflict
function timeToMinutes(t){ const [h,m]=t.split(':').map(Number); return h*60+m; }
function overlaps(aStart,aEnd,bStart,bEnd){
  return Math.max(aStart,bStart) < Math.min(aEnd,bEnd);
}
exports.addClass = async (req,res)=>{
  try{
    const { title, day, start, end, location } = req.body;
    if(!title||!day||!start||!end) return res.status(400).json({ msg:'Missing fields' });
    const s = timeToMinutes(start), e = timeToMinutes(end);
    if(e <= s) return res.status(400).json({ msg:'End must be after start' });
    // Check conflicts for this user and day
    const existing = await Class.find({ user: req.user.id, day });
    for(const ex of existing){
      if(overlaps(s,e,timeToMinutes(ex.start),timeToMinutes(ex.end))){
        return res.status(400).json({ msg:'Time conflict with '+ex.title });
      }
    }
    const newClass = new Class({ user: req.user.id, title, day, start, end, location });
    await newClass.save();
    res.json(newClass);
  }catch(err){ console.error(err); res.status(500).send('Server error');}
};
exports.getClasses = async (req,res)=>{
  try{
    const classes = await Class.find({ user: req.user.id }).sort({ day:1, start:1 });
    res.json(classes);
  }catch(err){ console.error(err); res.status(500).send('Server error');}
};
exports.deleteClass = async (req,res)=>{
  try{
    const cls = await Class.findById(req.params.id);
    if(!cls) return res.status(404).json({ msg:'Not found' });
    if(cls.user.toString() !== req.user.id) return res.status(401).json({ msg:'Not allowed' });
    await cls.remove();
    res.json({ msg:'Deleted' });
  }catch(err){ console.error(err); res.status(500).send('Server error');}
};
