import { useState, useEffect, useRef, useMemo } from "react";

const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Fredoka+One&family=Nunito:wght@400;500;600;700;800&display=swap');`;

const STYLES = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body, #root { font-family: 'Nunito', sans-serif; background: #FDF6E3; height: 100vh; overflow: hidden; }
  .app { display: flex; height: 100vh; overflow: hidden; }

  .sidebar { width: 340px; min-width: 340px; background: #FFFDF5; border-right: 2px solid #E8C99A; display: flex; flex-direction: column; z-index: 10; }
  .sb-head { padding: 14px 18px 10px; background: #E8633A; }
  .sb-top { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
  .logo { font-family: 'Fredoka One', cursive; font-size: 22px; color: #FFFDF5; display: flex; align-items: center; gap: 8px; }
  .tagline { font-size: 11px; color: #FFCFB4; font-weight: 600; margin-top: 2px; }

  .upill { display: flex; align-items: center; gap: 6px; background: rgba(255,255,255,0.2); padding: 4px 9px 4px 4px; border-radius: 20px; cursor: pointer; transition: background 0.15s; border: none; font-family: 'Nunito', sans-serif; }
  .upill:hover { background: rgba(255,255,255,0.3); }
  .upill-av { width: 24px; height: 24px; border-radius: 50%; background: white; color: #E8633A; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 12px; }
  .upill-name { color: white; font-size: 11px; font-weight: 700; }
  .upill-bg { background: #FFD700; color: #7A5C00; font-size: 10px; font-weight: 800; padding: 1px 6px; border-radius: 10px; }

  .vtabs { display: flex; background: #C94B1E; }
  .vtab { flex: 1; padding: 10px; font-weight: 700; font-size: 13px; color: rgba(255,255,255,0.7); cursor: pointer; border: none; background: transparent; border-bottom: 3px solid transparent; transition: all 0.15s; font-family: 'Nunito', sans-serif; }
  .vtab.active { color: white; border-bottom-color: #FFD700; background: #B83E15; }
  .vtab:hover:not(.active) { color: white; background: rgba(255,255,255,0.08); }

  .search { padding: 12px 16px; border-bottom: 1.5px solid #ECD9B8; }
  .search input { width: 100%; padding: 9px 14px; border-radius: 20px; border: 1.5px solid #D4B896; background: #FDF6E3; font-family: 'Nunito', sans-serif; font-size: 14px; color: #3D2C1E; outline: none; transition: border-color 0.2s; }
  .search input:focus { border-color: #E8633A; }

  .filters { padding: 10px 16px; border-bottom: 1.5px solid #ECD9B8; display: flex; gap: 6px; flex-wrap: wrap; }
  .chip { padding: 5px 11px; border-radius: 14px; border: 1.5px solid #D4B896; font-size: 12px; font-weight: 700; font-family: 'Nunito', sans-serif; cursor: pointer; transition: all 0.15s; background: #FDF6E3; color: #7A5C42; }
  .chip.active { background: #E8633A; border-color: #E8633A; color: white; }
  .chip:hover:not(.active) { border-color: #E8633A; color: #E8633A; }
  .chip.lost-chip { background: #FFE8E8; border-color: #D9534F; color: #721C24; }
  .chip.lost-chip.active { background: #D9534F; border-color: #D9534F; color: white; }

  .clist { flex: 1; overflow-y: auto; padding: 8px 0; }
  .citem { display: flex; align-items: center; gap: 12px; padding: 12px 16px; cursor: pointer; transition: background 0.15s; border-bottom: 1px solid #F0E5D0; }
  .citem:hover { background: #FDF0E0; }
  .citem.sel { background: #FFEFE3; }
  .cav { width: 46px; height: 46px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 24px; flex-shrink: 0; border: 2px solid #E8C99A; background-size: cover; background-position: center; }
  .cinfo { flex: 1; min-width: 0; }
  .cname { font-size: 15px; font-weight: 700; color: #3D2C1E; display: flex; align-items: center; gap: 6px; }
  .csub { font-size: 12px; color: #9A7B5E; margin-top: 1px; }
  .cbadge { font-size: 10px; font-weight: 700; padding: 3px 8px; border-radius: 10px; white-space: nowrap; }
  .b-owned { background: #D4EDDA; color: #1E6F3E; }
  .b-stray { background: #FFF3CD; color: #856404; }
  .b-community { background: #D1ECF1; color: #0C5460; }
  .b-lost { background: #F8D7DA; color: #721C24; border: 1px solid #D9534F; animation: lostPulse 2s infinite; }
  @keyframes lostPulse { 0%,100% { box-shadow: 0 0 0 0 rgba(217,83,79,0.4); } 50% { box-shadow: 0 0 0 4px rgba(217,83,79,0); } }
  .hdot { width: 10px; height: 10px; border-radius: 50%; display: inline-block; }
  .h-injured { background: #D9534F; box-shadow: 0 0 0 2px rgba(217,83,79,0.25); }
  .h-missing { background: #F0AD4E; box-shadow: 0 0 0 2px rgba(240,173,78,0.25); }
  .h-needs_food { background: #FFD700; box-shadow: 0 0 0 2px rgba(255,215,0,0.25); }

  .actbtn { margin: 8px 16px 0; padding: 11px; background: #E8633A; color: white; border: none; border-radius: 12px; font-family: 'Fredoka One', cursive; font-size: 15px; cursor: pointer; transition: all 0.15s; display: flex; align-items: center; justify-content: center; gap: 8px; width: calc(100% - 32px); }
  .actbtn:hover { background: #D4562F; transform: translateY(-1px); }
  .actbtn.lost { background: #D9534F; }
  .actbtn.lost:hover { background: #B83E3A; }

  .map-area { flex: 1; position: relative; overflow: hidden; background: #E8DFC8; }

  .pcircle { position: absolute; transform: translate(-50%, -50%); border-radius: 50%; border: 2px dashed rgba(232,99,58,0.4); background: rgba(232,99,58,0.08); pointer-events: none; z-index: 4; }
  .pcircle.lost { border-color: rgba(217,83,79,0.6); background: rgba(217,83,79,0.12); }

  .marker { position: absolute; transform: translate(-50%, -50%); cursor: pointer; transition: transform 0.15s; z-index: 5; }
  .marker:hover { transform: translate(-50%, -50%) scale(1.2); z-index: 6; }
  .marker.sel { transform: translate(-50%, -50%) scale(1.3); z-index: 7; }
  .mbubble { background: white; border: 2.5px solid #E8633A; border-radius: 50%; width: 46px; height: 46px; display: flex; align-items: center; justify-content: center; font-size: 24px; box-shadow: 0 3px 10px rgba(0,0,0,0.18); transition: all 0.15s; background-size: cover; background-position: center; overflow: hidden; }
  .marker.sel .mbubble { border-color: #2D6A4F; box-shadow: 0 4px 16px rgba(45,106,79,0.35); }
  .mbubble.has-photo { font-size: 0; }
  .marker.lost .mbubble { border-color: #D9534F; animation: lostPulse 2s infinite; }
  .malert { position: absolute; top: -6px; right: -6px; width: 18px; height: 18px; border-radius: 50%; border: 2px solid white; font-size: 11px; display: flex; align-items: center; justify-content: center; z-index: 1; }
  .a-injured { background: #D9534F; }
  .a-missing { background: #F0AD4E; }
  .a-needs_food { background: #FFD700; }
  .a-lost { background: #D9534F; color: white; }
  .mlabel { background: #3D2C1E; color: white; font-size: 10px; font-weight: 700; padding: 2px 7px; border-radius: 8px; margin-top: 3px; white-space: nowrap; text-align: center; max-width: 80px; overflow: hidden; text-overflow: ellipsis; }
  .marker.lost .mlabel { background: #D9534F; }

  .panel { position: absolute; top: 16px; right: 16px; width: 360px; background: #FFFDF5; border-radius: 18px; border: 2px solid #E8C99A; box-shadow: 0 8px 32px rgba(0,0,0,0.15); z-index: 20; overflow: hidden; animation: slideIn 0.2s ease; max-height: calc(100vh - 32px); display: flex; flex-direction: column; }
  @keyframes slideIn { from { opacity: 0; transform: translateX(20px); } to { opacity: 1; transform: translateX(0); } }
  .phead { background: linear-gradient(135deg, #E8633A, #C94B1E); padding: 18px 20px; display: flex; align-items: flex-start; gap: 14px; flex-shrink: 0; position: relative; }
  .phead.lost { background: linear-gradient(135deg, #D9534F, #B83E3A); }
  .pphoto { font-size: 44px; background: rgba(255,255,255,0.2); border-radius: 14px; width: 78px; height: 78px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; background-size: cover; background-position: center; overflow: hidden; }
  .pname { font-family: 'Fredoka One', cursive; font-size: 22px; color: white; line-height: 1.1; }
  .pbreed { font-size: 13px; color: rgba(255,255,255,0.85); margin-top: 4px; }
  .pbadges { display: flex; gap: 6px; margin-top: 8px; flex-wrap: wrap; }
  .pbg { font-size: 11px; font-weight: 700; padding: 3px 9px; border-radius: 10px; background: rgba(255,255,255,0.25); color: white; }
  .pbg.urgent { background: #FFE066; color: #7A5C00; }
  .pact { display: flex; gap: 6px; margin-top: 10px; flex-wrap: wrap; }
  .pactbtn { background: rgba(255,255,255,0.22); color: white; border: none; padding: 5px 10px; border-radius: 8px; font-size: 11px; font-weight: 700; cursor: pointer; font-family: 'Nunito', sans-serif; transition: background 0.15s; }
  .pactbtn:hover { background: rgba(255,255,255,0.35); }
  .pactbtn.danger:hover { background: rgba(217,83,79,0.7); }

  .hactions { display: flex; gap: 8px; padding: 12px 16px; background: #FDF0E0; border-bottom: 1.5px solid #E8C99A; }
  .hbtn { flex: 1; padding: 9px; border-radius: 10px; border: 1.5px solid #E8C99A; background: #FFFDF5; font-family: 'Nunito', sans-serif; font-size: 12px; font-weight: 700; color: #3D2C1E; cursor: pointer; transition: all 0.15s; }
  .hbtn:hover { background: #E8633A; color: white; border-color: #E8633A; transform: translateY(-1px); }
  .hbtn.foster:hover { background: #2D6A4F; border-color: #2D6A4F; }

  .hbanner { padding: 10px 16px; font-size: 13px; font-weight: 700; flex-shrink: 0; }
  .hb-injured { background: #F8D7DA; color: #721C24; border-bottom: 1px solid #F5C6CB; }
  .hb-missing, .hb-lost { background: #F8D7DA; color: #721C24; border-bottom: 1px solid #D9534F; }
  .hb-needs_food { background: #FFF3CD; color: #7A5C00; border-bottom: 1px solid #FFD700; }

  .pnotice { padding: 8px 16px; font-size: 11px; font-weight: 700; background: #E2F0F7; color: #0C5460; border-bottom: 1px solid #B8D8E5; }

  .ptabs { display: flex; background: #FDF0E0; border-bottom: 1.5px solid #E8C99A; flex-shrink: 0; }
  .ptab { flex: 1; padding: 9px 4px; font-size: 11px; font-weight: 700; color: #9A7B5E; cursor: pointer; border: none; background: transparent; border-bottom: 2.5px solid transparent; transition: all 0.15s; font-family: 'Nunito', sans-serif; }
  .ptab.active { color: #E8633A; border-bottom-color: #E8633A; background: #FFFDF5; }
  .ptab:hover:not(.active) { color: #E8633A; }

  .pbody { padding: 16px; overflow-y: auto; flex: 1; }
  .psec { margin-bottom: 14px; }
  .psec-title { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.8px; color: #9A7B5E; margin-bottom: 6px; }
  .prow { display: flex; justify-content: space-between; align-items: center; padding: 5px 0; border-bottom: 1px solid #F0E5D0; font-size: 13px; }
  .prow:last-child { border-bottom: none; }
  .plabel { color: #7A5C42; font-weight: 600; }
  .pval { color: #3D2C1E; font-weight: 700; text-align: right; max-width: 200px; }
  .tags { display: flex; gap: 5px; flex-wrap: wrap; margin-top: 4px; }
  .tag { background: #FDF0E0; border: 1.5px solid #E8C99A; border-radius: 10px; padding: 3px 9px; font-size: 12px; color: #7A5C42; font-weight: 600; }
  .tag.like { background: #D4EDDA; border-color: #A8D8B5; color: #1E6F3E; }
  .tag.dislike { background: #F8D7DA; border-color: #F5C6CB; color: #721C24; }

  .pclose { position: absolute; top: 12px; right: 14px; background: rgba(255,255,255,0.25); border: none; color: white; font-size: 18px; width: 28px; height: 28px; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; font-weight: 700; }
  .pclose:hover { background: rgba(255,255,255,0.4); }

  .footer { background: #FDF6E3; border-top: 2px solid #E8C99A; padding: 10px 16px; font-size: 11px; color: #7A5C42; font-weight: 600; text-align: center; line-height: 1.4; }
  .footer a { color: #E8633A; text-decoration: none; font-weight: 800; cursor: pointer; }
  .footer a:hover { text-decoration: underline; }

  .feed { background: #FDF6E3; border: 1.5px solid #E8C99A; border-radius: 12px; padding: 10px 12px; margin-bottom: 8px; }
  .feed-meta { display: flex; justify-content: space-between; align-items: center; font-size: 11px; color: #9A7B5E; font-weight: 700; margin-bottom: 4px; }
  .feed-author { color: #E8633A; }
  .feed-text { font-size: 13px; color: #3D2C1E; line-height: 1.5; }

  .feed-row { display: flex; gap: 6px; margin-bottom: 12px; }
  .feed-input { flex: 1; padding: 8px 12px; border-radius: 10px; border: 1.5px solid #D4B896; background: #FDF6E3; font-family: 'Nunito', sans-serif; font-size: 13px; color: #3D2C1E; outline: none; }
  .feed-input:focus { border-color: #E8633A; }
  .feed-btn { background: #E8633A; color: white; border: none; padding: 8px 14px; border-radius: 10px; font-weight: 700; cursor: pointer; font-family: 'Nunito', sans-serif; font-size: 13px; }
  .feed-btn:hover { background: #D4562F; }
  .feed-btn:disabled { background: #D4B896; cursor: not-allowed; }

  .overlay { position: absolute; inset: 0; background: rgba(61,44,30,0.55); z-index: 30; display: flex; align-items: center; justify-content: center; padding: 20px; backdrop-filter: blur(2px); }
  .modal { background: #FFFDF5; border-radius: 20px; width: 540px; max-height: 90vh; overflow-y: auto; box-shadow: 0 16px 48px rgba(0,0,0,0.25); }
  .modal.narrow { width: 460px; }
  .modal-head { background: #E8633A; padding: 18px 22px; border-radius: 18px 18px 0 0; display: flex; align-items: center; justify-content: space-between; position: sticky; top: 0; z-index: 5; }
  .modal-head.lost { background: #D9534F; }
  .modal-title { font-family: 'Fredoka One', cursive; font-size: 21px; color: white; }
  .modal-close { background: rgba(255,255,255,0.25); border: none; color: white; font-size: 20px; width: 32px; height: 32px; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; }
  .modal-body { padding: 18px 22px; }

  .fgrid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  .fg { display: flex; flex-direction: column; gap: 5px; }
  .fg.full { grid-column: 1 / -1; }
  .flabel { font-size: 12px; font-weight: 700; color: #7A5C42; text-transform: uppercase; letter-spacing: 0.5px; }
  .finput, .fselect, .ftarea { width: 100%; padding: 9px 13px; border-radius: 10px; border: 1.5px solid #D4B896; background: #FDF6E3; font-family: 'Nunito', sans-serif; font-size: 14px; color: #3D2C1E; outline: none; transition: border-color 0.2s; }
  .finput:focus, .fselect:focus, .ftarea:focus { border-color: #E8633A; }
  .ftarea { resize: vertical; min-height: 60px; }

  .photo-up { display: flex; align-items: center; gap: 12px; padding: 12px; background: #FDF6E3; border: 2px dashed #D4B896; border-radius: 12px; cursor: pointer; transition: border-color 0.15s; }
  .photo-up:hover { border-color: #E8633A; }
  .photo-prev { width: 64px; height: 64px; border-radius: 12px; background: #FDF0E0; display: flex; align-items: center; justify-content: center; font-size: 28px; flex-shrink: 0; background-size: cover; background-position: center; border: 2px solid #E8C99A; overflow: hidden; }
  .photo-txt { flex: 1; }
  .photo-txt strong { color: #E8633A; font-size: 14px; }
  .photo-txt small { color: #9A7B5E; font-size: 11px; display: block; margin-top: 2px; }
  .photo-clr { background: transparent; border: 1.5px solid #D4B896; color: #9A7B5E; padding: 4px 10px; border-radius: 8px; font-size: 11px; font-weight: 700; cursor: pointer; }

  .epick { display: flex; gap: 6px; flex-wrap: wrap; }
  .eopt { font-size: 22px; padding: 5px; border-radius: 8px; border: 2px solid transparent; cursor: pointer; transition: all 0.1s; background: #FDF6E3; }
  .eopt.sel { border-color: #E8633A; background: #FFE8DC; }
  .eopt:hover { transform: scale(1.15); }

  .submit { width: 100%; padding: 13px; background: #E8633A; color: white; border: none; border-radius: 12px; font-family: 'Fredoka One', cursive; font-size: 17px; cursor: pointer; margin-top: 10px; transition: all 0.15s; }
  .submit:hover:not(:disabled) { background: #D4562F; }
  .submit:disabled { background: #C9C2B4; cursor: not-allowed; }
  .submit.lost { background: #D9534F; }
  .submit.lost:hover:not(:disabled) { background: #B83E3A; }
  .submit.foster { background: #2D6A4F; }

  .hint { position: absolute; bottom: 16px; left: 50%; transform: translateX(-50%); background: rgba(61,44,30,0.85); color: #FDF6E3; font-size: 13px; font-weight: 600; padding: 10px 18px; border-radius: 20px; pointer-events: none; }

  .empty { text-align: center; padding: 32px 16px; color: #9A7B5E; }
  .empty-i { font-size: 40px; margin-bottom: 8px; }
  .empty-t { font-size: 14px; font-weight: 600; }

  .stats { padding: 24px; overflow-y: auto; height: 100%; background: #FDF6E3; }
  .stats-h { font-family: 'Fredoka One', cursive; font-size: 32px; color: #3D2C1E; margin-bottom: 4px; }
  .stats-s { font-size: 14px; color: #9A7B5E; font-weight: 600; margin-bottom: 24px; }
  .sgrid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 14px; margin-bottom: 24px; }
  .scard { background: #FFFDF5; border: 2px solid #E8C99A; border-radius: 16px; padding: 18px; }
  .scard.acc { background: #E8633A; border-color: #E8633A; color: white; }
  .scard.alert { background: #FFF3CD; border-color: #FFD700; }
  .scard.lost { background: #F8D7DA; border-color: #D9534F; }
  .slabel { font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.8px; color: #9A7B5E; }
  .scard.acc .slabel { color: rgba(255,255,255,0.85); }
  .scard.alert .slabel { color: #856404; }
  .scard.lost .slabel { color: #721C24; }
  .snum { font-family: 'Fredoka One', cursive; font-size: 38px; color: #3D2C1E; line-height: 1.1; margin-top: 4px; }
  .scard.acc .snum { color: white; }
  .scard.alert .snum { color: #7A5C00; }
  .scard.lost .snum { color: #721C24; }
  .sdetail { font-size: 12px; color: #7A5C42; font-weight: 600; margin-top: 4px; }
  .scard.acc .sdetail { color: rgba(255,255,255,0.85); }

  .ssec { background: #FFFDF5; border: 2px solid #E8C99A; border-radius: 16px; padding: 20px; margin-bottom: 16px; }
  .ssec-t { font-family: 'Fredoka One', cursive; font-size: 18px; color: #3D2C1E; margin-bottom: 12px; }

  .barr { display: grid; grid-template-columns: 130px 1fr 50px; gap: 10px; align-items: center; padding: 6px 0; }
  .bar-l { font-size: 13px; font-weight: 700; color: #3D2C1E; }
  .bar-t { height: 18px; background: #FDF0E0; border-radius: 9px; overflow: hidden; border: 1px solid #E8C99A; }
  .bar-f { height: 100%; background: linear-gradient(90deg, #E8633A, #F4A261); border-radius: 9px; transition: width 0.4s; }
  .bar-c { font-size: 13px; font-weight: 700; color: #7A5C42; text-align: right; }

  .activity { display: flex; gap: 10px; padding: 10px 0; border-bottom: 1px solid #F0E5D0; }
  .activity:last-child { border-bottom: none; }
  .act-i { width: 34px; height: 34px; border-radius: 50%; background: #FDF0E0; display: flex; align-items: center; justify-content: center; font-size: 18px; flex-shrink: 0; border: 2px solid #E8C99A; }
  .act-t { flex: 1; font-size: 13px; color: #3D2C1E; }
  .act-t strong { color: #E8633A; }
  .act-time { font-size: 11px; color: #9A7B5E; font-weight: 600; margin-top: 2px; }

  .pledge { background: #FFFDF5; border-radius: 20px; width: 520px; max-height: 90vh; overflow-y: auto; box-shadow: 0 16px 48px rgba(0,0,0,0.3); }
  .pledge-hero { background: linear-gradient(135deg, #E8633A, #C94B1E); color: white; padding: 30px 28px; border-radius: 18px 18px 0 0; text-align: center; }
  .pledge-e { font-size: 56px; margin-bottom: 8px; }
  .pledge-t { font-family: 'Fredoka One', cursive; font-size: 28px; }
  .pledge-tag { font-size: 14px; color: rgba(255,255,255,0.9); margin-top: 4px; font-weight: 600; }
  .pledge-body { padding: 24px 28px; }
  .pledge-intro { font-size: 14px; color: #3D2C1E; line-height: 1.6; margin-bottom: 20px; }
  .pcheck { background: #FDF6E3; border: 1.5px solid #E8C99A; border-radius: 14px; padding: 14px; margin-bottom: 18px; }
  .pitem { display: flex; align-items: flex-start; gap: 10px; padding: 8px 0; cursor: pointer; }
  .pchk { width: 22px; height: 22px; border: 2px solid #D4B896; border-radius: 6px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; background: white; transition: all 0.15s; margin-top: 1px; color: white; font-weight: 800; font-size: 14px; }
  .pitem.checked .pchk { background: #2D6A4F; border-color: #2D6A4F; }
  .pitem-t { font-size: 13px; color: #3D2C1E; line-height: 1.5; font-weight: 600; }

  .um-hero { background: linear-gradient(135deg, #E8633A, #C94B1E); padding: 24px; color: white; border-radius: 18px 18px 0 0; display: flex; align-items: center; gap: 16px; position: relative; }
  .um-av { width: 64px; height: 64px; border-radius: 50%; background: white; color: #E8633A; display: flex; align-items: center; justify-content: center; font-family: 'Fredoka One', cursive; font-size: 28px; flex-shrink: 0; }
  .um-name { font-family: 'Fredoka One', cursive; font-size: 24px; }
  .um-stats { font-size: 12px; color: rgba(255,255,255,0.85); margin-top: 4px; font-weight: 600; }

  .bgrid { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 12px; }
  .bcard { background: #FFFDF5; border: 2px solid #E8C99A; border-radius: 14px; padding: 14px 10px; text-align: center; transition: all 0.2s; }
  .bcard.earned { background: linear-gradient(135deg, #FFF8DC, #FFE8B0); border-color: #FFD700; box-shadow: 0 2px 8px rgba(255,215,0,0.3); }
  .bcard.locked { opacity: 0.45; filter: grayscale(0.7); }
  .bicon { font-size: 36px; margin-bottom: 4px; }
  .bname { font-family: 'Fredoka One', cursive; font-size: 14px; color: #3D2C1E; line-height: 1.1; }
  .bdesc { font-size: 11px; color: #7A5C42; margin-top: 4px; line-height: 1.3; font-weight: 600; }

  .srow { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #F0E5D0; font-size: 13px; }
  .srow:last-child { border-bottom: none; }
  .srow span:first-child { color: #7A5C42; font-weight: 600; }
  .srow span:last-child { color: #3D2C1E; font-weight: 800; }

  .toast { position: absolute; top: 20px; left: 50%; transform: translateX(-50%); background: linear-gradient(135deg, #FFD700, #F59E0B); color: #3D2C1E; padding: 12px 20px; border-radius: 14px; font-family: 'Fredoka One', cursive; font-size: 16px; box-shadow: 0 8px 24px rgba(245,158,11,0.4); z-index: 100; display: flex; align-items: center; gap: 10px; animation: tIn 0.3s ease; border: 2px solid white; }
  @keyframes tIn { from { opacity: 0; transform: translate(-50%, -20px); } to { opacity: 1; transform: translate(-50%, 0); } }
  .toast-e { font-size: 28px; }

  .ropt { display: flex; align-items: center; gap: 10px; padding: 12px; border: 1.5px solid #D4B896; border-radius: 12px; margin-bottom: 8px; cursor: pointer; transition: all 0.15s; background: #FDF6E3; }
  .ropt:hover { border-color: #E8633A; background: #FFE8DC; }
  .ropt.danger:hover { border-color: #D9534F; background: #F8D7DA; }
  .ropt-i { font-size: 22px; }
  .ropt-t { flex: 1; }
  .ropt-t strong { display: block; font-size: 14px; color: #3D2C1E; }
  .ropt-t small { font-size: 12px; color: #7A5C42; font-weight: 600; }

  .info { background: #E2F0F7; border: 1.5px solid #B8D8E5; border-radius: 12px; padding: 12px; font-size: 12px; color: #0C5460; font-weight: 600; line-height: 1.5; margin-bottom: 14px; }
  .info.warn { background: #FFF3CD; border-color: #FFD700; color: #856404; }
  .info.danger { background: #F8D7DA; border-color: #D9534F; color: #721C24; }

  /* MATCH RESULTS */
  .match-card { display: flex; gap: 12px; padding: 14px; border: 2px solid #FFD700; background: linear-gradient(135deg, #FFF8DC, #FFE8B0); border-radius: 14px; margin-bottom: 10px; box-shadow: 0 2px 8px rgba(255,215,0,0.3); }
  .match-photo { width: 70px; height: 70px; border-radius: 12px; background: #FDF0E0; display: flex; align-items: center; justify-content: center; font-size: 32px; flex-shrink: 0; background-size: cover; background-position: center; border: 2px solid #FFD700; overflow: hidden; }
  .match-info { flex: 1; }
  .match-name { font-family: 'Fredoka One', cursive; font-size: 18px; color: #3D2C1E; line-height: 1.1; }
  .match-detail { font-size: 12px; color: #7A5C42; font-weight: 600; margin-top: 3px; }
  .match-bar { margin-top: 6px; height: 8px; background: #F0E5D0; border-radius: 4px; overflow: hidden; }
  .match-fill { height: 100%; background: linear-gradient(90deg, #FFD700, #F59E0B); transition: width 0.5s; }
  .match-pct { font-size: 11px; font-weight: 800; color: #7A5C00; margin-top: 3px; }
  .match-actions { display: flex; gap: 6px; margin-top: 8px; }
  .match-btn { padding: 5px 10px; border-radius: 8px; border: none; font-size: 11px; font-weight: 700; cursor: pointer; font-family: 'Nunito', sans-serif; }
  .match-btn.yes { background: #2D6A4F; color: white; }
  .match-btn.no { background: transparent; border: 1.5px solid #9A7B5E; color: #7A5C42; }
  .match-btn.yes:hover { background: #1E4D38; }
`;

const CAT_EMOJIS = ["🐱", "🐈", "🐈‍⬛", "😺", "😸", "🙀", "😻", "😾"];

const HEALTH = [
  { val: "healthy", label: "✓ Healthy" },
  { val: "needs_food", label: "🍽️ Needs food/water" },
  { val: "injured", label: "🩹 Injured" },
  { val: "missing", label: "🔍 Missing/Lost" },
];

const HEALTH_LABELS = {
  injured: "🩹 Reported injured — please contact local rescue if in distress",
  missing: "🔍 Missing — neighbors please keep an eye out!",
  needs_food: "🍽️ Needs food or water — community help appreciated",
};

const STATUS_LABELS = { owned: "Has Owner", stray: "Stray", community: "Community Cat" };
const STATUS_COLORS = { owned: "b-owned", stray: "b-stray", community: "b-community" };

const PLEDGE = [
  "I will use Cat Map to help cats and inform my community — never to harm, harass, capture, or chase animals.",
  "I will respect cat owners' privacy. I won't post addresses, phone numbers, or other identifying details about my neighbors.",
  "I will report suspicious behavior or anyone who appears to be using this app to harm cats.",
  "I understand that misuse of this app may result in immediate removal from the community.",
];

const BADGES = [
  { id: "cartographer", icon: "🗺️", name: "Cat Cartographer", desc: "Added your first cat", check: s => s.catsAdded >= 1 },
  { id: "spotter", icon: "👀", name: "Pioneer Spotter", desc: "Logged your first sighting", check: s => s.sightingsLogged >= 1 },
  { id: "voice", icon: "💬", name: "Community Voice", desc: "Posted your first comment", check: s => s.commentsPosted >= 1 },
  { id: "feeder", icon: "🍽️", name: "Kind Feeder", desc: "Fed a cat in need", check: s => s.feedingsLogged >= 1 },
  { id: "foster", icon: "🏠", name: "Foster Hero", desc: "Welcomed a stray home", check: s => s.straysHomed >= 1 },
  { id: "guardian", icon: "🛡️", name: "Cat Guardian", desc: "Reported a health concern", check: s => s.alertsReported >= 1 },
  { id: "reunifier", icon: "💞", name: "Reunifier", desc: "Helped reunite a lost cat", check: s => s.reunifications >= 1 },
  { id: "watcher", icon: "🔍", name: "Neighborhood Watch", desc: "Logged 5+ sightings", check: s => s.sightingsLogged >= 5 },
  { id: "champion", icon: "🏆", name: "Cat Champion", desc: "Added 5+ cats", check: s => s.catsAdded >= 5 },
  { id: "philanthropist", icon: "💛", name: "Philanthropist", desc: "Fed cats 5+ times", check: s => s.feedingsLogged >= 5 },
  { id: "advocate", icon: "✨", name: "Community Advocate", desc: "Earned 5+ badges", check: (s, count) => count >= 5 },
];

const REPORTS = [
  { id: "harm", icon: "🚨", title: "Concern about cat safety", desc: "Someone may be using this entry to harm the cat", danger: true },
  { id: "privacy", icon: "🔒", title: "Privacy violation", desc: "Personal info shared without permission" },
  { id: "wrong", icon: "❓", title: "Incorrect information", desc: "Details are wrong" },
  { id: "duplicate", icon: "👯", title: "Duplicate entry", desc: "This cat is already on the map" },
  { id: "other", icon: "💬", title: "Something else", desc: "Other concern" },
];

function obfuscateOwner(o) {
  if (!o) return null;
  return o.replace(/\b([A-Z])[a-z]+\b/g, (full, first) => {
    if (["The","And","Mr","Mrs","Ms","Dr","Family","Neighborhood","Community"].includes(full)) return full;
    if (full.toLowerCase().includes("foster")) return full;
    return first + ".";
  });
}

function fuzzPos(cat) {
  if (cat.status === "owned" && !cat.lost) return { lat: cat.lat, lng: cat.lng, fuzzed: false };
  const seed = (cat.id || 1) * 9301 + 49297;
  const r1 = ((seed * 233280) % 97) / 97;
  const r2 = ((seed * 1103515245) % 89) / 89;
  const angle = r1 * Math.PI * 2;
  const dist = 2.5 + r2 * 1.5;
  return { lat: cat.lat + Math.sin(angle) * dist, lng: cat.lng + Math.cos(angle) * dist, fuzzed: true };
}

function formatTime(ts) {
  const diff = Date.now() - ts;
  const mins = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;
  return new Date(ts).toLocaleDateString();
}

// === IMAGE FINGERPRINTING (perceptual hash + color stats) ===
function buildFingerprint(dataUrl) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const SIZE = 8;
      const canvas = document.createElement("canvas");
      canvas.width = SIZE; canvas.height = SIZE;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, SIZE, SIZE);
      const data = ctx.getImageData(0, 0, SIZE, SIZE).data;
      const grays = [], rs = [], gs = [], bs = [];
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i], g = data[i+1], b = data[i+2];
        rs.push(r); gs.push(g); bs.push(b);
        grays.push(0.299*r + 0.587*g + 0.114*b);
      }
      const avg = grays.reduce((a,b)=>a+b,0) / grays.length;
      const hash = grays.map(v => v > avg ? 1 : 0);
      const avgR = rs.reduce((a,b)=>a+b,0) / rs.length;
      const avgG = gs.reduce((a,b)=>a+b,0) / gs.length;
      const avgB = bs.reduce((a,b)=>a+b,0) / bs.length;
      resolve({ hash, avgR, avgG, avgB });
    };
    img.onerror = reject;
    img.src = dataUrl;
  });
}

function compareFingerprints(fp1, fp2) {
  if (!fp1 || !fp2) return 0;
  // Hamming similarity
  let hammingMatch = 0;
  for (let i = 0; i < fp1.hash.length; i++) {
    if (fp1.hash[i] === fp2.hash[i]) hammingMatch++;
  }
  const hashSim = (hammingMatch / fp1.hash.length) * 100;
  // Color distance
  const dr = fp1.avgR - fp2.avgR, dg = fp1.avgG - fp2.avgG, db = fp1.avgB - fp2.avgB;
  const colorDist = Math.sqrt(dr*dr + dg*dg + db*db);
  const colorSim = Math.max(0, 100 - (colorDist / 4.41));
  // Combined: 65% pHash + 35% color
  return Math.round(hashSim * 0.65 + colorSim * 0.35);
}

function compareBreeds(b1, b2) {
  if (!b1 || !b2) return 0;
  const w1 = b1.toLowerCase().split(/\s+/);
  const w2 = b2.toLowerCase().split(/\s+/);
  const matches = w1.filter(w => w.length > 2 && w2.includes(w)).length;
  return matches > 0 ? 100 : 0;
}

function resizeImage(file, maxWidth = 320) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = e => {
      const img = new Image();
      img.onload = () => {
        const ratio = Math.min(1, maxWidth / img.width);
        const w = img.width * ratio, h = img.height * ratio;
        const canvas = document.createElement("canvas");
        canvas.width = w; canvas.height = h;
        canvas.getContext("2d").drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL("image/jpeg", 0.75));
      };
      img.onerror = reject;
      img.src = e.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

const INITIAL_CATS = [
  { id: 1, name: "Biscuit", emoji: "🐱", photo: null, fingerprint: null, breed: "Orange Tabby", status: "owned", owner: "The Garcia Family", spayed: true, temperament: "Friendly", diet: "Dry kibble + treats", age: "4 years", likes: ["belly rubs", "sunny spots", "tuna"], dislikes: ["rain", "dogs"], notes: "Usually naps on the blue porch on Maple. Very approachable!", health: "healthy", lat: 38, lng: 25, addedBy: "Maya", lost: false, contactInfo: null, lastSeen: null,
    sightings: [{id:1,author:"Maya",when:Date.now()-86400000*2,text:"Saw her on the porch at 3pm, super chill"}],
    comments: [{id:1,author:"Tom",when:Date.now()-86400000*5,text:"My kid loves visiting her on walks 🐾"}],
    feedings: [] },
  { id: 2, name: "Shadow", emoji: "🐈‍⬛", photo: null, fingerprint: null, breed: "Black Shorthair", status: "stray", owner: null, spayed: false, temperament: "Shy", diet: "Unknown", age: "~2 years", likes: ["dark hiding spots"], dislikes: ["loud noises"], notes: "Spotted near the park. Looks healthy but skittish.", health: "needs_food", lat: 62, lng: 55, addedBy: "Sofia", lost: false, sightings: [], comments: [], feedings: [] },
  { id: 3, name: "Mochi", emoji: "😺", photo: null, fingerprint: null, breed: "White & Gray Mix", status: "community", owner: "Neighborhood feeds", spayed: true, temperament: "Social Butterfly", diet: "Community bowl at 7th & Oak", age: "3 years", likes: ["people", "playing"], dislikes: ["being ignored"], notes: "Everyone's cat! She patrols between 5 houses.", health: "healthy", lat: 45, lng: 70, addedBy: "Kai", lost: false,
    sightings: [{id:1,author:"Kai",when:Date.now()-3600000*5,text:"Got my morning purr at the bus stop"}],
    comments: [], feedings: [{id:1,author:"Kai",when:Date.now()-86400000,text:"Refilled the community bowl"}] },
  { id: 4, name: "Churro", emoji: "🐈", photo: null, fingerprint: null, breed: "Tabby", status: "owned", owner: "Mrs. Chen", spayed: true, temperament: "Curious", diet: "Premium wet food", age: "6 years", likes: ["chasing bugs"], dislikes: ["being held too long"], notes: "Roams the block 2-5pm. Yellow collar with bell.", health: "healthy", lat: 28, lng: 65, addedBy: "Tom", lost: false, sightings: [], comments: [], feedings: [] },
  { id: 5, name: "Pumpkin", emoji: "🐱", photo: null, fingerprint: null, breed: "Orange Tabby", status: "owned", owner: "The Patel Family", spayed: true, temperament: "Affectionate", diet: "Wet food + dry kibble", age: "3 years", likes: ["window perches", "yarn"], dislikes: ["thunderstorms"], notes: "Indoor cat — escaped through open back door on April 27.", health: "missing", lat: 55, lng: 32, addedBy: "Priya", lost: true, contactInfo: "Reach out via Cat Map message system", lastSeen: Date.now()-86400000*3,
    sightings: [], comments: [{id:1,author:"Priya",when:Date.now()-86400000*3,text:"Please help! Pumpkin slipped out the back door. Has a small white spot on chest. Reward offered."}], feedings: [] },
  { id: 6, name: "Goblin", emoji: "😾", photo: null, fingerprint: null, breed: "Gray DSH", status: "stray", owner: null, spayed: false, temperament: "Feral / Avoid", diet: "Self-sufficient hunter", age: "Unknown", likes: ["solitude"], dislikes: ["everyone"], notes: "Don't approach! Has a notched ear (TNR'd).", health: "injured", lat: 20, lng: 42, addedBy: "Ravi", lost: false,
    sightings: [{id:1,author:"Ravi",when:Date.now()-86400000,text:"Saw him limping on left front paw"}],
    comments: [], feedings: [] },
];

function MapBg() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 900 600" preserveAspectRatio="xMidYMid slice" style={{position:"absolute",inset:0}}>
      <rect width="900" height="600" fill="#D4C9A0"/>
      <rect x="60" y="60" width="160" height="120" rx="8" fill="#A8C97A" opacity="0.7"/>
      <text x="140" y="128" textAnchor="middle" fontSize="11" fill="#5A8A3A" fontWeight="700" fontFamily="Nunito, sans-serif">🌳 Elm Park</text>
      <rect x="620" y="400" width="120" height="90" rx="8" fill="#A8C97A" opacity="0.7"/>
      <text x="680" y="452" textAnchor="middle" fontSize="11" fill="#5A8A3A" fontWeight="700" fontFamily="Nunito, sans-serif">🌿 Dog Park</text>
      <rect x="0" y="188" width="900" height="30" fill="#C4B48A"/><rect x="0" y="191" width="900" height="24" fill="#B8A87E"/>
      <line x1="0" y1="203" x2="900" y2="203" stroke="#FFFDF5" strokeWidth="1.5" strokeDasharray="20 14" opacity="0.5"/>
      <rect x="0" y="360" width="900" height="28" fill="#C4B48A"/><rect x="0" y="363" width="900" height="22" fill="#B8A87E"/>
      <line x1="0" y1="374" x2="900" y2="374" stroke="#FFFDF5" strokeWidth="1.5" strokeDasharray="20 14" opacity="0.5"/>
      <rect x="250" y="0" width="28" height="600" fill="#C4B48A"/><rect x="253" y="0" width="22" height="600" fill="#B8A87E"/>
      <line x1="264" y1="0" x2="264" y2="600" stroke="#FFFDF5" strokeWidth="1.5" strokeDasharray="20 14" opacity="0.5"/>
      <rect x="560" y="0" width="28" height="600" fill="#C4B48A"/><rect x="563" y="0" width="22" height="600" fill="#B8A87E"/>
      <line x1="574" y1="0" x2="574" y2="600" stroke="#FFFDF5" strokeWidth="1.5" strokeDasharray="20 14" opacity="0.5"/>
      <text x="450" y="184" textAnchor="middle" fontSize="10" fill="#8A7A5E" fontWeight="700" fontFamily="Nunito, sans-serif">OAK STREET</text>
      <text x="450" y="356" textAnchor="middle" fontSize="10" fill="#8A7A5E" fontWeight="700" fontFamily="Nunito, sans-serif">MAPLE AVENUE</text>
      <text x="248" y="100" textAnchor="middle" fontSize="10" fill="#8A7A5E" fontWeight="700" fontFamily="Nunito, sans-serif" transform="rotate(-90 248 100)">7TH ST</text>
      <text x="558" y="100" textAnchor="middle" fontSize="10" fill="#8A7A5E" fontWeight="700" fontFamily="Nunito, sans-serif" transform="rotate(-90 558 100)">ELM AVE</text>
      {[[310,50,80,120],[420,50,110,120],[660,50,110,120],[790,50,90,120],[310,240,80,100],[420,240,110,100],[660,240,80,100],[790,240,90,100],[60,240,150,100],[60,400,150,80],[310,400,80,130],[420,400,110,130],[660,400,80,90],[790,400,90,130]].map(([x,y,w,h],i)=>(
        <rect key={i} x={x} y={y} width={w} height={h} rx="6" fill="#E8DFC8" stroke="#C4B48A" strokeWidth="1.5" opacity="0.8"/>
      ))}
    </svg>
  );
}

function StatsView({ cats }) {
  const stats = useMemo(() => {
    const total = cats.length;
    const owned = cats.filter(c => c.status === "owned" && !c.lost).length;
    const stray = cats.filter(c => c.status === "stray").length;
    const community = cats.filter(c => c.status === "community").length;
    const lost = cats.filter(c => c.lost).length;
    const spayed = cats.filter(c => c.spayed).length;
    const alerts = cats.filter(c => c.health && c.health !== "healthy" && !c.lost).length;
    const totalSightings = cats.reduce((s, c) => s + (c.sightings?.length || 0), 0);
    const totalFeedings = cats.reduce((s, c) => s + (c.feedings?.length || 0), 0);

    const breedCounts = {};
    cats.forEach(c => {
      const b = (c.breed || "Unknown").trim() || "Unknown";
      breedCounts[b] = (breedCounts[b] || 0) + 1;
    });
    const breeds = Object.entries(breedCounts).sort((a,b) => b[1]-a[1]).slice(0, 6);
    const maxBreed = Math.max(...breeds.map(b => b[1]), 1);

    const activity = [];
    cats.forEach(c => {
      (c.sightings || []).forEach(s => activity.push({type:"sighting",cat:c,item:s,when:s.when}));
      (c.comments || []).forEach(cm => activity.push({type:"comment",cat:c,item:cm,when:cm.when}));
      (c.feedings || []).forEach(f => activity.push({type:"feeding",cat:c,item:f,when:f.when}));
    });
    activity.sort((a,b) => b.when - a.when);

    return { total, owned, stray, community, lost, spayed, alerts, totalSightings, totalFeedings, breeds, maxBreed, activity: activity.slice(0,8) };
  }, [cats]);

  return (
    <div className="stats">
      <div className="stats-h">📊 Neighborhood Stats</div>
      <div className="stats-s">A snapshot of the feline residents in your area</div>

      <div className="sgrid">
        <div className="scard acc">
          <div className="slabel">Total Cats Mapped</div>
          <div className="snum">{stats.total}</div>
          <div className="sdetail">in your neighborhood</div>
        </div>
        <div className="scard"><div className="slabel">Has Owner</div><div className="snum">{stats.owned}</div><div className="sdetail">{stats.total ? Math.round(stats.owned/stats.total*100) : 0}% of population</div></div>
        <div className="scard"><div className="slabel">Strays</div><div className="snum">{stats.stray}</div><div className="sdetail">unowned cats</div></div>
        <div className="scard"><div className="slabel">Community Cats</div><div className="snum">{stats.community}</div><div className="sdetail">collectively cared for</div></div>
        {stats.lost > 0 ? (
          <div className="scard lost"><div className="slabel">🔍 Lost Cats</div><div className="snum">{stats.lost}</div><div className="sdetail">need our help finding</div></div>
        ) : (
          <div className="scard"><div className="slabel">🔍 Lost Cats</div><div className="snum">0</div><div className="sdetail">all accounted for ✓</div></div>
        )}
        <div className="scard"><div className="slabel">✂️ Spayed/Neutered</div><div className="snum">{stats.spayed}</div><div className="sdetail">{stats.total ? Math.round(stats.spayed/stats.total*100) : 0}% of cats</div></div>
        {stats.alerts > 0 ? (
          <div className="scard alert"><div className="slabel">🚨 Health Alerts</div><div className="snum">{stats.alerts}</div><div className="sdetail">cats needing attention</div></div>
        ) : (
          <div className="scard"><div className="slabel">🚨 Health Alerts</div><div className="snum">0</div><div className="sdetail">all healthy ✓</div></div>
        )}
        <div className="scard"><div className="slabel">🍽️ Feedings</div><div className="snum">{stats.totalFeedings}</div><div className="sdetail">community care actions</div></div>
      </div>

      <div className="ssec">
        <div className="ssec-t">🐈 Top Breeds & Descriptions</div>
        {stats.breeds.length === 0 ? <div style={{color:"#9A7B5E",fontSize:"13px"}}>No data yet</div> :
          stats.breeds.map(([b, n]) => (
            <div key={b} className="barr">
              <div className="bar-l">{b}</div>
              <div className="bar-t"><div className="bar-f" style={{width: `${(n/stats.maxBreed)*100}%`}}></div></div>
              <div className="bar-c">{n}</div>
            </div>
          ))
        }
      </div>

      <div className="ssec">
        <div className="ssec-t">📰 Recent Activity</div>
        {stats.activity.length === 0 ? <div style={{color:"#9A7B5E",fontSize:"13px"}}>No activity yet</div> :
          stats.activity.map((a, i) => (
            <div key={i} className="activity">
              <div className="act-i">{a.type === "sighting" ? "👀" : a.type === "feeding" ? "🍽️" : "💬"}</div>
              <div style={{flex:1}}>
                <div className="act-t"><strong>{a.item.author}</strong> {a.type === "sighting" ? "spotted" : a.type === "feeding" ? "fed" : "commented on"} <strong>{a.cat.name}</strong>: {a.item.text}</div>
                <div className="act-time">{formatTime(a.when)}</div>
              </div>
            </div>
          ))
        }
      </div>
    </div>
  );
}

function PledgeModal({ onAccept }) {
  const [name, setName] = useState("");
  const [checked, setChecked] = useState(Array(PLEDGE.length).fill(false));
  const allChecked = checked.every(Boolean);
  const ready = name.trim().length >= 2 && allChecked;

  return (
    <div className="overlay" style={{backdropFilter:"blur(8px)"}}>
      <div className="pledge">
        <div className="pledge-hero">
          <div className="pledge-e">🐾</div>
          <div className="pledge-t">Welcome to Cat Map</div>
          <div className="pledge-tag">Before you start, please join our Cat Safety Pledge</div>
        </div>
        <div className="pledge-body">
          <div className="pledge-intro">Cat Map exists to <strong>help</strong> neighborhood cats — their owners, their feeders, and the people who love spotting them. To keep cats safe, every member agrees to a few simple commitments:</div>
          <div className="pcheck">
            {PLEDGE.map((item, i) => (
              <div key={i} className={`pitem ${checked[i]?"checked":""}`} onClick={() => setChecked(c => c.map((v,idx) => idx===i ? !v : v))}>
                <div className="pchk">{checked[i] ? "✓" : ""}</div>
                <div className="pitem-t">{item}</div>
              </div>
            ))}
          </div>
          <div className="fg" style={{marginBottom:14}}>
            <label className="flabel">Your display name</label>
            <input className="finput" placeholder="e.g. Maya" value={name} onChange={e=>setName(e.target.value)} maxLength={20}/>
            <small style={{color:"#9A7B5E",fontSize:"11px",fontWeight:600}}>Other neighbors will see this on your sightings and comments.</small>
          </div>
          <button className="submit" disabled={!ready} onClick={() => onAccept(name.trim())}>
            {ready ? "I Agree — Let's Go! 🐾" : allChecked ? "Enter your name above" : "Please check all boxes"}
          </button>
        </div>
      </div>
    </div>
  );
}

function UserModal({ user, earnedBadges, onClose }) {
  return (
    <div className="overlay" onClick={e => { if(e.target===e.currentTarget) onClose(); }}>
      <div className="modal narrow">
        <div className="um-hero">
          <div className="um-av">{user.name[0].toUpperCase()}</div>
          <div style={{flex:1}}>
            <div className="um-name">{user.name}</div>
            <div className="um-stats">{earnedBadges.length} of {BADGES.length} badges · Joined {formatTime(user.joinedAt)}</div>
          </div>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">
          <div className="psec-title" style={{marginBottom:10}}>🏆 Your Badges</div>
          <div className="bgrid" style={{marginBottom:20}}>
            {BADGES.map(b => {
              const earned = earnedBadges.includes(b.id);
              return (
                <div key={b.id} className={`bcard ${earned?"earned":"locked"}`}>
                  <div className="bicon">{b.icon}</div>
                  <div className="bname">{b.name}</div>
                  <div className="bdesc">{b.desc}</div>
                </div>
              );
            })}
          </div>
          <div className="psec-title" style={{marginBottom:6}}>📊 Your Stats</div>
          <div className="srow"><span>🗺️ Cats added</span><span>{user.stats.catsAdded}</span></div>
          <div className="srow"><span>👀 Sightings logged</span><span>{user.stats.sightingsLogged}</span></div>
          <div className="srow"><span>💬 Comments posted</span><span>{user.stats.commentsPosted}</span></div>
          <div className="srow"><span>🍽️ Feedings logged</span><span>{user.stats.feedingsLogged}</span></div>
          <div className="srow"><span>🏠 Strays homed</span><span>{user.stats.straysHomed}</span></div>
          <div className="srow"><span>🛡️ Health alerts reported</span><span>{user.stats.alertsReported}</span></div>
          <div className="srow"><span>💞 Reunifications</span><span>{user.stats.reunifications}</span></div>
        </div>
      </div>
    </div>
  );
}

function ReportModal({ cat, onClose, onSubmit }) {
  return (
    <div className="overlay" onClick={e => { if(e.target===e.currentTarget) onClose(); }}>
      <div className="modal narrow">
        <div className="modal-head">
          <div className="modal-title">🚩 Report a concern</div>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">
          <div className="info danger">
            Reporting <strong>{cat.name}</strong>'s entry. Reports are reviewed by community moderators. <strong>If a cat is in immediate danger, contact your local animal control or 911 first.</strong>
          </div>
          {REPORTS.map(r => (
            <div key={r.id} className={`ropt ${r.danger?"danger":""}`} onClick={() => onSubmit(r.id, cat)}>
              <div className="ropt-i">{r.icon}</div>
              <div className="ropt-t">
                <strong>{r.title}</strong>
                <small>{r.desc}</small>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MatchModal({ matches, newCatPhoto, onClose, onConfirmMatch }) {
  return (
    <div className="overlay">
      <div className="modal narrow">
        <div className="modal-head" style={{background:"linear-gradient(135deg, #FFD700, #F59E0B)"}}>
          <div className="modal-title" style={{color:"#3D2C1E"}}>✨ Possible Match Found!</div>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">
          <div className="info warn">
            <strong>Wait!</strong> The cat you're adding looks similar to {matches.length === 1 ? "a lost cat" : `${matches.length} lost cats`} reported in your neighborhood. Could this be one of them?
          </div>

          {newCatPhoto && (
            <div style={{textAlign:"center",marginBottom:14}}>
              <div style={{fontSize:"11px",fontWeight:700,color:"#9A7B5E",textTransform:"uppercase",marginBottom:6}}>Cat you're adding</div>
              <div style={{display:"inline-block",width:"100px",height:"100px",borderRadius:"14px",backgroundImage:`url(${newCatPhoto})`,backgroundSize:"cover",backgroundPosition:"center",border:"3px solid #FFD700"}}></div>
            </div>
          )}

          <div className="psec-title" style={{marginBottom:8}}>Possible matches</div>
          {matches.map(m => (
            <div key={m.cat.id} className="match-card">
              <div className="match-photo" style={m.cat.photo ? {backgroundImage:`url(${m.cat.photo})`} : {}}>
                {!m.cat.photo && m.cat.emoji}
              </div>
              <div className="match-info">
                <div className="match-name">{m.cat.name}</div>
                <div className="match-detail">{m.cat.breed} · Last seen {formatTime(m.cat.lastSeen || Date.now())}</div>
                <div className="match-bar"><div className="match-fill" style={{width:`${m.score}%`}}/></div>
                <div className="match-pct">{m.score}% similarity</div>
                <div className="match-actions">
                  <button className="match-btn yes" onClick={() => onConfirmMatch(m.cat)}>💞 Yes, this is them!</button>
                  <button className="match-btn no" onClick={() => onConfirmMatch(null, m.cat.id)}>Not this cat</button>
                </div>
              </div>
            </div>
          ))}

          <button className="submit" onClick={onClose} style={{marginTop:6,background:"#9A7B5E"}}>None of these — continue adding</button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [cats, setCats] = useState(INITIAL_CATS);
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [placingPin, setPlacingPin] = useState(false);
  const [pendingPos, setPendingPos] = useState(null);
  const [view, setView] = useState("map");
  const [profileTab, setProfileTab] = useState("details");
  const [user, setUser] = useState(null);
  const [showUserProfile, setShowUserProfile] = useState(false);
  const [reportingCat, setReportingCat] = useState(null);
  const [toast, setToast] = useState(null);
  const [feedingNote, setFeedingNote] = useState("");
  const [showFeedingPrompt, setShowFeedingPrompt] = useState(false);
  const [showFosterPrompt, setShowFosterPrompt] = useState(false);
  const [matches, setMatches] = useState(null);
  const [pendingCatData, setPendingCatData] = useState(null);
  const [isLostMode, setIsLostMode] = useState(false);
  const mapRef = useRef(null);
  const fileRef = useRef(null);

  const emptyForm = { name:"", emoji:"🐱", photo:null, fingerprint:null, breed:"", status:"owned", owner:"", spayed:"yes", temperament:"", diet:"", age:"", likes:"", dislikes:"", notes:"", health:"healthy", contactInfo:"", lastSeen:"" };
  const [form, setForm] = useState(emptyForm);
  const [newSighting, setNewSighting] = useState({ text: "" });
  const [newComment, setNewComment] = useState({ text: "" });

  useEffect(() => {
    (async () => {
      try {
        const u = await window.storage.get("catmap-user-v2");
        if (u && u.value) setUser(JSON.parse(u.value));
      } catch {}
      try {
        const r = await window.storage.get("catmap-cats-v4");
        if (r && r.value) setCats(JSON.parse(r.value));
      } catch {}
    })();
  }, []);

  const earnedBadges = useMemo(() => {
    if (!user) return [];
    const earned = [];
    BADGES.forEach(b => { if (b.check(user.stats, earned.length)) earned.push(b.id); });
    return earned;
  }, [user]);

  const saveUser = async (u) => {
    setUser(u);
    try { await window.storage.set("catmap-user-v2", JSON.stringify(u)); } catch {}
  };

  const saveCats = async (updated) => {
    setCats(updated);
    try { await window.storage.set("catmap-cats-v4", JSON.stringify(updated)); } catch (e) { console.warn(e); }
  };

  const showToast = (icon, message) => {
    setToast({ icon, message });
    setTimeout(() => setToast(null), 3500);
  };

  const updateStats = (updates) => {
    if (!user) return [];
    const newStats = { ...user.stats };
    Object.keys(updates).forEach(k => { newStats[k] = (newStats[k] || 0) + updates[k]; });
    const newEarned = [];
    BADGES.forEach(b => { if (b.check(newStats, newEarned.length)) newEarned.push(b.id); });
    const newlyUnlocked = newEarned.filter(id => !earnedBadges.includes(id));
    saveUser({ ...user, stats: newStats });
    return newlyUnlocked;
  };

  const triggerBadgeUnlocks = (newlyUnlocked) => {
    newlyUnlocked.forEach((id, i) => {
      const b = BADGES.find(x => x.id === id);
      setTimeout(() => showToast(b.icon, `Badge unlocked: ${b.name}!`), i * 1800);
    });
  };

  const handlePledgeAccept = (name) => {
    saveUser({ name, joinedAt: Date.now(),
      stats: { catsAdded:0, sightingsLogged:0, commentsPosted:0, feedingsLogged:0, straysHomed:0, alertsReported:0, reunifications:0 } });
    showToast("👋", `Welcome, ${name}!`);
  };

  const filteredCats = cats.filter(c => {
    const q = search.toLowerCase();
    const matchSearch = !q || c.name.toLowerCase().includes(q) || c.breed.toLowerCase().includes(q);
    let matchFilter = false;
    if (filter === "all") matchFilter = true;
    else if (filter === "lost") matchFilter = c.lost === true;
    else if (filter === "alerts") matchFilter = c.health && c.health !== "healthy" && !c.lost;
    else matchFilter = c.status === filter && !c.lost;
    return matchSearch && matchFilter;
  });

  const handleMapClick = (e) => {
    if (!placingPin) return;
    const rect = mapRef.current.getBoundingClientRect();
    const lat = ((e.clientY - rect.top) / rect.height) * 100;
    const lng = ((e.clientX - rect.left) / rect.width) * 100;
    setPendingPos({ lat, lng });
    setPlacingPin(false);
    setShowForm(true);
  };

  const startAddCat = () => {
    setForm(emptyForm); setEditingId(null); setIsLostMode(false); setPlacingPin(true); setSelected(null);
  };

  const startReportLost = () => {
    setForm({ ...emptyForm, status: "owned", health: "missing" });
    setEditingId(null); setIsLostMode(true); setPlacingPin(true); setSelected(null);
  };

  const startEditCat = (cat) => {
    setForm({
      name: cat.name, emoji: cat.emoji, photo: cat.photo || null, fingerprint: cat.fingerprint, breed: cat.breed, status: cat.status,
      owner: cat.owner || "", spayed: cat.spayed ? "yes" : "no", temperament: cat.temperament || "",
      diet: cat.diet || "", age: cat.age || "", likes: (cat.likes || []).join(", "),
      dislikes: (cat.dislikes || []).join(", "), notes: cat.notes || "", health: cat.health || "healthy",
      contactInfo: cat.contactInfo || "", lastSeen: cat.lastSeen ? new Date(cat.lastSeen).toISOString().split("T")[0] : ""
    });
    setEditingId(cat.id); setIsLostMode(cat.lost || false); setShowForm(true);
  };

  const handlePhoto = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await resizeImage(file);
      const fp = await buildFingerprint(dataUrl);
      setForm(f => ({ ...f, photo: dataUrl, fingerprint: fp }));
    } catch (err) { console.error(err); }
  };

  // Match against lost cats when adding new cat
  const findMatches = (newFingerprint, newBreed) => {
    if (!newFingerprint) return [];
    const lostCats = cats.filter(c => c.lost && c.fingerprint && (!editingId || c.id !== editingId));
    const scored = lostCats.map(cat => {
      const photoSim = compareFingerprints(newFingerprint, cat.fingerprint);
      const breedBonus = compareBreeds(newBreed, cat.breed);
      const score = Math.min(99, Math.round(photoSim * 0.85 + breedBonus * 0.15));
      return { cat, score };
    });
    return scored.filter(m => m.score >= 55).sort((a,b) => b.score - a.score);
  };

  const handleFormSubmit = () => {
    if (!form.name.trim()) return;
    const baseFields = {
      name: form.name, emoji: form.emoji, photo: form.photo, fingerprint: form.fingerprint, breed: form.breed,
      status: form.status, owner: form.owner, spayed: form.spayed === "yes",
      temperament: form.temperament, diet: form.diet, age: form.age,
      likes: form.likes.split(",").map(s => s.trim()).filter(Boolean),
      dislikes: form.dislikes.split(",").map(s => s.trim()).filter(Boolean),
      notes: form.notes,
      health: isLostMode ? "missing" : form.health,
      lost: isLostMode,
      contactInfo: isLostMode ? form.contactInfo : null,
      lastSeen: isLostMode && form.lastSeen ? new Date(form.lastSeen).getTime() : null,
    };

    // If adding new cat (not editing) AND not in lost mode AND has photo => check for matches
    if (!editingId && !isLostMode && form.fingerprint) {
      const found = findMatches(form.fingerprint, form.breed);
      if (found.length > 0) {
        setPendingCatData(baseFields);
        setMatches(found);
        return;
      }
    }
    finalizeSubmit(baseFields);
  };

  const finalizeSubmit = (baseFields) => {
    let updated, unlocks = [];
    if (editingId) {
      updated = cats.map(c => c.id === editingId ? { ...c, ...baseFields } : c);
      setSelected(updated.find(c => c.id === editingId));
      const original = cats.find(c => c.id === editingId);
      if (original && baseFields.health !== "healthy" && original.health !== baseFields.health) {
        unlocks = updateStats({ alertsReported: 1 });
      }
    } else {
      const pos = pendingPos || { lat: 40 + Math.random() * 30, lng: 30 + Math.random() * 40 };
      const newCat = { id: Date.now(), ...baseFields, ...pos, addedBy: user?.name || "Anon", sightings: [], comments: [], feedings: [] };
      if (isLostMode && form.notes) {
        newCat.comments = [{ id: Date.now()+1, author: user.name, text: `🔍 Reported missing: ${form.notes}`, when: Date.now() }];
      }
      updated = [...cats, newCat];
      setSelected(newCat);
      const updates = { catsAdded: 1 };
      if (baseFields.health !== "healthy") updates.alertsReported = 1;
      unlocks = updateStats(updates);
    }
    saveCats(updated);
    setShowForm(false); setEditingId(null); setPendingPos(null); setForm(emptyForm); setIsLostMode(false);
    setMatches(null); setPendingCatData(null);
    if (isLostMode && !editingId) {
      showToast("🔍", "Lost cat report posted! Neighbors will be alerted.");
    }
    triggerBadgeUnlocks(unlocks);
  };

  // User confirmed a match: mark lost cat as found instead of creating new entry
  const handleConfirmMatch = (matchedCat, dismissedId) => {
    if (matchedCat) {
      // Mark matched cat as found (no longer lost)
      const updated = cats.map(c => c.id === matchedCat.id ? {
        ...c, lost: false, health: "healthy",
        comments: [{ id: Date.now(), author: user.name, text: `💞 Reunited! ${user.name} confirmed they found ${c.name}.`, when: Date.now() }, ...(c.comments || [])]
      } : c);
      saveCats(updated);
      setSelected(updated.find(c => c.id === matchedCat.id));
      setMatches(null); setPendingCatData(null);
      setShowForm(false); setEditingId(null); setPendingPos(null); setForm(emptyForm);
      showToast("💞", `${matchedCat.name} reunited with their family!`);
      triggerBadgeUnlocks(updateStats({ reunifications: 1 }));
    } else if (dismissedId) {
      const remaining = matches.filter(m => m.cat.id !== dismissedId);
      if (remaining.length === 0) {
        setMatches(null);
        if (pendingCatData) finalizeSubmit(pendingCatData);
      } else {
        setMatches(remaining);
      }
    }
  };

  const dismissMatches = () => {
    if (pendingCatData) finalizeSubmit(pendingCatData);
    setMatches(null); setPendingCatData(null);
  };

  const handleDeleteCat = (cat) => {
    if (!confirm(`Remove ${cat.name} from the map?`)) return;
    saveCats(cats.filter(c => c.id !== cat.id));
    setSelected(null);
  };

  const addSighting = () => {
    if (!selected || !user || !newSighting.text.trim()) return;
    const sighting = { id: Date.now(), author: user.name, text: newSighting.text, when: Date.now() };
    const updated = cats.map(c => c.id === selected.id ? { ...c, sightings: [sighting, ...(c.sightings || [])] } : c);
    saveCats(updated);
    setSelected(updated.find(c => c.id === selected.id));
    setNewSighting({ text: "" });
    triggerBadgeUnlocks(updateStats({ sightingsLogged: 1 }));
  };

  const addComment = () => {
    if (!selected || !user || !newComment.text.trim()) return;
    const comment = { id: Date.now(), author: user.name, text: newComment.text, when: Date.now() };
    const updated = cats.map(c => c.id === selected.id ? { ...c, comments: [comment, ...(c.comments || [])] } : c);
    saveCats(updated);
    setSelected(updated.find(c => c.id === selected.id));
    setNewComment({ text: "" });
    triggerBadgeUnlocks(updateStats({ commentsPosted: 1 }));
  };

  const logFeeding = () => {
    if (!selected || !user) return;
    const feeding = { id: Date.now(), author: user.name, text: feedingNote.trim() || `Fed ${selected.name}`, when: Date.now() };
    const updated = cats.map(c => c.id === selected.id ? { ...c, feedings: [feeding, ...(c.feedings || [])] } : c);
    saveCats(updated);
    setSelected(updated.find(c => c.id === selected.id));
    setFeedingNote(""); setShowFeedingPrompt(false);
    showToast("🍽️", `Thank you for feeding ${selected.name}!`);
    triggerBadgeUnlocks(updateStats({ feedingsLogged: 1 }));
  };

  const fosterCat = () => {
    if (!selected || !user) return;
    const updated = cats.map(c => c.id === selected.id ? {
      ...c, status: "owned", owner: `${user.name} (foster)`, health: "healthy",
      comments: [{ id: Date.now(), author: user.name, text: `🏠 Took ${c.name} home! Will provide updates here.`, when: Date.now() }, ...(c.comments || [])]
    } : c);
    saveCats(updated);
    setSelected(updated.find(c => c.id === selected.id));
    setShowFosterPrompt(false);
    showToast("🏠", `${selected.name} has a home now! Thank you!`);
    triggerBadgeUnlocks(updateStats({ straysHomed: 1 }));
  };

  const handleReport = () => {
    setReportingCat(null);
    showToast("🚩", "Report submitted to community moderators");
  };

  const selectedCat = selected ? cats.find(c => c.id === selected.id) || selected : null;
  const alertCount = cats.filter(c => c.health && c.health !== "healthy" && !c.lost).length;
  const lostCount = cats.filter(c => c.lost).length;

  if (!user) {
    return (<><style>{FONTS}{STYLES}</style><div className="app" style={{background:"#FDF6E3"}}><PledgeModal onAccept={handlePledgeAccept}/></div></>);
  }

  return (
    <>
      <style>{FONTS}{STYLES}</style>
      <div className="app">
        <aside className="sidebar">
          <div className="sb-head">
            <div className="sb-top">
              <div>
                <div className="logo">🐾 Cat Map</div>
                <div className="tagline">Your neighborhood's feline census</div>
              </div>
              <button className="upill" onClick={() => setShowUserProfile(true)}>
                <div className="upill-av">{user.name[0].toUpperCase()}</div>
                <span className="upill-name">{user.name}</span>
                <span className="upill-bg">🏆 {earnedBadges.length}</span>
              </button>
            </div>
          </div>

          <div className="vtabs">
            <button className={`vtab ${view==="map"?"active":""}`} onClick={() => setView("map")}>🗺️ Map</button>
            <button className={`vtab ${view==="stats"?"active":""}`} onClick={() => setView("stats")}>📊 Stats</button>
          </div>

          <div className="search">
            <input placeholder="🔍  Search cats by name or breed..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>

          <div className="filters">
            {[["all","All"],["owned","Owned"],["stray","Strays"],["community","Community"],["alerts",`🚨 ${alertCount}`]].map(([f,label]) => (
              <button key={f} className={`chip ${filter===f?"active":""}`} onClick={()=>setFilter(f)}>{label}</button>
            ))}
            <button className={`chip lost-chip ${filter==="lost"?"active":""}`} onClick={()=>setFilter("lost")}>🔍 Lost {lostCount>0?`(${lostCount})`:""}</button>
          </div>

          <div className="clist">
            {filteredCats.length === 0 ? (
              <div className="empty">
                <div className="empty-i">🙀</div>
                <div className="empty-t">No cats found!</div>
              </div>
            ) : filteredCats.map(cat => (
              <div key={cat.id} className={`citem ${selectedCat?.id===cat.id?"sel":""}`} onClick={() => { setSelected(cat); setView("map"); setProfileTab("details"); }}>
                <div className="cav" style={{background: cat.photo ? `url(${cat.photo})` : "#FDF0E0", backgroundSize: "cover"}}>{!cat.photo && cat.emoji}</div>
                <div className="cinfo">
                  <div className="cname">
                    {cat.name}
                    {cat.health && cat.health !== "healthy" && !cat.lost && <span className={`hdot h-${cat.health}`} title={HEALTH_LABELS[cat.health]}></span>}
                  </div>
                  <div className="csub">{cat.breed} · {cat.age || "?"}</div>
                </div>
                {cat.lost ? <span className="cbadge b-lost">🔍 LOST</span> : <span className={`cbadge ${STATUS_COLORS[cat.status]}`}>{STATUS_LABELS[cat.status]}</span>}
              </div>
            ))}
          </div>

          <button className="actbtn" onClick={startAddCat}>+ Add a Cat</button>
          <button className="actbtn lost" onClick={startReportLost} style={{marginTop:6,marginBottom:10}}>🔍 Report a Lost Cat</button>
          <div className="footer">
            See animal abuse? Contact <a href="https://www.aspca.org/get-involved/report-animal-cruelty" onClick={e=>e.preventDefault()}>local animal services</a> or 911 for emergencies.
          </div>
        </aside>

        {view === "stats" ? (
          <main className="map-area"><StatsView cats={cats} /></main>
        ) : (
          <main className="map-area" ref={mapRef} onClick={handleMapClick} style={{cursor: placingPin ? "crosshair" : "default"}}>
            <MapBg />

            {filteredCats.map(cat => {
              const pos = fuzzPos(cat);
              if (!pos.fuzzed) return null;
              return <div key={`pc-${cat.id}`} className={`pcircle ${cat.lost?"lost":""}`} style={{ top: `${pos.lat}%`, left: `${pos.lng}%`, width: "70px", height: "70px" }} />;
            })}

            {filteredCats.map(cat => {
              const pos = fuzzPos(cat);
              return (
                <div key={cat.id} className={`marker ${selectedCat?.id===cat.id?"sel":""} ${cat.lost?"lost":""}`} style={{ top: `${pos.lat}%`, left: `${pos.lng}%` }} onClick={e => { e.stopPropagation(); setSelected(cat); setProfileTab("details"); }}>
                  <div className={`mbubble ${cat.photo?"has-photo":""}`} style={cat.photo ? {backgroundImage:`url(${cat.photo})`} : {}}>
                    {!cat.photo && cat.emoji}
                  </div>
                  {cat.lost ? (
                    <div className="malert a-lost">🔍</div>
                  ) : cat.health && cat.health !== "healthy" && (
                    <div className={`malert a-${cat.health}`}>{cat.health === "injured" ? "🩹" : cat.health === "missing" ? "🔍" : "🍽️"}</div>
                  )}
                  <div className="mlabel">{cat.name}</div>
                </div>
              );
            })}

            {placingPin && <div className="hint">📍 Click anywhere on the map to drop the pin</div>}

            {selectedCat && !placingPin && (
              <div className="panel">
                <div className={`phead ${selectedCat.lost?"lost":""}`}>
                  <div className="pphoto" style={selectedCat.photo ? {backgroundImage:`url(${selectedCat.photo})`} : {}}>
                    {!selectedCat.photo && selectedCat.emoji}
                  </div>
                  <div style={{flex:1,minWidth:0}}>
                    <div className="pname">{selectedCat.name}</div>
                    <div className="pbreed">{selectedCat.breed}</div>
                    <div className="pbadges">
                      {selectedCat.lost && <span className="pbg urgent">🔍 LOST</span>}
                      <span className="pbg">{STATUS_LABELS[selectedCat.status]}</span>
                      {selectedCat.spayed && <span className="pbg">✂️ Fixed</span>}
                      {selectedCat.age && <span className="pbg">{selectedCat.age}</span>}
                    </div>
                    <div className="pact">
                      <button className="pactbtn" onClick={() => startEditCat(selectedCat)}>✏️ Edit</button>
                      <button className="pactbtn" onClick={() => setReportingCat(selectedCat)}>🚩 Report</button>
                      <button className="pactbtn danger" onClick={() => handleDeleteCat(selectedCat)}>🗑️</button>
                    </div>
                  </div>
                  <button className="pclose" onClick={() => setSelected(null)}>✕</button>
                </div>

                {selectedCat.lost && (
                  <div className="hbanner hb-lost">
                    🔍 <strong>{selectedCat.name} is missing!</strong> Last seen {selectedCat.lastSeen ? formatTime(selectedCat.lastSeen) : "recently"}. If you spot them, please log a sighting!
                  </div>
                )}

                {!selectedCat.lost && selectedCat.health && selectedCat.health !== "healthy" && (
                  <div className={`hbanner hb-${selectedCat.health}`}>{HEALTH_LABELS[selectedCat.health]}</div>
                )}

                {(selectedCat.status !== "owned" || selectedCat.lost) && (
                  <div className="pnotice">🛡️ Privacy: location shown as a general area, not exact spot</div>
                )}

                {(selectedCat.status === "stray" || selectedCat.status === "community") && !selectedCat.lost && (
                  <div className="hactions">
                    <button className="hbtn" onClick={() => setShowFeedingPrompt(true)}>🍽️ I fed them</button>
                    {selectedCat.status === "stray" && (
                      <button className="hbtn foster" onClick={() => setShowFosterPrompt(true)}>🏠 Take home</button>
                    )}
                  </div>
                )}

                <div className="ptabs">
                  <button className={`ptab ${profileTab==="details"?"active":""}`} onClick={() => setProfileTab("details")}>Details</button>
                  <button className={`ptab ${profileTab==="sightings"?"active":""}`} onClick={() => setProfileTab("sightings")}>👀 {(selectedCat.sightings||[]).length}</button>
                  <button className={`ptab ${profileTab==="feedings"?"active":""}`} onClick={() => setProfileTab("feedings")}>🍽️ {(selectedCat.feedings||[]).length}</button>
                  <button className={`ptab ${profileTab==="comments"?"active":""}`} onClick={() => setProfileTab("comments")}>💬 {(selectedCat.comments||[]).length}</button>
                </div>

                <div className="pbody">
                  {profileTab === "details" && (
                    <>
                      <div className="psec">
                        <div className="psec-title">Details</div>
                        {selectedCat.owner && <div className="prow"><span className="plabel">Owner</span><span className="pval">{obfuscateOwner(selectedCat.owner)}</span></div>}
                        {selectedCat.lost && selectedCat.contactInfo && <div className="prow"><span className="plabel">Contact</span><span className="pval" style={{color:"#D9534F"}}>{selectedCat.contactInfo}</span></div>}
                        {selectedCat.lost && selectedCat.lastSeen && <div className="prow"><span className="plabel">Last seen</span><span className="pval">{new Date(selectedCat.lastSeen).toLocaleDateString()}</span></div>}
                        {selectedCat.temperament && <div className="prow"><span className="plabel">Temperament</span><span className="pval">{selectedCat.temperament}</span></div>}
                        {selectedCat.diet && <div className="prow"><span className="plabel">Diet</span><span className="pval">{selectedCat.diet}</span></div>}
                        <div className="prow"><span className="plabel">Spayed/Neutered</span><span className="pval">{selectedCat.spayed ? "Yes ✓" : "No / Unknown"}</span></div>
                        {selectedCat.addedBy && <div className="prow"><span className="plabel">Added by</span><span className="pval">{selectedCat.addedBy}</span></div>}
                      </div>

                      {(selectedCat.likes || []).length > 0 && (
                        <div className="psec">
                          <div className="psec-title">❤️ Likes</div>
                          <div className="tags">{selectedCat.likes.map((l,i)=><span key={i} className="tag like">{l}</span>)}</div>
                        </div>
                      )}
                      {(selectedCat.dislikes || []).length > 0 && (
                        <div className="psec">
                          <div className="psec-title">😤 Dislikes</div>
                          <div className="tags">{selectedCat.dislikes.map((d,i)=><span key={i} className="tag dislike">{d}</span>)}</div>
                        </div>
                      )}
                      {selectedCat.notes && (
                        <div className="psec">
                          <div className="psec-title">📝 Community Notes</div>
                          <div style={{fontSize:"13px",color:"#3D2C1E",lineHeight:"1.6",background:"#FDF6E3",padding:"10px",borderRadius:"10px",border:"1px solid #E8C99A"}}>{selectedCat.notes}</div>
                        </div>
                      )}
                    </>
                  )}

                  {profileTab === "sightings" && (
                    <>
                      <div className="psec-title">Log a sighting</div>
                      <div className="feed-row">
                        <input className="feed-input" placeholder={selectedCat.lost ? `Did you spot ${selectedCat.name}?!` : `What did you see?`} value={newSighting.text} onChange={e=>setNewSighting({text:e.target.value})} onKeyDown={e=>e.key==="Enter"&&addSighting()}/>
                        <button className="feed-btn" onClick={addSighting} disabled={!newSighting.text.trim()}>Log</button>
                      </div>
                      <div className="psec-title" style={{marginTop:"14px"}}>Recent sightings</div>
                      {(selectedCat.sightings || []).length === 0 ? (
                        <div style={{textAlign:"center",padding:"20px",color:"#9A7B5E",fontSize:"13px"}}>No sightings yet — be the first to spot {selectedCat.name}!</div>
                      ) : selectedCat.sightings.map(s => (
                        <div key={s.id} className="feed">
                          <div className="feed-meta"><span className="feed-author">👀 {s.author}</span><span>{formatTime(s.when)}</span></div>
                          <div className="feed-text">{s.text}</div>
                        </div>
                      ))}
                    </>
                  )}

                  {profileTab === "feedings" && (
                    <>
                      <div className="psec-title">Feeding log</div>
                      {(selectedCat.feedings || []).length === 0 ? (
                        <div style={{textAlign:"center",padding:"20px",color:"#9A7B5E",fontSize:"13px"}}>No feedings logged yet</div>
                      ) : selectedCat.feedings.map(f => (
                        <div key={f.id} className="feed">
                          <div className="feed-meta"><span className="feed-author">🍽️ {f.author}</span><span>{formatTime(f.when)}</span></div>
                          <div className="feed-text">{f.text}</div>
                        </div>
                      ))}
                    </>
                  )}

                  {profileTab === "comments" && (
                    <>
                      <div className="psec-title">Add a comment</div>
                      <div className="feed-row">
                        <input className="feed-input" placeholder="Share something..." value={newComment.text} onChange={e=>setNewComment({text:e.target.value})} onKeyDown={e=>e.key==="Enter"&&addComment()}/>
                        <button className="feed-btn" onClick={addComment} disabled={!newComment.text.trim()}>Post</button>
                      </div>
                      <div className="psec-title" style={{marginTop:"14px"}}>Discussion</div>
                      {(selectedCat.comments || []).length === 0 ? (
                        <div style={{textAlign:"center",padding:"20px",color:"#9A7B5E",fontSize:"13px"}}>No comments yet</div>
                      ) : selectedCat.comments.map(c => (
                        <div key={c.id} className="feed">
                          <div className="feed-meta"><span className="feed-author">💬 {c.author}</span><span>{formatTime(c.when)}</span></div>
                          <div className="feed-text">{c.text}</div>
                        </div>
                      ))}
                    </>
                  )}
                </div>
              </div>
            )}
          </main>
        )}

        {toast && (<div className="toast"><span className="toast-e">{toast.icon}</span><span>{toast.message}</span></div>)}

        {showUserProfile && <UserModal user={user} earnedBadges={earnedBadges} onClose={() => setShowUserProfile(false)} />}
        {reportingCat && <ReportModal cat={reportingCat} onClose={() => setReportingCat(null)} onSubmit={handleReport} />}
        {matches && <MatchModal matches={matches} newCatPhoto={form.photo} onClose={dismissMatches} onConfirmMatch={handleConfirmMatch} />}

        {showFeedingPrompt && selectedCat && (
          <div className="overlay" onClick={e => { if(e.target===e.currentTarget) setShowFeedingPrompt(false); }}>
            <div className="modal narrow">
              <div className="modal-head">
                <div className="modal-title">🍽️ Log a feeding</div>
                <button className="modal-close" onClick={() => setShowFeedingPrompt(false)}>✕</button>
              </div>
              <div className="modal-body">
                <div className="info">Thank you for caring for <strong>{selectedCat.name}</strong>! Your feeding will be logged so other neighbors know they've been fed.</div>
                <div className="fg">
                  <label className="flabel">Notes (optional)</label>
                  <input className="finput" placeholder="e.g. Gave them wet food at 8am" value={feedingNote} onChange={e=>setFeedingNote(e.target.value)}/>
                </div>
                <button className="submit" onClick={logFeeding}>Confirm Feeding 🍽️</button>
              </div>
            </div>
          </div>
        )}

        {showFosterPrompt && selectedCat && (
          <div className="overlay" onClick={e => { if(e.target===e.currentTarget) setShowFosterPrompt(false); }}>
            <div className="modal narrow">
              <div className="modal-head">
                <div className="modal-title">🏠 Foster {selectedCat.name}</div>
                <button className="modal-close" onClick={() => setShowFosterPrompt(false)}>✕</button>
              </div>
              <div className="modal-body">
                <div className="info"><strong>Amazing!</strong> Confirming will mark <strong>{selectedCat.name}</strong> as your foster. Status changes from stray to "owned" and you become their listed caretaker.<br/><br/><strong>Reminders:</strong> Please take them to a vet, scan for a microchip, and consider TNR if needed.</div>
                <button className="submit foster" onClick={fosterCat}>Yes, I'm fostering {selectedCat.name} 🏠</button>
              </div>
            </div>
          </div>
        )}

        {showForm && (
          <div className="overlay" onClick={e => { if(e.target===e.currentTarget){setShowForm(false);setPendingPos(null);setEditingId(null);setIsLostMode(false);} }}>
            <div className="modal">
              <div className={`modal-head ${isLostMode?"lost":""}`}>
                <div className="modal-title">
                  {editingId ? `Edit ${form.name}` : isLostMode ? "🔍 Report a Lost Cat" : "🐾 Add a New Cat"}
                </div>
                <button className="modal-close" onClick={() => { setShowForm(false); setPendingPos(null); setEditingId(null); setIsLostMode(false); }}>✕</button>
              </div>
              <div className="modal-body">
                {isLostMode ? (
                  <div className="info danger">
                    💔 <strong>We're sorry your cat is missing.</strong> Posting here will alert all your neighbors. Tip: a clear photo dramatically increases chances of being found via our auto-matching system!
                  </div>
                ) : (
                  <div className="info">
                    🛡️ <strong>Privacy reminder:</strong> Don't include addresses, phone numbers, or personal info. Use general descriptions like "the blue porch on Maple."
                  </div>
                )}

                <div style={{marginBottom:14}}>
                  <div className="flabel" style={{marginBottom:8}}>Photo {isLostMode && <span style={{color:"#D9534F"}}>(highly recommended for matching)</span>}</div>
                  <input ref={fileRef} type="file" accept="image/*" style={{display:"none"}} onChange={handlePhoto}/>
                  <div className="photo-up" onClick={() => fileRef.current?.click()}>
                    <div className="photo-prev" style={form.photo ? {backgroundImage:`url(${form.photo})`} : {}}>
                      {!form.photo && "📷"}
                    </div>
                    <div className="photo-txt">
                      <strong>{form.photo ? "Photo uploaded ✓" : "Click to upload a photo"}</strong>
                      <small>{form.fingerprint && !isLostMode ? "🔍 Auto-checking against lost cats..." : "Optional — auto-resized for storage"}</small>
                    </div>
                    {form.photo && <button className="photo-clr" onClick={e=>{e.stopPropagation();setForm(f=>({...f,photo:null,fingerprint:null}));}}>Remove</button>}
                  </div>
                </div>

                <div style={{marginBottom:14}}>
                  <div className="flabel" style={{marginBottom:8}}>Or pick an emoji</div>
                  <div className="epick">
                    {CAT_EMOJIS.map(e => (
                      <div key={e} className={`eopt ${form.emoji===e?"sel":""}`} onClick={() => setForm(f=>({...f,emoji:e}))}>{e}</div>
                    ))}
                  </div>
                </div>

                <div className="fgrid">
                  <div className="fg">
                    <label className="flabel">Cat's Name *</label>
                    <input className="finput" placeholder="e.g. Biscuit" value={form.name} onChange={e=>setForm(f=>({...f,name:e.target.value}))} />
                  </div>
                  <div className="fg">
                    <label className="flabel">Breed / Description</label>
                    <input className="finput" placeholder="e.g. Orange Tabby" value={form.breed} onChange={e=>setForm(f=>({...f,breed:e.target.value}))} />
                  </div>

                  {!isLostMode && (
                    <>
                      <div className="fg">
                        <label className="flabel">Status</label>
                        <select className="fselect" value={form.status} onChange={e=>setForm(f=>({...f,status:e.target.value}))}>
                          <option value="owned">Has an Owner</option>
                          <option value="stray">Stray</option>
                          <option value="community">Community Cat</option>
                        </select>
                      </div>
                      <div className="fg">
                        <label className="flabel">Owner family (last name)</label>
                        <input className="finput" placeholder="e.g. The Garcia Family" value={form.owner} onChange={e=>setForm(f=>({...f,owner:e.target.value}))} />
                      </div>
                    </>
                  )}

                  {isLostMode && (
                    <>
                      <div className="fg">
                        <label className="flabel">Last seen date</label>
                        <input type="date" className="finput" value={form.lastSeen} onChange={e=>setForm(f=>({...f,lastSeen:e.target.value}))} />
                      </div>
                      <div className="fg">
                        <label className="flabel">Your contact preference</label>
                        <input className="finput" placeholder="e.g. Reply via Cat Map" value={form.contactInfo} onChange={e=>setForm(f=>({...f,contactInfo:e.target.value}))} />
                      </div>
                    </>
                  )}

                  <div className="fg">
                    <label className="flabel">Age (approx)</label>
                    <input className="finput" placeholder="e.g. ~3 years" value={form.age} onChange={e=>setForm(f=>({...f,age:e.target.value}))} />
                  </div>
                  <div className="fg">
                    <label className="flabel">Spayed / Neutered?</label>
                    <select className="fselect" value={form.spayed} onChange={e=>setForm(f=>({...f,spayed:e.target.value}))}>
                      <option value="yes">Yes</option>
                      <option value="no">No / Unknown</option>
                    </select>
                  </div>
                  <div className="fg">
                    <label className="flabel">Temperament</label>
                    <input className="finput" placeholder="e.g. Friendly, Shy" value={form.temperament} onChange={e=>setForm(f=>({...f,temperament:e.target.value}))} />
                  </div>
                  <div className="fg">
                    <label className="flabel">Diet</label>
                    <input className="finput" placeholder="e.g. Dry kibble" value={form.diet} onChange={e=>setForm(f=>({...f,diet:e.target.value}))} />
                  </div>

                  {!isLostMode && (
                    <div className="fg full">
                      <label className="flabel">🚨 Health Status</label>
                      <select className="fselect" value={form.health} onChange={e=>setForm(f=>({...f,health:e.target.value}))}>
                        {HEALTH.map(o => <option key={o.val} value={o.val}>{o.label}</option>)}
                      </select>
                    </div>
                  )}

                  <div className="fg full">
                    <label className="flabel">Likes (comma separated)</label>
                    <input className="finput" placeholder="e.g. belly rubs, tuna" value={form.likes} onChange={e=>setForm(f=>({...f,likes:e.target.value}))} />
                  </div>
                  <div className="fg full">
                    <label className="flabel">Dislikes (comma separated)</label>
                    <input className="finput" placeholder="e.g. rain, dogs" value={form.dislikes} onChange={e=>setForm(f=>({...f,dislikes:e.target.value}))} />
                  </div>
                  <div className="fg full">
                    <label className="flabel">{isLostMode ? "Distinguishing features & circumstances" : "Community Notes (no addresses!)"}</label>
                    <textarea className="ftarea" placeholder={isLostMode ? "e.g. White spot on chest, small scar on left ear. Slipped out the back door around 2pm." : "Where is this cat usually spotted? Use landmarks not addresses."} value={form.notes} onChange={e=>setForm(f=>({...f,notes:e.target.value}))} />
                  </div>
                </div>

                <button className={`submit ${isLostMode?"lost":""}`} onClick={handleFormSubmit}>
                  {editingId ? `💾 Save Changes` : isLostMode ? `🔍 Post Lost Cat Report` : `Add ${form.name || "this cat"}! 🐾`}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}