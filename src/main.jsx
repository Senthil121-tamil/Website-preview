import React,{useState,useEffect,useRef} from 'react';
import {createRoot} from 'react-dom/client';
import {motion,AnimatePresence,MotionConfig,useScroll,useTransform,useReducedMotion} from 'framer-motion';
import {Menu,X,MessageCircle,ArrowUp,ChevronDown} from 'lucide-react';
import {business as b,images,fabrics,clothing} from './config';
import './index.css';

const wa=t=>`https://wa.me/${b.whatsapp}?text=${encodeURIComponent(t)}`;
const open=t=>window.open(wa(t),'_blank','noopener');
const Img=({src,alt,className=''})=><div className={`weave overflow-hidden ${className}`}><img src={src} alt={alt} loading="lazy" onError={e=>e.target.style.display='none'} className="h-full w-full object-cover transition duration-1000 group-hover:scale-105"/></div>;
const Reveal=({children,className})=><motion.div className={className} initial={{opacity:0,clipPath:'inset(0 0 100% 0)'}} whileInView={{opacity:1,clipPath:'inset(0 0 0% 0)'}} viewport={{once:true,amount:.1}} transition={{duration:.9}}>{children}</motion.div>;
const S=({id,className='',children})=><section id={id} className={`px-6 py-24 md:px-16 ${className}`}>{children}</section>;
const links=[['Home','home'],['Fabric Collection','fabrics'],['White Clothing','clothing'],['Wholesale','wholesale'],['About Us','about'],['Contact','contact']];

function Nav(){
 const [solid,setSolid]=useState(false),[menu,setMenu]=useState(false);
 useEffect(()=>{const f=()=>setSolid(scrollY>40);addEventListener('scroll',f);f();return()=>removeEventListener('scroll',f)},[]);
 const items=links.map(([l,id])=><a key={id} href={'#'+id} className="line py-1" onClick={()=>setMenu(false)}>{l}</a>);
 return <header className={`fixed inset-x-0 top-0 z-30 transition ${solid||menu?'bg-white shadow-sm':''}`}>
  <nav className="flex items-center justify-between px-6 py-4 md:px-10">
   <a href="#home" className="font-serif text-2xl">{b.name}</a>
   <div className="hidden gap-7 text-sm lg:flex">{items}</div>
   <a href={wa('Hello, I have an enquiry.')} target="_blank" rel="noreferrer" className="btn hidden lg:block">WhatsApp enquiry</a>
   <button className="lg:hidden" aria-label="Menu" aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button>
  </nav>
  <AnimatePresence>{menu&&<motion.div initial={{height:0}} animate={{height:'auto'}} exit={{height:0}} className="overflow-hidden lg:hidden"><div className="flex flex-col gap-4 p-6">{items}<a className="btn" href={wa('Hello, I have an enquiry.')}>WhatsApp enquiry</a></div></motion.div>}</AnimatePresence>
 </header>}

function Hero(){
 const {scrollY}=useScroll(),reduce=useReducedMotion(),y=useTransform(scrollY,[0,800],[0,reduce?0:160]);
 return <section id="home" className="weave relative flex h-screen min-h-[560px] items-end overflow-hidden">
  <motion.div style={{y}} className="absolute inset-0"><motion.div className="h-full" animate={reduce?{}:{scale:[1,1.1,1],rotate:[0,.6,0]}} transition={{duration:18,repeat:Infinity}}><Img src={images.hero} alt="Folds of white fabric" className="h-full"/></motion.div></motion.div>
  <div className="absolute inset-0 bg-gradient-to-t from-white via-white/50 to-transparent"/>
  <div className="relative px-6 pb-28 md:px-16">
   <h1 className="text-6xl md:text-8xl">{['Pure White.','Timeless Elegance.'].map((t,i)=><span key={t} className="block overflow-hidden pb-1"><motion.span className="block" initial={{y:'110%'}} animate={{y:0}} transition={{duration:1.1,delay:.4+i*.2}}>{t}</motion.span></span>)}</h1>
   <p className="my-6 text-lg">Premium White Fabrics &amp; Clothing — Wholesale and Retail.</p>
   <div className="flex flex-wrap gap-3"><a className="btn bg-ink text-white" href="#fabrics">Explore Collection</a><a className="btn bg-white" href="#wholesale">Wholesale Enquiry</a></div>
  </div>
  <motion.a href="#fabrics" aria-label="Scroll down" className="absolute bottom-6 left-1/2" animate={{y:[0,8,0]}} transition={{repeat:Infinity,duration:2}}><ChevronDown/></motion.a>
 </section>}

