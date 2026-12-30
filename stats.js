// Visitor counting with GoatCounter: no cookies, nothing personal stored.
// Pages are # links, so each view is counted here, as /he, /he/check, /ru/quiz and so on.
// 'site-entry' is counted once per load: that row is the number of visits to the site.
{
const CODE='__CODE__',root=document.documentElement;
let last=null;
const send=v=>window.goatcounter?.count?.(v);
const page=()=>{const v=root.dataset.view,p='/'+root.lang+(v=='home'?'':'/'+v);if(p==last)return;
 // only the first view carries where the visitor came from
 const first=last===null;last=p;send(first?{path:p}:{path:p,referrer:''})};
const start=()=>{if(document.visibilityState!='visible')return document.addEventListener('visibilitychange',start,{once:true});
 send({path:'site-entry',title:'כניסות לאתר',event:true});page();addEventListener('hashchange',page)};
if(/^(www\.)?menatkim\.com$/.test(location.hostname)){
 window.goatcounter={no_onload:true,endpoint:`https://${CODE}.goatcounter.com/count`};
 const s=document.createElement('script');s.async=true;s.src='https://gc.zgo.at/count.js';s.onload=start;document.head.append(s)}
}
