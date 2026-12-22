const http=require('node:http'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const host=process.env.ZINE_HOST||'127.0.0.1',port=Number(process.env.ZINE_PORT||4198);
const dir=process.env.ZINE_DATA||path.join(require('os').homedir(),'.pass-it-on-local');
const hex=()=>crypto.randomBytes(16).toString('hex');
const valid=s=>typeof s==='string'&&/^[a-f0-9]{32}$/.test(s);
function imageURI(s){return typeof s==='string'&&/^data:image\/webp;base64,[\w+/=]+$/.test(s)}
function mark(m){
 return valid(m.id)&&Number.isFinite(m.x)&&m.x>=0&&m.x<=3240&&Number.isFinite(m.y)&&m.y>=0&&m.y<=4050&&Number.isInteger(m.size)&&m.size>=56&&m.size<=164&&Number.isFinite(m.r)&&imageURI(m.src)&&m.src.length<300000&&typeof m.author==='string'&&m.author.length<=28&&typeof m.comment==='string'&&m.comment.length<=100
}
function clean({name,bg,back,pic,kit,base,sheet,foil,folds,groups,occupied,shape,stock}){
 if(typeof name!=='string'||name.length>32||![bg,back].every(v=>/^#[0-9a-f]{6}$/i.test(v))||pic&&!imageURI(pic)||!imageURI(sheet)||!Array.isArray(kit)||!kit.every(imageURI)||!Array.isArray(groups)||groups.length>48)throw Error()
 if(foil!==undefined&&(typeof foil!=='string'||foil.length>18000000||!/^data:image\/png;base64,[\w+/=]+$/.test(foil)))throw Error()
 groups=groups.map(({at,span})=>{if(!Number.isInteger(at)||at<0||at>47||![1,2,3].includes(span)||at+span>48)throw Error();return {at,span}})
 if(occupied!==undefined&&(!Array.isArray(occupied)||occupied.length>48||!occupied.every((i,j)=>Number.isInteger(i)&&i>=0&&i<48&&(!j||i>occupied[j-1]))||occupied[0]!==0||occupied.at(-1)!==(shape==='map'?31:47)))throw Error()
 if(folds!==undefined&&(!Array.isArray(folds)||folds.length>1176||!folds.every(row=>{
 if(!Array.isArray(row)||row.length!==4)return false
 const [a,b,l,h]=row
 return Number.isInteger(a)&&Number.isInteger(b)&&a>=0&&a<=b&&b<48&&Number.isFinite(l)&&Number.isFinite(h)&&l>=0&&h<=47&&Math.ceil(l)<=Math.floor(h)
 })))throw Error()
 return {name,bg,back,pic,kit,folds,base:!!base,sheet,foil,groups,occupied,stock:['cotton','recycled','news','gloss'].includes(stock)?stock:undefined,shape:!base&&['snake','map'].includes(shape)?shape:'spiral',id:hex(),marks:[]}
}
const server=http.createServer(async(req,res)=>{
 const send=(s,obj)=>{res.writeHead(s,{'content-type':'application/json;charset=utf-8','cache-control':'no-store','X-Content-Type-Options':'nosniff'});res.end(JSON.stringify(obj))};
 try{
 const url=new URL(req.url,'http://localhost');
 if(!['GET','POST'].includes(req.method))return send(405,{});
 if(req.headers.origin&&new URL(req.headers.origin).host!==req.headers.host)return send(403,{});
 if(url.pathname==='/'&&req.method==='GET'){res.writeHead(200,{'content-type':'text/html;charset=utf-8','Cache-Control':'no-store','Referrer-Policy':'no-referrer'});const html=await fs.promises.readFile(path.join(__dirname,'index.html'),'utf8');return res.end(html.replace('<head>','<head><meta name="pass-it-on-local-api" content="1">'))}
 const route=/^\/api\/(books|[0-9a-f]{32})(\/marks)?$/.exec(url.pathname);
 if(!route)return send(404,{});
 let data;
 if(req.method==='POST'){
 if(req.headers['content-type']!=='application/json')return send(415,{});
 const chunks=[];let n=0;for await(const c of req){n+=c.length;if(n>20*1024*1024)return send(413,{});chunks.push(c)}
 data=JSON.parse(Buffer.concat(chunks).toString())
 }
 if(route[1]==='books'&&data&&!route[2]){
 const b=clean(data);fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,b.id+'.json'),JSON.stringify(b),{flag:'wx'});return send(201,{id:b.id})
 }
 const file=path.join(dir,route[1]+'.json');if(!fs.existsSync(file))return send(404,{});
 const b=JSON.parse(fs.readFileSync(file,'utf8')),pub=()=>b.marks.map(({secret,...m})=>m);
 if(req.method==='GET')return send(200,route[2]?pub():{...b,marks:pub()});
 if(!route[2]||!data)return send(400,{});
 let secret;
 if(data.edit){
 const m=b.marks.find(a=>a.id===data.edit&&valid(a.secret)&&a.secret===data.secret)
 if(!m)return send(403,{})
 const {x,y,size,r}=data
 if(!mark({...m,x,y,size,r}))return send(400,{})
 Object.assign(m,{x,y,size,r})
 }else if(data.remove){
 const i=b.marks.findIndex(a=>a.id===data.remove&&valid(a.secret)&&a.secret===data.secret);
 if(i<0)return send(403,{});b.marks.splice(i,1)
 }else{
 const {id,author,comment,size,r,src,x,y}=data,m={id,author,comment,size,r,src,x,y};
 if(!mark(m,b)||b.marks.length>=500||b.marks.some(a=>a.id===id))return send(400,{});
 secret=hex();b.marks.push({...m,secret})
 }
 const tmp=file+'.'+hex();fs.writeFileSync(tmp,JSON.stringify(b));fs.renameSync(tmp,file);
 return send(200,{marks:pub(),secret})
 }catch{return send(400,{})}
});
server.listen(port,host,()=>console.log(`Pass It On http://${host}:${port}/`));