function Modal({f,close}){
 const [q,setQ]=useState(10),[o,setO]=useState(f.orders[0]),ref=useRef();
 useEffect(()=>{ref.current.showModal()},[]);
 return <dialog ref={ref} onClose={close} className="w-[min(92vw,56rem)] p-0 backdrop:bg-ink/60"><div className="grid md:grid-cols-2">
  <Img src={f.image} alt={f.name} className="h-56 md:h-full"/>
  <div className="p-8"><button autoFocus className="float-right" aria-label="Close" onClick={close}><X/></button><h3 className="text-4xl">{f.name}</h3>
   <dl className="my-5 text-sm">{[['Material',f.composition],['Texture',f.texture],['Width',f.width],['Uses',f.uses]].map(([k,v])=><div key={k} className="flex gap-4 border-b border-beige py-2"><dt className="w-20">{k}</dt><dd>{v}</dd></div>)}</dl>
   <label className="block text-sm">Order type<select className="field" value={o} onChange={e=>setO(e.target.value)}>{f.orders.map(x=><option key={x}>{x}</option>)}</select></label>
   <label className="mt-3 block text-sm">Quantity (metres)<input className="field" type="number" min="1" value={q} onChange={e=>setQ(e.target.value)}/></label>
   <button className="btn mt-6" disabled={!(q>0)} onClick={()=>open(`Hello, please quote a price.\nFabric: ${f.name}\nOrder: ${o}\nQuantity: ${q} m`)}>Request price on WhatsApp</button>
  </div></div></dialog>}

function Catalogue(){
 const [s,setS]=useState(''),[type,setType]=useState('All'),[order,setOrder]=useState('All'),[sel,setSel]=useState(null);
 const list=fabrics.filter(f=>(type==='All'||f.type===type)&&(order==='All'||f.orders.includes(order))&&(f.name+f.type+f.uses).toLowerCase().includes(s.toLowerCase()));
 return <S id="fabrics"><h2>Fabric Collection</h2>
  <div className="mb-10 grid gap-4 md:grid-cols-3"><input className="field" aria-label="Search fabrics" placeholder="Search fabrics" value={s} onChange={e=>setS(e.target.value)}/>
   <select className="field" aria-label="Fabric type" value={type} onChange={e=>setType(e.target.value)}>{['All',...fabrics.map(f=>f.type)].map(x=><option key={x} value={x}>{x==='All'?'All fabric types':x}</option>)}</select>
   <select className="field" aria-label="Order type" value={order} onChange={e=>setOrder(e.target.value)}>{['All','Wholesale','Retail'].map(x=><option key={x} value={x}>{x==='All'?'Wholesale and retail':x}</option>)}</select></div>
  <motion.div layout className="grid gap-x-6 gap-y-14 md:grid-cols-6"><AnimatePresence>{list.map((f,i)=><motion.article layout key={f.name} initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{delay:i*.06}} className={`group ${[0,3].includes(i%4)?'md:col-span-4':'md:col-span-2'}`}>
   <Img src={f.image} alt={f.name} className="h-80 md:h-[28rem]"/><h3 className="mt-4 text-3xl"><span className="line">{f.name}</span></h3><p>{f.text}</p><p className="text-sm">{f.orders.join(' and ')}</p>
   <div className="mt-3 flex gap-3"><button className="btn" onClick={()=>setSel(f)}>Explore Fabric</button><button className="btn" onClick={()=>open(`Hello, I want to enquire about ${f.name}.`)}>Enquire Now</button></div></motion.article>)}</AnimatePresence></motion.div>
  {!list.length&&<p>No fabrics match. Clear the search or choose another filter.</p>}
  {sel&&<Modal f={sel} close={()=>setSel(null)}/>}</S>}

function Enquiry({id,full}){
 const fields=full?[['Customer name','text',1],['Business name','text'],['Phone number','tel',1],['Email address','email'],['Required quantity in metres','number',1]]:[['Customer name','text',1],['Phone number','tel',1],['Email address','email']];
 const send=e=>{e.preventDefault();open(`*${full?'Fabric enquiry':'Contact enquiry'}*\n`+[...new FormData(e.target)].filter(x=>x[1]).map(([k,v])=>`${k}: ${v}`).join('\n'))};
 return <form id={id} onSubmit={send} className="grid gap-4 sm:grid-cols-2">
  {fields.map(([n,t,r])=><input key={n} className="field" name={n} aria-label={n} placeholder={n+(r?' *':'')} type={t} required={!!r} min={t==='number'?1:undefined}/>)}
  {full&&<><select className="field" name="Fabric type" aria-label="Fabric type">{fabrics.map(f=><option key={f.name}>{f.name}</option>)}</select><select className="field" name="Order type" aria-label="Order type"><option>Wholesale</option><option>Retail</option></select></>}
  <textarea className="field sm:col-span-2" name={full?'Additional requirements':'Message'} aria-label="Message" placeholder={full?'Additional requirements, including shipping':'Your message'}/>
  <button className="btn justify-self-start">Send on WhatsApp</button></form>}

