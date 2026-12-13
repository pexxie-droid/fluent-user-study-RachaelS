require('dotenv').config()
const express = require('express'), mongoose = require('mongoose'), cors = require('cors'), bcrypt = require('bcryptjs'), jwt = require('jsonwebtoken')
const app = express()
app.use(cors()); app.use(express.json())
const SECRET = process.env.JWT_SECRET || 'change-me-in-production'

const mealSchema = new mongoose.Schema({ name:String, category:String, calories:Number, protein:Number, carbs:Number, fats:Number, image:String, tags:[String] })
const userSchema = new mongoose.Schema({ name:String, email:{type:String,unique:true}, password:String, goal:{type:String,default:'BALANCED'}, savedMeals:[{type:mongoose.Schema.Types.ObjectId,ref:'Meal'}], plans:[{date:String, mealIds:[{type:mongoose.Schema.Types.ObjectId,ref:'Meal'}]}] })
const Meal = mongoose.model('Meal', mealSchema), User = mongoose.model('User', userSchema)
const auth = (req,res,next) => { try { req.user = jwt.verify(req.headers.authorization?.replace('Bearer ',''),SECRET); next() } catch { res.status(401).json({message:'Please sign in again.'}) } }
const tokenFor = user => jwt.sign({id:user._id,email:user.email}, SECRET, {expiresIn:'7d'})
const publicUser = user => ({id:user._id,name:user.name,email:user.email,goal:user.goal,savedMeals:user.savedMeals||[],plans:user.plans||[]})

app.post('/api/auth/register', async (req,res) => { try { const {name,email,password}=req.body; if(!name||!email||password?.length<6) return res.status(400).json({message:'Use a name, email, and password of 6+ characters.'}); const user=await User.create({name,email:email.toLowerCase(),password:await bcrypt.hash(password,10)}); res.status(201).json({token:tokenFor(user),user:publicUser(user)}) } catch(e) { res.status(409).json({message:'That email is already registered.'}) } })
app.post('/api/auth/login', async (req,res) => { const user=await User.findOne({email:req.body.email?.toLowerCase()}); if(!user || !await bcrypt.compare(req.body.password||'',user.password)) return res.status(401).json({message:'Email or password is incorrect.'}); res.json({token:tokenFor(user),user:publicUser(user)}) })
app.get('/api/me', auth, async (req,res) => res.json(publicUser(await User.findById(req.user.id))))
app.patch('/api/me', auth, async (req,res) => { const user=await User.findByIdAndUpdate(req.user.id,{goal:req.body.goal},{new:true}); res.json(publicUser(user)) })
app.get('/api/meals', auth, async (req,res) => res.json(await Meal.find().sort('category name')))
app.post('/api/meals/:id/save', auth, async (req,res) => { const user=await User.findById(req.user.id); const id=req.params.id; const i=user.savedMeals.map(String).indexOf(id); i>-1?user.savedMeals.splice(i,1):user.savedMeals.push(id); await user.save(); res.json(publicUser(user)) })
app.put('/api/plans/:date', auth, async (req,res) => { const user=await User.findById(req.user.id); let plan=user.plans.find(p=>p.date===req.params.date); if(plan) plan.mealIds=req.body.mealIds; else user.plans.push({date:req.params.date,mealIds:req.body.mealIds}); await user.save(); res.json(publicUser(user)) })
mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/nourish_planner').then(()=>app.listen(process.env.PORT||5000,()=>console.log('API running'))).catch(err=>console.error('Mongo connection failed:',err.message))
