:root{--ink:#0B1220;--ink2:#101A2D;--ink3:#18233A;--line:#243049;--snow:#F4F6FA;--mut:#93A0B8;--soft:#C7D0E0;--lime:#C6FF2E;--gold:#F2C14E;--silver:#B9C3D3;--bronze:#D98A52;--danger:#FF7A70}
*{box-sizing:border-box;border-radius:0;margin:0}
html{background:var(--ink);scroll-padding-top:120px;-webkit-text-size-adjust:100%;overflow-x:clip}
body{background:var(--ink);color:var(--snow);font:400 16px/1.55 'Noto Sans Georgian',sans-serif;font-variant-numeric:tabular-nums;overflow-x:clip}
:focus-visible{outline:2px solid var(--lime);outline-offset:2px}
.p,.cd b,.stat b,.lg{font-family:Poppins,sans-serif;font-variant-numeric:tabular-nums}
a{color:inherit;text-decoration:none}button{font-family:inherit;cursor:pointer}
.w{max-width:1152px;margin:auto;padding:0 16px}

/* Header: ზემოთ ლოგო + რეგისტრაცია + ბურგერი, ქვემოთ სუფთა ტექსტური ზოლი + გამჭვირვალე ძებნა */
header{position:sticky;top:0;left:0;right:0;width:100%;z-index:40;background:rgba(11,18,32,.95);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border-bottom:1px solid var(--line);padding-top:env(safe-area-inset-top,0px);transform:none}
.hb{position:relative;display:flex;align-items:center;flex-wrap:wrap;gap:4px 10px;min-height:60px;padding-top:6px;padding-bottom:4px;min-width:0}
.lg{display:flex;align-items:center;gap:9px;font-size:19px;font-weight:700;white-space:nowrap;margin-right:auto;min-height:44px}
.lg img{width:26px;height:26px;object-fit:contain}.lg i,.ht i{font-style:normal;font-weight:300;color:var(--lime)}

.hd-right{display:flex;align-items:center;gap:6px;flex:none}
.hd-reg{min-height:38px;padding:0 14px;font-size:13.5px;white-space:nowrap}

.menu-anchor{position:relative}
.burger-clean{width:38px;height:38px;display:grid;place-items:center;background:transparent;border:0;color:var(--soft);transition:color .15s,background .15s}
.burger-clean:hover,.burger-clean.is-open{color:var(--snow);background:rgba(255,255,255,.06)}
.burger-lines{display:flex;flex-direction:column;justify-content:center;gap:4px;width:18px}
.burger-lines i{display:block;height:1.8px;width:100%;background:currentColor;font-style:normal}

/* Floating dropdown right under 3-line button */
.pop-menu{position:absolute;right:0;top:calc(100% + 6px);z-index:70;min-width:210px;padding:6px;background:var(--ink2);border:1px solid var(--line);box-shadow:0 18px 42px rgba(0,0,0,.62);display:grid;gap:2px}
.pop-item{display:flex;align-items:center;min-height:42px;padding:0 12px;font-size:14.5px;font-weight:600;color:var(--soft);transition:background .15s,color .15s}
.pop-item:hover,.pop-item.on{background:var(--ink3);color:var(--snow)}
.pop-item.is-reg{color:var(--lime);border-top:1px solid var(--line);margin-top:4px;padding-top:8px}

/* Bottom clean nav row (no boxes around links, transparent inline search input) */
.sub-nav{order:3;width:100%;max-width:100%;min-width:0;display:flex;align-items:center;gap:12px;padding:2px 0 4px}
.sub-nav a{position:relative;display:inline-flex;align-items:center;min-height:36px;padding:0;border:0;background:none;font-size:14px;font-weight:600;color:var(--soft);white-space:nowrap;transition:color .15s}
.sub-nav a:hover,.sub-nav a.on{color:var(--snow)}
.sub-nav a.on::after{content:'';position:absolute;left:0;right:0;bottom:2px;height:2px;background:var(--lime)}
.nav-desktop-extra{display:none}

.inline-search{margin-left:auto;flex:1 1 130px;min-width:0;max-width:185px;height:34px;display:flex;align-items:center;gap:6px;padding:0 8px;background:rgba(255,255,255,.03);border:1px solid rgba(244,246,250,.16);transition:border-color .15s,background .15s}
.inline-search:focus-within{background:rgba(255,255,255,.06);border-color:rgba(198,255,46,.55)}
.inline-search svg{width:14px;height:14px;flex:none;fill:none;stroke:rgba(244,246,250,.55);stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
.inline-search input{flex:1;min-width:0;width:100%;height:32px;border:0;background:transparent;padding:0;color:var(--snow);font-size:16px;line-height:1.2}
.inline-search input::placeholder{color:rgba(244,246,250,.48)}
.inline-search input:focus{outline:none}
.inline-search input::-webkit-search-cancel-button{-webkit-appearance:none}
.inline-search-clear{border:0;background:transparent;color:rgba(244,246,250,.55);font-size:12px;padding:0 2px;line-height:1}
.inline-search-clear:hover{color:var(--snow)}

/* Live search results dropdown (shown only while typing) */
.pop-search{position:absolute;left:16px;right:16px;top:100%;z-index:70;background:var(--ink2);border:1px solid var(--line);box-shadow:0 20px 44px rgba(0,0,0,.65)}
.pop-results{max-height:310px;overflow-y:auto}
.pop-result{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 14px;border-bottom:1px solid rgba(36,48,73,.55);transition:background .12s}
.pop-result:last-child{border-bottom:0}
.pop-result:hover{background:var(--ink3)}
.pop-result-main{min-width:0}
.pop-result-main b{display:block;font-size:14.5px;font-weight:600;color:var(--snow)}
.pop-result-main small{display:block;font-size:12px;color:var(--mut)}
.pop-kind{flex:none;font-size:11.5px;font-weight:600;color:var(--lime);opacity:.9}
.pop-empty{padding:16px;text-align:center;color:var(--mut);font-size:14px}

.btn{min-height:44px;padding:0 18px;display:inline-flex;align-items:center;justify-content:center;gap:8px;background:var(--lime);color:var(--ink);border:1px solid var(--lime);font:700 15px 'Noto Sans Georgian';text-align:center;line-height:1.2}
.btn.o{background:none;color:var(--lime)}.btn.g{background:none;color:var(--snow);border-color:var(--line)}.btn.g:hover,.btn.o:hover{border-color:var(--lime)}
.btn.big{min-height:52px;padding:0 28px;font-size:16px}
#wm{position:fixed;right:-80px;top:120px;width:min(360px,88vw);opacity:.13;pointer-events:none;z-index:0}
main{position:relative}
.pg{display:none;position:relative;z-index:1;padding:28px 0 48px}.pg.on{display:block}
h1,h2{letter-spacing:-.02em}
h1{font-weight:800;line-height:1.15;font-size:clamp(30px,8.5vw,52px);margin-bottom:20px}
h2{font-weight:800;line-height:1.25;font-size:clamp(22px,6vw,34px);margin-bottom:16px}
.mt{margin-top:40px}
.pi{width:20px;height:20px;fill:none;stroke:#C6FF2E;stroke-width:2;flex:none}
.hero{display:grid;gap:28px}
.meta{display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px}
.tag{display:inline-block;border:1px solid var(--lime);color:var(--lime);padding:6px 10px;font:600 13px Poppins,'Noto Sans Georgian';letter-spacing:.03em}
.pin{display:inline-flex;align-items:center;gap:8px;color:var(--soft);font:600 15px Poppins,'Noto Sans Georgian'}
.ht{font:700 clamp(38px,12vw,68px)/1.08 Poppins,sans-serif;letter-spacing:-.02em;margin:20px 0 24px}
.ht em{display:block;font:800 clamp(30px,8.6vw,52px)/1.15 'Noto Sans Georgian';font-style:normal;color:var(--lime);margin-top:4px}
.cd{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.cd div{background:var(--ink2);border:1px solid var(--line);text-align:center;padding:14px 2px 10px}
.cd b{display:block;font-weight:700;font-size:clamp(24px,8vw,44px);line-height:1.1}.cd small{color:var(--mut);font-size:12px}
.fee{background:var(--ink2);border:1px solid var(--line);border-left:4px solid var(--lime);padding:18px 18px 18px 20px}
.fee p{font:700 clamp(18px,5vw,26px)/1.45 'Noto Sans Georgian'}.fee em{font-style:normal;color:var(--lime);font-family:Poppins}
.fee small{display:block;color:var(--mut);margin-top:8px;font-size:14px}
details{background:var(--ink2);border:1px solid var(--line);margin-top:12px}details[open]{border-color:var(--lime)}
summary{list-style:none;display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:66px;padding:12px 16px;font:700 clamp(17px,4.5vw,21px)/1.45 'Noto Sans Georgian';cursor:pointer}
summary::-webkit-details-marker{display:none}
.cv{flex:none;width:32px;height:32px;border:1px solid var(--lime);display:grid;place-items:center}
.cv svg{width:18px;height:18px;fill:none;stroke:var(--lime);stroke-width:2.5}
details[open]>summary .cv{background:var(--lime)}details[open]>summary .cv svg{stroke:var(--ink);transform:rotate(180deg)}
.in{padding:4px 16px 20px}
.fg{display:grid;gap:0 20px}
label{display:block;color:var(--soft);font-size:14px;margin:16px 0 6px}label b{color:var(--lime)}
input,select{width:100%;min-height:48px;background:var(--ink);border:1px solid var(--line);color:var(--snow);padding:0 14px;font:16px 'Noto Sans Georgian'}
input::placeholder{color:var(--mut)}input.bad{border-color:var(--danger)}
.mr{display:flex;gap:8px;margin-top:8px}.mr .btn{flex:none}
.add{min-height:44px;margin-top:12px;border:1px dashed var(--line);background:none;color:var(--lime);padding:0 18px;font:600 15px 'Noto Sans Georgian'}
.sub{width:100%;margin-top:20px;min-height:52px;font-size:16px}
.err{color:var(--danger);margin-top:14px;font-size:15px}.ok{border:1px solid var(--lime);padding:14px;margin-top:14px}
pre{white-space:pre-wrap;background:var(--ink);border:1px solid var(--line);padding:12px;margin:10px 0;font:14px 'Noto Sans Georgian'}
.bg{display:grid;gap:12px;margin-top:16px}
.bk{background:var(--ink);border:1px solid var(--line);padding:14px 16px}.bk small{display:block;color:var(--mut);font-size:13px}
.bk b{display:block;font:600 clamp(14px,4vw,18px) Poppins;word-break:break-all;margin:4px 0 12px}
.hl{background:var(--ink3);border:1px solid var(--line);border-left:4px solid var(--lime);padding:14px 16px}.hl small{display:block;color:var(--lime);font-weight:700;font-size:13px;letter-spacing:.06em}.hl b{display:block;font-size:18px;margin-top:2px}
.g2{display:grid;grid-template-columns:minmax(0,1fr);gap:16px;width:100%;min-width:0}
.card{width:100%;min-width:0;max-width:100%;background:var(--ink2);border:1px solid var(--line);padding:20px;overflow:hidden}
.card .card{background:var(--ink);padding:14px 16px;margin-top:8px}
.card .btn{min-height:40px;padding:0 14px;font-size:14px}

/* Podium: centered, thin lime rule under title, II (left) - I (center, tallest) - III (right) */
.prize-head{display:flex;flex-direction:column;align-items:center;margin-bottom:14px}
.prize-head h2{margin-bottom:8px;text-align:center}
.prize-head::after{content:'';display:block;width:64px;height:2px;background:var(--lime)}

.md{display:flex;align-items:flex-end;justify-content:center;gap:8px;width:100%;max-width:min(300px,100%);margin:0 auto 18px;overflow:hidden}
.md div{flex:1 1 0;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:8px 4px;color:var(--ink);border:1px solid rgba(255,255,255,.16);text-align:center}
.md b{font:800 clamp(18.5px,4.8vw,23.5px)/1.05 Poppins,sans-serif;letter-spacing:.04em}
.md small{font:700 clamp(11.5px,3vw,13px)/1.15 'Noto Sans Georgian',sans-serif;opacity:.94}
.md .g2c{order:1;height:74px;background:var(--silver)}
.md .g1{order:2;height:102px;background:var(--gold)}
.md .g3{order:3;height:58px;background:var(--bronze)}
.g1{background:var(--gold);color:var(--ink)}.g2c{background:var(--silver);color:var(--ink)}.g3{background:var(--bronze);color:var(--ink)}

.prize-copy{width:100%;min-width:0;background:var(--ink);border:1px solid var(--line);padding:14px 12px;overflow:hidden}
.prize-lead{color:var(--snow);font-size:clamp(13px,3.5vw,15px);font-weight:700;letter-spacing:.01em;line-height:1.35;text-align:center;overflow-wrap:anywhere;margin-bottom:10px}
.prize-rows{display:grid;gap:8px;min-width:0}
.prize-row{position:relative;display:flex;align-items:center;justify-content:center;min-height:50px;min-width:0;padding:10px 42px;background:var(--ink2);border:1px solid var(--line);border-left:3px solid var(--lime);overflow:hidden}
.prize-row span{color:var(--snow);font-size:clamp(13.5px,3.6vw,17px);font-weight:700;line-height:1.25;text-align:center;overflow-wrap:anywhere}
.prize-ico{position:absolute;right:12px;width:19px;height:19px;fill:none;stroke:var(--lime);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;flex:none}

.stat{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px;margin:16px 0}
.stat div{background:var(--ink);border:1px solid var(--line);padding:12px 14px;min-width:0}.stat small{display:block;color:var(--soft);font-size:13px}
.stat b{display:block;font-weight:700;font-size:clamp(18px,5vw,26px);line-height:1.3;overflow-wrap:anywhere}
.stat.s3{grid-template-columns:repeat(3,1fr);gap:8px;margin:20px 0}.s3 b{color:var(--lime)}
.stat-box{margin-top:16px;padding:12px;border:1px solid var(--snow);background:var(--ink2)}
.stat-box-hd{display:flex;align-items:center;margin-bottom:10px;padding:6px 10px;border-left:3px solid var(--lime);background:var(--ink3);color:var(--snow);font:700 14px/1.3 'Noto Sans Georgian'}
.stat-box .stat{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:0}
.stat-box .stat div{padding:10px}
.stat-box .stat b{font-size:clamp(16px,4.6vw,22px)}
.sq{display:grid;place-items:center;flex:none;width:36px;height:36px;border:1px solid var(--line);font:700 16px Poppins}
.tr{display:flex;align-items:center;gap:12px;padding:12px 14px;background:var(--ink);border:1px solid var(--line);margin-top:8px;min-height:64px}
.tr:hover{border-color:var(--lime)}
.tr .n{flex:1;min-width:0}.tr .n b{display:block;font:600 16px/1.3 Poppins,'Noto Sans Georgian';white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tr .n small{display:block;color:var(--mut);font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tr .s{text-align:right;flex:none}.tr .s b{display:block;color:var(--lime);font:800 20px/1.2 Poppins}.tr .s small{color:var(--mut);font-size:12px;white-space:nowrap}
.it{display:flex;gap:14px;align-items:flex-start;padding:14px;background:var(--ink);border:1px solid var(--line);margin-top:8px}
.it .sq{border-color:var(--lime);color:var(--lime)}.it b{display:block;font-size:16px}.it small{display:block;color:var(--soft);font-size:14px;line-height:1.55}
.br{text-align:center;color:var(--mut);background:var(--ink3);padding:12px;border:1px solid var(--line);margin-top:8px}
.mx{background:var(--lime);color:var(--ink);font-weight:800;font-size:clamp(16px,4.4vw,20px);padding:16px 18px;margin-top:8px}
.rk{display:flex;align-items:center;gap:14px;margin:8px 0 4px}.rk .sq{width:auto;min-width:56px;height:40px;padding:0 10px;font-size:20px;font-weight:800}.rk h1{margin:0;font-size:clamp(24px,7vw,42px)}
.rr{display:flex;justify-content:space-between;gap:12px;color:var(--soft);font-size:15px}.rr b{color:var(--snow);font-family:Poppins}
.bar{height:10px;background:var(--ink3);margin:6px 0 16px}.bar i{display:block;height:100%;background:var(--lime)}
.cs{text-align:center;padding:48px 20px;margin-top:8px}.cs h1{margin:16px 0 12px}.cs p{color:var(--soft)}.cs p+p{color:var(--mut);font-size:14px;margin-top:6px}
footer{border-top:1px solid var(--line);padding:28px 0 calc(36px + env(safe-area-inset-bottom,0px));position:relative;z-index:1;background:var(--ink)}
.fw{display:flex;flex-direction:column;gap:20px;align-items:flex-start}.fw .t{color:var(--mut);font-size:14px}
.so{display:flex;gap:10px}.so a{width:44px;height:44px;border:1px solid var(--line);display:grid;place-items:center;color:var(--snow)}.so a:hover{border-color:var(--lime);color:var(--lime)}.so svg{width:20px;height:20px}
.at{width:100%;border-collapse:collapse;min-width:1150px}.at th,.at td{padding:12px 10px;border-bottom:1px solid var(--line);text-align:left;font-size:15px;vertical-align:top}.at th{color:var(--mut);font-weight:600}
.tb{display:flex;gap:12px;flex-wrap:wrap;align-items:center;margin-bottom:20px}.tb input{flex:1;min-width:200px}

/* Gallery accordion blocks */
.gallery-pg,.gal-block,.gal-panel{overflow-anchor:none}
.gal-block{background:var(--ink2);border:1px solid var(--line);border-left:4px solid var(--line);margin-top:12px;scroll-margin-top:124px}
.gal-block[open]{border-color:var(--lime);border-left-color:var(--lime)}
.gal-panel{animation:galFadeIn .22s ease-out}
@keyframes galFadeIn{from{opacity:.35;transform:translateY(4px)}to{opacity:1;transform:translateY(0)}}
.gal-sum-title{display:flex;align-items:center;gap:12px;flex-wrap:wrap;min-width:0}
.gal-title-badge{display:inline-flex;align-items:center;min-height:38px;padding:4px 14px;border:1px solid var(--lime);background:none;color:var(--snow);font:700 clamp(16px,4.2vw,18px)/1.45 'Noto Sans Georgian';letter-spacing:-.01em;white-space:nowrap;transition:background .15s,color .15s}
details[open] .gal-title-badge:not(.is-sm){background:none;color:var(--snow);border-color:var(--lime)}
.gal-title-badge.is-sm{min-height:32px;padding:2px 10px;font-size:14px;line-height:1.4;color:var(--snow)}
.gal-date{display:inline-flex;align-items:center;min-height:38px;padding:2px 4px;color:var(--snow);font:700 clamp(16px,4.2vw,18px)/1.45 'Noto Sans Georgian',Poppins;letter-spacing:.01em;white-space:nowrap}
.gal-date.is-sm{min-height:32px;font-size:14px;line-height:1.4}
.gal-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:6px}
.gal-frame{position:relative;display:block;width:100%;aspect-ratio:4/3;padding:3px;background:var(--ink);border:1px solid var(--line);overflow:hidden;transition:border-color .15s}
.gal-frame:hover,.gal-frame:focus-visible{border-color:var(--lime)}
.gal-frame img{display:block;width:100%;height:100%;object-fit:cover}
.gal-frame.is-skel{background:var(--ink3);animation:galPulse 1.1s ease-in-out infinite}
@keyframes galPulse{0%,100%{opacity:.45}50%{opacity:.85}}

/* Lightbox */
.lb-backdrop{position:fixed;inset:0;z-index:80;display:flex;align-items:center;justify-content:center;padding:6px;background:rgba(8,13,24,.96);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);overscroll-behavior:contain}
.lb-shell{width:100%;max-width:1320px;max-height:98dvh;display:flex;flex-direction:column;background:var(--ink);border:1px solid var(--line)}
.lb-top{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 12px;background:var(--ink2);border-bottom:1px solid var(--line)}
.lb-meta{display:flex;align-items:center;gap:10px;min-width:0;flex:1}
.lb-actions{display:flex;align-items:center;gap:6px;flex:none}
.lb-actions .btn.g{width:34px;min-height:34px;padding:0;background:none;border-color:var(--line);color:var(--snow)}
.lb-actions .btn.g:hover{border-color:var(--lime);color:var(--lime)}
.lb-stage{position:relative;flex:1;min-height:0;display:flex;align-items:center;justify-content:center;padding:6px;background:var(--ink);touch-action:pan-y}
.lb-frame{position:relative;padding:0;background:none;border:1px solid var(--line);box-shadow:0 24px 60px rgba(0,0,0,.7);max-width:100%;max-height:100%;display:flex}
.lb-img{display:block;max-width:100%;max-height:calc(98dvh - 102px);width:auto;height:auto;object-fit:contain}
.lb-arrow{position:absolute;top:50%;transform:translateY(-50%);width:44px;height:68px;padding:0;appearance:none;-webkit-appearance:none;background:none !important;border:0 !important;outline:none !important;box-shadow:none !important;color:rgba(244,246,250,.34);display:grid;place-items:center;cursor:pointer;transition:color .15s,transform .15s;-webkit-tap-highlight-color:transparent;filter:drop-shadow(0 1px 6px rgba(0,0,0,.45))}
.lb-arrow svg{width:30px;height:30px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:square;stroke-linejoin:miter}
.lb-arrow:hover,.lb-arrow:focus-visible{color:rgba(244,246,250,.86)}
.lb-arrow:active{transform:translateY(-50%) scale(.92)}
.lb-arrow.is-prev{left:2px}.lb-arrow.is-next{right:2px}
.lb-dock{border-top:1px solid var(--line);background:var(--ink2)}
.lb-dock-dl{width:100%;min-height:42px;border:0;background:transparent;color:var(--snow);font:600 14px 'Noto Sans Georgian';letter-spacing:.01em;transition:background .15s,color .15s}
.lb-dock-dl:hover{background:var(--ink3);color:var(--snow)}
.lb-dock-dl:disabled{opacity:.65;cursor:wait}

/* Tournaments page */
.tournaments-pg,.tournaments-pg details,.tournaments-pg .in{overflow-anchor:none}
.tournaments-pg details{scroll-margin-top:124px}
.tournaments-pg summary{gap:10px;padding:12px 14px}
.tour-title-row{display:grid;grid-template-columns:126px minmax(0,1fr);align-items:center;gap:14px;flex:1 1 auto;min-width:0;line-height:1.35}
.tour-pill{display:inline-flex;align-items:center;justify-content:center;width:100%;min-height:40px;padding:5px 10px;border:1px solid var(--lime);background:none;color:var(--snow);font:700 clamp(15px,4vw,19px)/1.35 'Noto Sans Georgian',Poppins;white-space:nowrap}
.tournaments-pg details[open] > summary .tour-pill{background:none;color:var(--snow);border-color:var(--lime)}
.tour-date{justify-self:start;text-align:left;color:var(--snow);font:700 clamp(14px,3.7vw,19px)/1.35 'Noto Sans Georgian',Poppins;white-space:nowrap}

/* Team roster selector & player card */
.roster-box{background:var(--ink2);border:1px solid var(--line);padding:16px;margin-top:14px}
.roster-box h2,.roster-head{font-size:clamp(18px,5vw,22px);margin-bottom:12px}
.roster-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:8px}
.roster-item{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;min-height:48px;padding:10px 12px;background:var(--ink);border:1px solid var(--line);color:var(--snow);text-align:left;transition:border-color .15s,background .15s}
.roster-item:hover{border-color:var(--lime)}
.roster-item.is-active,.roster-item[aria-pressed="true"]{background:var(--ink3);border-color:var(--lime);box-shadow:inset 3px 0 0 var(--lime)}
.roster-name{flex:1 1 auto;min-width:0;font:600 clamp(14px,3.9vw,15.5px)/1.4 'Noto Sans Georgian',Poppins;color:var(--snow);white-space:normal;overflow-wrap:anywhere}
.roster-role{flex:none;padding:2px 8px;border:1px solid var(--line);color:var(--soft);font:600 11px/1.3 Poppins,sans-serif;letter-spacing:.02em;white-space:nowrap}
.roster-item.is-active .roster-role,.roster-item[aria-pressed="true"] .roster-role{border-color:var(--lime);color:var(--lime)}
.player-card{margin-top:12px;padding:14px;background:var(--ink);border:1px solid var(--snow)}
.player-card-top{display:flex;align-items:baseline;justify-content:space-between;gap:12px;padding-bottom:10px;margin-bottom:10px;border-bottom:1px solid var(--line)}
.player-card-top b{font:700 clamp(16px,4.4vw,19px)/1.35 'Noto Sans Georgian',Poppins;color:var(--snow)}
.player-card-top span{color:var(--mut);font-size:13px;white-space:nowrap}
.player-stats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.player-stat{padding:10px 12px;background:var(--ink2);border:1px solid var(--line);min-width:0}
.player-stat small{display:block;color:var(--mut);font-size:12px;line-height:1.35}
.player-stat b{display:block;margin-top:4px;color:var(--snow);font:700 clamp(16px,4.5vw,20px)/1.3 'Noto Sans Georgian',Poppins;overflow-wrap:anywhere}

@media(min-width:768px){
.w{padding:0 24px}.pg{padding:48px 0 72px}.mt{margin-top:56px}
.hb{flex-wrap:nowrap;gap:22px;min-height:68px;padding-top:0;padding-bottom:0}
.lg{margin-right:0;font-size:22px}.lg img{width:34px;height:34px}
.hd-right{order:3}
.sub-nav{order:2;width:auto;flex:1;justify-content:center;gap:22px;padding:0}
.nav-desktop-extra{display:flex;align-items:center;gap:22px}
.inline-search{margin-left:8px;flex:0 0 220px;max-width:220px}
.pop-search{left:auto;right:16px;width:420px}
.btn{font-size:16px}#wm{right:-60px;top:110px;width:480px}
.fg{grid-template-columns:1fr 1fr}.fg .full{grid-column:1/-1}
.bg{grid-template-columns:1fr 1fr}.g2{grid-template-columns:repeat(2,minmax(0,1fr));gap:24px}
.card{padding:28px}.card .card{padding:16px 18px}.in{padding:8px 24px 28px}summary{padding:14px 24px;min-height:76px}
.fee{padding:24px 28px}
.prize-head::after{width:76px}
.md{max-width:340px;gap:10px;margin:0 auto 20px}.md .g2c{height:86px}.md .g1{height:118px}.md .g3{height:68px}
.prize-copy{padding:16px 14px}
.prize-lead{font-size:15.5px}
.prize-row span{font-size:18px}
.cd{gap:12px}.cd div{padding:26px 6px 18px}.cd small{font-size:14px}
.tr{padding:16px 20px;gap:18px}.tr .n b{font-size:18px}.tr .n small{font-size:14px}.tr .s b{font-size:24px}.tr .s small{font-size:14px}
.sq{width:44px;height:44px;font-size:18px}.it{padding:18px 22px;gap:20px}.it b{font-size:19px}.it small{font-size:15px}
.stat{grid-template-columns:repeat(4,1fr);gap:12px}.stat div{padding:16px 18px}.stat small{font-size:14px}.stat.s3{gap:16px;grid-template-columns:repeat(3,1fr)}.mx{padding:22px 24px}
.stat-box{padding:18px}.stat-box-hd{padding:8px 12px;margin-bottom:14px;font-size:15px}.stat-box .stat{grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}
.fw{flex-direction:row;align-items:center;justify-content:space-between}.fw .t{text-align:center;flex:1}
.gal-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
.lb-backdrop{padding:14px}.lb-stage{padding:10px}.lb-img{max-height:calc(98dvh - 110px)}
.lb-arrow{width:56px;height:96px}.lb-arrow svg{width:40px;height:40px}
.lb-arrow.is-prev{left:8px}.lb-arrow.is-next{right:8px}
.tour-title-row{grid-template-columns:150px minmax(0,1fr);gap:18px}
.roster-box{padding:20px}.roster-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.player-stats{grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
}

@media(min-width:1024px){
.w{padding:0 32px}.mt{margin-top:72px}
.hero{grid-template-columns:1.1fr .9fr;gap:56px;align-items:center}.ht{margin:24px 0 32px}.pg{padding-top:64px}
#wm{width:560px;right:-40px;top:130px;opacity:.14}
.gal-grid{grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}
}