function App(){
 const rail=useRef();
 return <MotionConfig reducedMotion="user"><motion.div className="fixed inset-0 z-50 grid place-items-center bg-ivory font-serif text-4xl pointer-events-none" initial={{opacity:1}} animate={{opacity:0,transitionEnd:{display:'none'}}} transition={{delay:.8,duration:.6}}>{b.name}</motion.div>
 <Nav/><main><Hero/><Catalogue/>
 <S id="clothing" className="bg-ivory"><h2>White Clothing</h2><div ref={rail} className="flex snap-x gap-5 overflow-x-auto pb-6">{clothing.map(([n,src])=><a key={n} href={wa(`Hello, I want to enquire about ${n}.`)} target="_blank" rel="noreferrer" className="group w-[75vw] shrink-0 snap-start sm:w-80"><Img src={src} alt={n} className="h-[28rem]"/><h3 className="mt-3 text-2xl">{n}</h3><span className="line text-sm">Enquire on WhatsApp</span></a>)}</div>
  <div className="flex gap-3">{[['Previous',-1],['Next',1]].map(([l,d])=><button key={l} className="btn" onClick={()=>rail.current.scrollBy({left:d*340,behavior:'smooth'})}>{l}</button>)}</div></S>
 <S id="wholesale" className="bg-ink text-white"><div className="grid gap-16 lg:grid-cols-2"><Reveal><h2>Wholesale Excellence</h2><p className="mb-8 max-w-md">Reliable bulk fabric supply for retailers, manufacturers, boutiques, garment makers and textile businesses.</p>
  <ul className="mb-8">{['Bulk order availability','Competitive wholesale pricing','Premium fabric quality','Consistent supply','Custom quantity requirements','Business partnerships','Shipping enquiry'].map(x=><li key={x} className="border-b border-gold/40 py-3 font-serif text-2xl">{x}</li>)}</ul><a className="btn" href="#quote">Request Wholesale Quote</a></Reveal>
  <Enquiry id="quote" full/></div></S>
 <S id="retail"><h2>Premium Fabrics for Every Occasion</h2><div className="grid grid-cols-2 gap-4 md:grid-cols-4">{['Everyday clothing','Weddings','Traditional wear','School uniforms','Corporate uniforms','Boutique collections','Custom tailoring','Fashion designing'].map((x,i)=><div key={x} className="group relative"><Img src={fabrics[i].image} alt="" className="aspect-[3/4]"/><h3 className="absolute inset-x-0 bottom-0 bg-white/90 p-3 text-xl">{x}</h3></div>)}</div></S>
 <section id="about" className="grid bg-beige md:grid-cols-2"><Img src={images.about} alt="White textile detail" className="min-h-[24rem]"/><Reveal className="p-8 md:p-20"><h2>Crafted in Purity. Delivered with Quality.</h2><p className="mb-8">We care about how white cloth looks, feels and wears. Whether you need a few metres or a production run, we aim to help you choose well and serve you attentively.</p><ul className="grid grid-cols-2 gap-4">{['Premium Material','Wholesale & Retail','Quality Focused','Customer Satisfaction'].map(x=><li key={x} className="border-t border-ink/40 pt-3 font-serif text-2xl">{x}</li>)}</ul></Reveal></section>
 <S id="contact"><h2>Visit or write to us</h2><div className="grid gap-12 md:grid-cols-2"><div className="space-y-2"><p><a href={`tel:${b.phone.replace(/\s/g,'')}`}>{b.phone}</a></p><p><a href={wa('Hello')}>WhatsApp us</a></p><p><a href={`mailto:${b.email}`}>{b.email}</a></p><p>{b.address}</p><p>{b.hours}</p><iframe title="Map" loading="lazy" className="h-64 w-full border-0" src={`https://maps.google.com/maps?q=${encodeURIComponent(b.map)}&output=embed`}/></div><Enquiry/></div></S></main>
 <footer className="grid gap-8 bg-ink px-6 py-16 text-white md:grid-cols-4 md:px-16"><div><p className="font-serif text-3xl text-gold">{b.name}</p><p>White fabrics and clothing, wholesale and retail.</p></div>
  <div className="flex flex-col items-start gap-1">{links.map(([l,i])=><a key={i} className="line" href={'#'+i}>{l}</a>)}</div>
  <div>{fabrics.map(f=><a key={f.name} href="#fabrics" className="block">{f.name}</a>)}</div>
  <div><a className="block text-gold" href="#quote">Wholesale enquiries</a><p>{b.phone}<br/>{b.email}</p>{Object.entries(b.socials).map(([n,h])=><a key={n} href={h} className="mr-4 text-gold">{n}</a>)}<p className="mt-6 text-sm">© {new Date().getFullYear()} {b.name}</p></div></footer>
 <motion.a href={wa('Hello, I have an enquiry.')} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="fixed bottom-5 right-5 z-20 rounded-full bg-gold p-4" animate={{scale:[1,1.07,1]}} transition={{repeat:Infinity,duration:3}}><MessageCircle/></motion.a>
 <a href="#home" aria-label="Back to top" className="fixed bottom-24 right-6 z-20 rounded-full border border-gold bg-white p-3"><ArrowUp size={18}/></a></MotionConfig>}
createRoot(document.getElementById('root')).render(<App/>);
