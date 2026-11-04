/* Sepucuk Janji — visual refinement. Existing configuration remains authoritative. */
(() => {
 const style=document.createElement('style');
 style.id='sepucuk-janji-design';
 style.textContent=`
 :root{--ink:#211d20;--paper:#fbf3e6;--wine:#693747;--gold:#dfc49c}
 body{background:#211d20;color:var(--paper);font-size:16px;line-height:1.85}
 body:after{background:linear-gradient(180deg,#15111666,#15111699)}
 body:before{display:none}
 .shell{max-width:900px;background:transparent;overflow:clip}
 section{padding:100px 64px}
 section>p:not(.eyebrow):not(.date),.verse-card>p:not(.verse){max-width:600px;margin-left:auto;margin-right:auto}
 h2{font-size:clamp(38px,6vw,64px);letter-spacing:-1.5px;margin-bottom:26px}
 h3{font-size:28px;line-height:1.4}
 p,h1,h2,h3{text-shadow:0 2px 18px #0005}
 .eyebrow,small{font-size:10px;letter-spacing:3px;line-height:1.9}
 .eyebrow{color:var(--gold)}
 .muted,.profiles p{color:#e0d2c8}
 .rule{width:72px;background:linear-gradient(90deg,transparent,var(--gold),transparent);margin:30px auto}
 .cover{background:linear-gradient(180deg,#211d2033,#211d2088);padding:32px}
 .cover-inner{max-width:680px;min-height:min(690px,85svh);justify-content:center;border:0;padding:60px 32px;background:transparent}
 .cover-inner:after{content:'';position:absolute;inset:14px;border-top:1px solid #dfc49c55;border-bottom:1px solid #dfc49c55;pointer-events:none}
 .cover .monogram{font-size:clamp(72px,12vw,112px);font-weight:400;letter-spacing:-5px;margin-bottom:28px;line-height:1.1}
 .cover .demo{font-size:8px;letter-spacing:2px;color:#e1d1c3}
 .cover h1.names{font-size:clamp(17px,4.2vw,34px)!important;letter-spacing:.3px;margin:16px 0 10px}
 .cover .guest{padding:16px 0 30px}
 .cover .guest p{font-size:20px;overflow-wrap:anywhere}
 button,.button{border-radius:99px;padding:14px 26px;background:#69374755;border:1px solid #dfc49c88;font:11px/1.6 Arial,sans-serif;letter-spacing:1.5px;min-height:46px;transition:background .25s,transform .25s}
 button:hover,.button:hover{background:#693747aa;transform:translateY(-2px);filter:none}
 button:disabled{opacity:.55;cursor:default;transform:none}
 #open{padding:16px 32px;background:transparent}
 .hero{min-height:100svh;display:flex;flex-direction:column;justify-content:center;padding-top:90px;padding-bottom:70px}
 .hero h1.names{font-size:clamp(19px,4.5vw,44px)!important;margin:12px 0 20px}
 .hero>.eyebrow:first-child{margin-bottom:18px}
 .envelope{margin:68px auto 36px;width:min(330px,80%);height:300px}
 .flower{font-size:64px;opacity:.8}
 #intro .paper,#rsvp .paper,#photoForm,.verse-card,.event{background:transparent!important;border:0;box-shadow:none;backdrop-filter:none;-webkit-backdrop-filter:none;outline:none;transform:none}
 #intro .paper{padding:0}
 #intro h2{font-size:clamp(22px,4.6vw,40px);letter-spacing:-.5px;overflow-wrap:normal}
 #intro{padding-top:45px;padding-bottom:75px}
 .verse-card{padding:0}
 .verse{font-size:clamp(25px,4.5vw,36px);line-height:2.3;margin-bottom:35px}
 .profiles{gap:54px;margin-top:50px}
 .portrait{height:340px;padding:6px;border:1px solid #dfc49c77;border-radius:160px 160px 8px 8px}
 .portrait .art{border-radius:150px 150px 4px 4px}
 .profiles h3{letter-spacing:1px;font-size:24px}
 #date{padding-top:70px;padding-bottom:70px}
 .date{font-size:112px;font-style:italic;line-height:1}
 .countdown{gap:18px;margin:38px 0}
 .countdown div{width:72px;border-top:0;border-bottom:1px solid #dfc49c55;padding:8px 0 18px}
 .countdown b{font-size:36px;font-variant-numeric:tabular-nums}
 .events{gap:0;margin-top:42px}
 .event{padding:30px 25px!important}
 .event+ .event{border-left:1px solid #dfc49c44}
 .event h3{font-style:italic;font-size:34px;color:var(--gold)}
 .event p{overflow-wrap:anywhere}
 .swatches{gap:12px}
 .swatches span{width:26px;height:26px;border:1px solid #ffffff77}
 .timeline{max-width:570px;margin:48px auto 0;border-color:#dfc49c44;padding-left:32px}
 .chapter{padding-bottom:42px}
 .chapter:before{left:-37px;width:8px;height:8px;box-shadow:0 0 0 5px #dfc49c11}
 .chapter small{font:9px Arial,sans-serif;letter-spacing:2.5px}
 .chapter h3{font-style:italic;margin:12px 0 15px}
 .gallery{gap:22px;margin-top:45px}
 .photo,.photo:nth-child(even){padding:0;height:320px;background:transparent;box-shadow:none;transform:none;border-radius:120px 120px 4px 4px;overflow:hidden}
 .photo:nth-child(even){margin-top:42px}
 .photo button:hover{transform:none}
 .photo .art{transition:transform .6s}
 .photo button:hover .art{transform:scale(1.04)}
 #photoForm{padding:0;margin:38px auto;max-width:560px}
 #rsvp .paper{padding:0;max-width:560px;margin:auto}
 form{gap:22px}
 label{font:11px/1.7 Arial,sans-serif;letter-spacing:1px;color:#f1e4d7}
 input,select,textarea,#photoForm input,#rsvp input,#rsvp select,#rsvp textarea{border:0;border-bottom:1px solid #dfc49c77;border-radius:0;padding:14px 4px;background:#211d2026;color:var(--paper);color-scheme:dark;min-height:48px;font:15px/1.6 Arial,sans-serif}
 input[type=checkbox]{min-height:auto;accent-color:var(--gold)}
 input[type=file]{font-size:12px}
 textarea{min-height:120px}
 #rsvp button,#photoForm button{background:transparent}
 .note,.photo-status{font:12px/1.8 Arial,sans-serif;color:#e0d2c8!important}
 .album-grid{gap:18px}
 .album-grid img{border-radius:4px}
 #wishList{max-width:600px;margin:auto}
 #wishList article{padding:26px 0!important}
 .bottom{padding-bottom:155px}
 .nav{bottom:max(16px,env(safe-area-inset-bottom));border-radius:99px;padding:5px 8px;background:#211d20c9;border-color:#dfc49c44;box-shadow:0 8px 32px #0003;max-width:calc(100vw - 24px)}
 .nav a{border-radius:99px;min-height:44px;display:grid;place-items:center;padding:12px 17px;font-size:10px}
 .nav a:hover,.nav a:focus-visible{background:#69374788}
 dialog{border-radius:12px;background:#211d20}
 #music{display:none!important}
 @media(max-width:600px){
 section{padding:72px 26px}
 .cover{padding:18px}.cover-inner{padding:42px 12px;min-height:80svh}
 .cover .monogram{font-size:86px}
 .cover h1.names{font-size:clamp(15px,4.15vw,24px)!important}
 .hero{padding:80px 22px 65px}
 .hero h1.names{font-size:clamp(16px,4.3vw,26px)!important}
 .envelope{height:280px;width:min(290px,78%);margin-top:65px}
 .profiles{grid-template-columns:1fr;gap:48px}
 .portrait{height:320px;max-width:245px;margin-bottom:25px}
 .events{grid-template-columns:1fr}
 .event{padding:28px 0!important}
 .event+ .event{border-left:0;border-top:1px solid #dfc49c44}
 .gallery{gap:14px}.photo,.photo:nth-child(even){height:220px;border-radius:80px 80px 3px 3px}.photo:nth-child(even){margin-top:30px}
 .nav a{padding:12px 12px;font-size:9px}
 .date{font-size:92px}.countdown{gap:12px}
 .bottom{padding-bottom:140px}
 }
 @media(prefers-reduced-motion:reduce){button,.button,.photo .art{transition:none}}
 `;
 document.head.append(style);
})();
