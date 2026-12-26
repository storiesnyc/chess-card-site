/* ================================================================
   ANALYTICS: Google Analytics 4, shared by the home page and /2026/.

   - Visitors in the United States are counted unless they opt out.
     Everyone else is asked first, and nothing is requested from Google
     until they choose Allow. The device's time zone tells which, so no
     location lookup is needed; if it is unclear, we ask.
   - A visitor who has said no, or whose browser sends Global Privacy
     Control, gets no tag, no cookies and no events, wherever they are.
     The footer's Privacy choices button changes the answer at any time.
   - Pages report what happened through ctcTrack(name, params), which
     does nothing without consent, so no page depends on this file.
   - Runs on the live domain only, so previews never reach the reports.
   - Event names and parameters are listed in CLAUDE.md.
   ================================================================ */
(function(){
"use strict";
if(window.ctcTrack) return;                       // never install twice

var ID='G-6TPH1R90BQ';
var DOMAINS=['chesstradingcard.com','chess-trading-cards.myshopify.com'];
var KEY='ctc:analytics-consent:v1';
var LIVE=/^(www\.)?chesstradingcard\.com$/.test(location.hostname);
var SHOP_HOST='chess-trading-cards.myshopify.com';

/* Campaign labels describe the ad. Click IDs can identify a click, so
   they are not passed along for a visitor who has said no. */
var CAMPAIGN=/^(utm_[a-z_]+|gad_source|gad_campaignid)$/i;
var CLICK_ID=/^(gclid|gbraid|wbraid|dclid|gclsrc|fbclid|msclkid|ttclid|twclid|li_fat_id|epik|sccid|rdt_cid)$/i;

/* United States time zones, including the older names browsers still use */
var US_ZONE=new RegExp('^(US/.+|Pacific/Honolulu|America/('+
  'New_York|Detroit|Chicago|Menominee|Denver|Boise|Phoenix|Shiprock|Los_Angeles|'+
  'Anchorage|Juneau|Sitka|Metlakatla|Yakutat|Nome|Adak|'+
  'Louisville|Indianapolis|Fort_Wayne|Knox_IN|(Kentucky|Indiana|North_Dakota)/.+))$');
function inUS(){
  try{ return US_ZONE.test(Intl.DateTimeFormat().resolvedOptions().timeZone||''); }catch(e){ return false; }
}

var choice=null, loaded=false, banner=null;
try{ choice=localStorage.getItem(KEY); }catch(e){}
if(choice!=='granted'&&choice!=='denied') choice=navigator.globalPrivacyControl===true?'denied':inUS()?'granted':null;

window.dataLayer=window.dataLayer||[];
function gtag(){ window.dataLayer.push(arguments); }

window.ctcTrack=function(name,params){
  if(!LIVE||!loaded||choice!=='granted') return;
  gtag('event',name,params||{});
};

function load(){
  if(!LIVE) return;
  window['ga-disable-'+ID]=false;
  if(loaded){ gtag('consent','update',{analytics_storage:'granted'}); return; }
  loaded=true;
  window.gtag=gtag;
  gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'});
  gtag('consent','update',{analytics_storage:'granted'});
  gtag('set','linker',{domains:DOMAINS,accept_incoming:true});
  gtag('js',new Date());
  gtag('config',ID,{
    /* the report puts the open card in the hash; it is the same page */
    page_location:location.href.split('#')[0],
    /* reopening a torn pack reloads the page, which is not a new view */
    send_page_view:!window.ctcPackReload,
    allow_google_signals:false,
    allow_ad_personalization_signals:false
  });
  var s=document.createElement('script');
  s.async=true; s.src='https://www.googletagmanager.com/gtag/js?id='+ID;
  document.head.appendChild(s);
  if(/^\/2026(\/|$)/.test(location.pathname)) window.ctcTrack('collector_report_view',{report_year:'2026'});
}

function unload(){
  window['ga-disable-'+ID]=true;
  if(loaded) gtag('consent','update',{analytics_storage:'denied'});
  document.cookie.split(';').forEach(function(c){
    var n=c.split('=')[0].trim();
    if(!/^(_ga|_ga_.*|_gcl_.*|FPLC)$/.test(n)) return;
    ['','; domain='+location.hostname,'; domain=.'+location.hostname.replace(/^www\./,'')].forEach(function(d){
      document.cookie=n+'=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/'+d;
    });
  });
}

/* ---- carry ad attribution to the shop and between our own pages ---- */
function eachLink(fn){
  document.querySelectorAll('a[href]').forEach(function(a){
    if(!/^https?:$/.test(a.protocol)||a.hasAttribute('download')) return;
    if(a.hostname===SHOP_HOST||(a.hostname===location.hostname&&a.pathname!==location.pathname)) fn(a);
  });
}
function carry(){
  var here=new URLSearchParams(location.search), all=[], keep=[];
  here.forEach(function(v,k){
    if(CAMPAIGN.test(k)||CLICK_ID.test(k)) all.push([k,v]);
    if(CAMPAIGN.test(k)||(CLICK_ID.test(k)&&choice!=='denied')) keep.push([k,v]);
  });
  if(!all.length) return;                          // leave every link untouched
  eachLink(function(a){
    var u=new URL(a.href);
    all.forEach(function(p){ u.searchParams.delete(p[0]); });
    keep.forEach(function(p){ u.searchParams.append(p[0],p[1]); });
    a.href=u.href;
  });
}

/* ---- shop_click: one listener for every shop link on either page ---- */
function onShop(e){
  if(e.type==='auxclick'&&e.button!==1) return;
  var a=e.target.closest&&e.target.closest('a[href]');
  if(!a||a.hostname!==SHOP_HOST) return;
  window.ctcTrack('shop_click',{
    button_location:a.getAttribute('data-shop-location')||'other',
    shop_destination:a.origin+a.pathname
  });
}
document.addEventListener('click',onShop,true);
document.addEventListener('auxclick',onShop,true);

/* ---- card_search: that a search happened, never what was typed ---- */
var searchTimer=0;
window.ctcSearch=function(text,count){
  clearTimeout(searchTimer);
  text=String(text).trim();
  if(!text) return;
  var type=/^#?h?\d+(\/64)?$/i.test(text)?'number':'text';
  searchTimer=setTimeout(function(){
    window.ctcTrack('card_search',{search_type:type,results_count:count,has_results:count>0?'yes':'no'});
  },1000);
};

/* ---- the question ---- */
var CSS='.ctc-ask{position:fixed;z-index:60;left:16px;bottom:16px;box-sizing:border-box;width:min(400px,calc(100vw - 32px));padding:18px;'+
  'background:#FFFDF8;color:#171716;border:1px solid #171716;border-radius:12px;box-shadow:0 12px 32px rgba(23,23,22,.2);'+
  'font:400 15px/1.45 Inter,"DM Sans",system-ui,sans-serif;text-align:left}'+
  '.ctc-ask[hidden]{display:none}.ctc-ask p{margin:0 0 14px;font:inherit;color:inherit;max-width:none}'+
  '.ctc-ask div{display:flex;gap:10px}'+
  '.ctc-ask button{flex:1;min-height:44px;margin:0;padding:8px 14px;border:1px solid #171716;border-radius:8px;background:#FFFDF8;color:#171716;font-family:inherit;font-size:15px;font-weight:600;line-height:1.2;cursor:pointer}'+
  '.ctc-ask button:hover{background:#ECE5D7}.ctc-ask button:focus-visible{outline:3px solid #1F5FD1;outline-offset:2px}'+
  '@media print{.ctc-ask{display:none}}';
function decide(v){
  choice=v;
  try{ localStorage.setItem(KEY,v); }catch(e){}
  banner.hidden=true;
  if(v==='granted') load(); else unload();
  carry();
}
function ask(focus){
  if(!banner){
    var st=document.createElement('style'); st.textContent=CSS; document.head.appendChild(st);
    banner=document.createElement('section');
    banner.className='ctc-ask'; banner.setAttribute('aria-label','Privacy choices');
    banner.innerHTML='<p></p><div><button type="button" data-v="denied"></button><button type="button" data-v="granted"></button></div>';
    banner.addEventListener('click',function(e){
      var v=e.target.getAttribute('data-v'); if(!v) return;
      decide(v);
      if(opener){ opener.focus(); opener=null; }
    });
    document.body.appendChild(banner);
  }
  var on=choice==='granted', b=banner.querySelectorAll('button');
  banner.querySelector('p').textContent=on
    ? 'We use Google Analytics cookies to see how this site is used. You can turn them off here.'
    : 'Can we use Google Analytics cookies to see how this site is used? No analytics data is sent unless you allow it.';
  b[0].textContent=on?'Turn off':'No thanks';
  b[1].textContent=on?'Keep on':'Allow';
  banner.hidden=false;
  if(focus) banner.querySelector('button').focus();
}
var opener=null;
function start(){
  document.querySelectorAll('[data-privacy-choices]').forEach(function(b){
    b.hidden=false;
    b.addEventListener('click',function(){ opener=b; ask(true); });
  });
  carry();
  if(choice==='granted') load();
  else if(choice===null) ask(false);
}
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start); else start();
/* a choice made in another tab applies here too */
window.addEventListener('storage',function(e){
  if(e.key!==KEY||(e.newValue!=='granted'&&e.newValue!=='denied')||e.newValue===choice) return;
  choice=e.newValue; if(banner) banner.hidden=true;
  if(choice==='granted') load(); else unload();
  carry();
});
})();
