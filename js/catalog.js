export const statuses = {'live':'Live','beta':'Beta','coming-soon':'Coming soon','maintenance':'Maintenance','archived':'Archived','preview-unavailable':'Preview unavailable'};
export function safeUrl(value,{email=false,asset=false}={}) {
 if(typeof value!=='string'||!value.trim())return null;
 value=value.trim();
 if(email&&/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(value))return `mailto:${value}`;
 if(/[\\\u0000-\u0020]/.test(value)||value.startsWith('//'))return null;
 try{const absolute=/^https:\/\//i.test(value);const u=new URL(value,'https://local.invalid/');if(u.username||u.password||u.protocol!=='https:')return null;if(absolute)return u.href;if(asset&&u.origin==='https://local.invalid')return value;}catch{}return null;
}

const text=(v,f='')=>typeof v==='string'&&v.trim()?v.trim():f;
const list=v=>Array.isArray(v)?v.filter(x=>typeof x==='string'&&x.trim()).map(x=>x.trim()):[];
export function normalize(data){
 if(!data||data.schemaVersion!=='1.0'||!data.site||typeof data.site.name!=='string'||!Array.isArray(data.apps))throw Error('The application catalog configuration is invalid.');
 const ids=new Set();const apps=[];
 for(const item of data.apps){if(!item||item.visible!==true||!text(item.id)||!text(item.name)||ids.has(item.id))continue;ids.add(item.id);
 const status=Object.hasOwn(statuses,item.status)?item.status:'preview-unavailable';const urls=item.urls&&typeof item.urls==='object'?item.urls:{};
 apps.push({...item,id:text(item.id),name:text(item.name),tagline:text(item.tagline),shortDescription:text(item.shortDescription),description:text(item.description),category:text(item.category,'Uncategorized'),status,featured:item.featured===true,displayOrder:Number.isFinite(item.displayOrder)?item.displayOrder:999,accentColor:/^#[a-f\d]{6}$/i.test(item.accentColor)?item.accentColor:'#4169b5',icon:safeUrl(item.icon,{asset:true}),screenshots:Array.isArray(item.screenshots)?item.screenshots.map(s=>typeof s==='string'?{src:s,alt:`${item.name} application screenshot`}:s).filter(s=>s&&safeUrl(s.src,{asset:true})).map(s=>({src:s.src,alt:text(s.alt,`${item.name} application screenshot`)})):[],technologies:list(item.technologies),features:list(item.features),tags:list(item.tags),urls:{live:safeUrl(urls.live),source:safeUrl(urls.source),portfolio:safeUrl(urls.portfolio)}});
 }
 apps.sort((a,b)=>a.displayOrder-b.displayOrder||a.name.localeCompare(b.name));return {site:data.site,apps};
}
export const canLaunch=app=>['live','beta'].includes(app.status)&&!!app.urls.live;
export function filterApps(apps,{query='',category='all',status='all'}={}){const q=query.trim().toLocaleLowerCase();return apps.filter(a=>(category==='all'||a.category===category)&&(status==='all'||a.status===status)&&(!q||[a.name,a.tagline,a.shortDescription,a.description,a.category,...a.technologies,...a.tags].join(' ').toLocaleLowerCase().includes(q)));}
export function statistics(apps){return {total:apps.length,live:apps.filter(a=>a.status==='live'&&canLaunch(a)).length,categories:new Set(apps.map(a=>a.category)).size};}
