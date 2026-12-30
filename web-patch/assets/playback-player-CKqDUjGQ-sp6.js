import{Ao as e,As as t,Bo as n,Cs as r,Do as i,Fa as a,Io as o,Ko as s,O as c,Oo as l,Ot as u,Qo as d,Ro as f,Ss as p,Tt as m,Wo as h,as as g,ds as _,es as ee,gs as v,is as te,mt as y,ta as ne,us as re,ws as ie,yo as ae,ys as oe}from"./index-D4sySZiX.js";import{n as se}from"./NumberInput-DEr15lgO.js";import{t as ce}from"./IconChevronRight-Dyuy951h.js";import{t as le}from"./use-latest-ref-B_58tFbi.js";import{t as ue}from"./clipboard-BJamljia.js";import{n as de}from"./meta._metadataId-D5RsJXZL.js";var b=t(ie(),1);function fe(e,t,n=`ltr`){let r=(0,b.useRef)(!1),i=(0,b.useRef)(!1),a=(0,b.useRef)(0),o=(0,b.useRef)(null),[s,c]=(0,b.useState)(!1),l=g(e),u=g(t?.onScrubStart),d=g(t?.onScrubEnd);return(0,b.useEffect)(()=>(r.current=!0,()=>{o.current?.()}),[]),{ref:(0,b.useCallback)(e=>{let t=({x:t,y:i})=>{cancelAnimationFrame(a.current),a.current=requestAnimationFrame(()=>{if(r.current&&e){e.style.userSelect=`none`;let r=e.getBoundingClientRect();if(r.width&&r.height){let e=se((t-r.left)/r.width,0,1);l({x:n===`ltr`?e:1-e,y:se((i-r.top)/r.height,0,1)})}}})},s=()=>{document.addEventListener(`mousemove`,g),document.addEventListener(`mouseup`,m),document.addEventListener(`touchmove`,ee,{passive:!1}),document.addEventListener(`touchend`,m),document.addEventListener(`touchcancel`,m)},f=()=>{document.removeEventListener(`mousemove`,g),document.removeEventListener(`mouseup`,m),document.removeEventListener(`touchmove`,ee),document.removeEventListener(`touchend`,m),document.removeEventListener(`touchcancel`,m)},p=()=>{!i.current&&r.current&&(i.current=!0,u?.(),c(!0),s())},m=()=>{i.current&&r.current&&(i.current=!1,c(!1),f(),setTimeout(()=>{d?.()},0))},h=e=>{p(),e.preventDefault(),g(e)},g=e=>t({x:e.clientX,y:e.clientY}),_=e=>{e.cancelable&&e.preventDefault(),p(),ee(e)},ee=e=>{e.cancelable&&e.preventDefault(),t({x:e.changedTouches[0].clientX,y:e.changedTouches[0].clientY})};return e?.addEventListener(`mousedown`,h),e?.addEventListener(`touchstart`,_,{passive:!1}),o.current=()=>{f(),cancelAnimationFrame(a.current)},()=>{e&&(e.removeEventListener(`mousedown`,h),e.removeEventListener(`touchstart`,_))}},[n,l,u,d]),active:s}}function pe(e,t){return t.length===0?e:t.reduce((t,n)=>Math.abs(n-e)<Math.abs(t-e)?n:t)}var[me,he]=v(`SliderProvider was not found in tree`),x=n();function ge({size:e,disabled:t,variant:n,color:r,thumbSize:i,radius:a,orientation:o,...s}){let{getStyles:c}=he();return(0,x.jsx)(l,{tabIndex:-1,variant:n,size:e,...c(`root`),mod:{orientation:o},...s})}ge.displayName=`@mantine/core/SliderRoot`;function _e({max:e,min:t,value:n,position:r,label:i,dragging:a,onMouseDown:o,onKeyDownCapture:s,labelTransitionProps:c,labelAlwaysOn:u,thumbLabel:d,thumbValueText:f,onFocus:p,onBlur:m,showLabelOnHover:h,isHovered:g,children:_=null,disabled:ee,orientation:v=`horizontal`,className:te,style:y,ref:ne,...re}){let{getStyles:ie}=he(),[oe,se]=(0,b.useState)(!1),ce=u||a||oe||h&&g,le=typeof f==`function`?f(n):f;return(0,x.jsxs)(l,{...re,tabIndex:ee?-1:0,role:`slider`,"aria-label":d,"aria-valuemax":e,"aria-valuemin":t,"aria-valuenow":n,"aria-valuetext":le,"aria-disabled":ee,"aria-orientation":v,ref:ne,__vars:{"--slider-thumb-offset":`${r}%`},...ie(`thumb`,{focusable:!0,className:te,style:y}),mod:{dragging:a,disabled:ee},onFocus:e=>{se(!0),typeof p==`function`&&p(e)},onBlur:e=>{se(!1),typeof m==`function`&&m(e)},onTouchStart:o,onMouseDown:o,onKeyDownCapture:s,onClick:e=>e.stopPropagation(),children:[_,(0,x.jsx)(ae,{mounted:i!=null&&!!ce,transition:`fade`,duration:0,...c,children:e=>(0,x.jsx)(`div`,{...ie(`label`,{style:e}),children:i})})]})}_e.displayName=`@mantine/core/SliderThumb`;function ve({value:e,min:t,max:n}){let r=(e-t)/(n-t)*100;return Math.min(Math.max(r,0),100)}function ye({mark:e,offset:t,value:n,inverted:r=!1,startPointValue:i}){return typeof i==`number`&&!r?e.value>=i&&e.value<=n||e.value<=i&&e.value>=n:r?typeof t==`number`&&e.value<=t||e.value>=n:typeof t==`number`?e.value>=t&&e.value<=n:e.value<=n}function be({marks:e,min:t,max:n,disabled:r,value:i,offset:a,inverted:o,startPointValue:s}){let{getStyles:c}=he();if(!e)return null;let u=e.map((e,u)=>e.hidden?null:(0,x.jsxs)(l,{...c(`markWrapper`),__vars:{"--mark-offset":`${ve({value:e.value,min:t,max:n})}%`},children:[(0,x.jsx)(l,{...c(`mark`),mod:{filled:ye({mark:e,value:i,offset:a,inverted:o,startPointValue:s}),disabled:r}}),e.label&&(0,x.jsx)(`div`,{...c(`markLabel`),children:e.label})]},u));return(0,x.jsx)(`div`,{children:u})}be.displayName=`@mantine/core/SliderMarks`;function xe({filled:e,children:t,offset:n,disabled:r,marksOffset:i,inverted:a,startPointValue:o,containerProps:s,...c}){let{getStyles:u}=he();return(0,x.jsx)(l,{...u(`trackContainer`),mod:{disabled:r},...s,children:(0,x.jsxs)(l,{...u(`track`),mod:{inverted:a,disabled:r},children:[(0,x.jsx)(l,{mod:{inverted:a,disabled:r},__vars:{"--slider-bar-width":`calc(${e}% + 2 * var(--slider-size))`,"--slider-bar-offset":`calc(${n}% - var(--slider-size))`},...u(`bar`)}),t,(0,x.jsx)(be,{...c,offset:i,disabled:r,inverted:a,startPointValue:o})]})})}xe.displayName=`@mantine/core/SliderTrack`;function Se({value:e,containerWidth:t,min:n,max:r,step:i,precision:a}){let o=(t?Math.min(Math.max(e,0),t)/t:e)*(r-n),s=(o===0?0:Math.round(o/i)*i)+n,c=Math.max(s,n);return a===void 0?c:Number(c.toFixed(a))}function Ce(e,t){return parseFloat(e.toFixed(t))}function we(e){if(!e)return 0;let t=e.toString().split(`.`);return t.length>1?t[1].length:0}function Te(e,t){let n=[...t].sort((e,t)=>e.value-t.value).find(t=>t.value>e);return n?n.value:e}function Ee(e,t){let n=[...t].sort((e,t)=>t.value-e.value).find(t=>t.value<e);return n?n.value:e}function De(e){let t=[...e].sort((e,t)=>e.value-t.value);return t.length>0?t[0].value:0}function Oe(e){let t=[...e].sort((e,t)=>e.value-t.value);return t.length>0?t[t.length-1].value:100}var ke={root:`m_dd36362e`,label:`m_c9357328`,thumb:`m_c9a9a60a`,trackContainer:`m_a8645c2`,track:`m_c9ade57f`,bar:`m_38aeed47`,markWrapper:`m_b7b0423a`,mark:`m_dd33bc19`,markLabel:`m_68c77a5b`},Ae={radius:`xl`,min:0,max:100,step:1,marks:[],label:e=>e,labelTransitionProps:{transition:`fade`,duration:0},thumbLabel:``,showLabelOnHover:!0,scale:e=>e,size:`md`},je=s((e,{size:t,color:n,thumbSize:r,radius:i})=>({root:{"--slider-size":_(t,`slider-size`),"--slider-color":n?h(n,e):void 0,"--slider-radius":i===void 0?void 0:re(i),"--slider-thumb-size":r===void 0?`calc(var(--slider-size) * 2)`:oe(r)}})),Me=e(e=>{let t=f(`Slider`,Ae,e),{classNames:n,styles:r,value:a,onChange:s,onChangeEnd:c,size:l,min:u,max:p,domain:m,step:h,largeStep:g,precision:_,defaultValue:v,name:te,marks:y,label:ne,labelTransitionProps:re,labelAlwaysOn:ie,thumbLabel:ae,thumbValueText:oe,showLabelOnHover:ce,thumbChildren:le,disabled:ue,unstyled:de,scale:he,inverted:ye,startPointValue:be,orientation:Me,className:Ne,style:Pe,vars:Fe,hiddenInputProps:Ie,restrictToMarks:Le,thumbProps:Re,attributes:ze,ref:Be,...Ve}=t,He=o({name:`Slider`,props:t,classes:ke,classNames:n,className:Ne,styles:r,style:Pe,attributes:ze,vars:Fe,varsResolver:je,unstyled:de}),{dir:Ue}=i(),[S,C]=(0,b.useState)(!1),[w,T]=d({value:typeof a==`number`?se(a,u,p):a,defaultValue:typeof v==`number`?se(v,u,p):v,finalValue:se(0,u,p),onChange:s}),We=(0,b.useRef)(w),Ge=(0,b.useRef)(c);(0,b.useEffect)(()=>{Ge.current=c},[c]);let E=(0,b.useRef)(null),Ke=(0,b.useRef)(null),[D,O]=m||[u,p],qe=Math.max(u,D),Je=Math.min(p,O),k=ve({value:w,min:D,max:O}),Ye=he(w),Xe=typeof ne==`function`?ne(Ye):ne,A=g??h*10,Ze=_??Math.max(we(h),we(A)),Qe=typeof be==`number`&&!ye,$e=Qe?ve({value:be,min:D,max:O}):0,et=Qe?Math.min(k,$e):0,tt=Qe?Math.abs(k-$e):k,nt=(0,b.useCallback)(({x:e})=>{if(!ue){let t=Se({value:e,min:D,max:O,step:h,precision:Ze}),n=se(t,u,p);T(Le&&y?.length?pe(n,y.map(e=>e.value)):n),We.current=n}},[ue,u,p,D,O,h,Ze,T,y,Le]),{ref:rt,active:it}=fe(({x:e,y:t})=>nt({x:Me===`vertical`?1-t:e}),{onScrubEnd:(0,b.useCallback)(()=>{if(!ue&&Ge.current){let e=Le&&y?.length?pe(We.current,y.map(e=>e.value)):We.current;Ge.current(e)}},[ue,y,Le])},Ue),j=(0,b.useCallback)(e=>{!ue&&Ge.current&&Ge.current(e)},[ue]),at=e=>{if(!ue)switch(e.key){case`ArrowUp`:{if(e.preventDefault(),Ke.current?.focus(),Le&&y){let e=Te(w,y);T(e),j(e);break}let t=Ce(Math.min(Math.max(w+(e.shiftKey?A:h),qe),Je),Ze);T(t),j(t);break}case`ArrowRight`:{if(e.preventDefault(),Ke.current?.focus(),Le&&y){let e=Ue===`rtl`?Ee(w,y):Te(w,y);T(e),j(e);break}let t=e.shiftKey?A:h,n=Ce(Math.min(Math.max(Ue===`rtl`?w-t:w+t,qe),Je),Ze);T(n),j(n);break}case`ArrowDown`:{if(e.preventDefault(),Ke.current?.focus(),Le&&y){let e=Ee(w,y);T(e),j(e);break}let t=Ce(Math.min(Math.max(w-(e.shiftKey?A:h),qe),Je),Ze);T(t),j(t);break}case`ArrowLeft`:{if(e.preventDefault(),Ke.current?.focus(),Le&&y){let e=Ue===`rtl`?Te(w,y):Ee(w,y);T(e),j(e);break}let t=e.shiftKey?A:h,n=Ce(Math.min(Math.max(Ue===`rtl`?w+t:w-t,qe),Je),Ze);T(n),j(n);break}case`PageUp`:{if(e.preventDefault(),Ke.current?.focus(),Le&&y){let e=Te(w,y);T(e),j(e);break}let t=Ce(Math.min(Math.max(w+A,qe),Je),Ze);T(t),j(t);break}case`PageDown`:{if(e.preventDefault(),Ke.current?.focus(),Le&&y){let e=Ee(w,y);T(e),j(e);break}let t=Ce(Math.min(Math.max(w-A,qe),Je),Ze);T(t),j(t);break}case`Home`:if(e.preventDefault(),Ke.current?.focus(),Le&&y){T(De(y)),j(De(y));break}T(qe),j(qe);break;case`End`:if(e.preventDefault(),Ke.current?.focus(),Le&&y){T(Oe(y)),j(Oe(y));break}T(Je),j(Je)}};return(0,x.jsx)(me,{value:{getStyles:He},children:(0,x.jsxs)(ge,{...Ve,ref:ee(Be,E),onKeyDownCapture:at,onMouseDownCapture:()=>E.current?.focus(),size:l,disabled:ue,orientation:Me,children:[(0,x.jsx)(xe,{inverted:ye,offset:et,filled:tt,marks:y,min:D,max:O,value:Ye,startPointValue:Qe?be:void 0,disabled:ue,containerProps:{ref:rt,onMouseEnter:ce?()=>C(!0):void 0,onMouseLeave:ce?()=>C(!1):void 0},children:(0,x.jsx)(_e,{max:O,min:D,value:Ye,position:k,dragging:it,label:Xe,ref:Ke,labelTransitionProps:re,labelAlwaysOn:ie,thumbLabel:ae,thumbValueText:oe,showLabelOnHover:ce,isHovered:S,disabled:ue,orientation:Me,...Re,children:le})}),(0,x.jsx)(`input`,{type:`hidden`,name:te,value:Ye,...Ie})]})})});Me.classes=ke,Me.varsResolver=je,Me.displayName=`@mantine/core/Slider`;var Ne=u(`outline`,`link`,`Link`,[[`path`,{d:`M9 15l6 -6`,key:`svg-0`}],[`path`,{d:`M11 6l.463 -.536a5 5 0 0 1 7.071 7.072l-.534 .464`,key:`svg-1`}],[`path`,{d:`M13 18l-.397 .534a5.068 5.068 0 0 1 -7.127 0a4.972 4.972 0 0 1 0 -7.071l.524 -.463`,key:`svg-2`}]]),Pe=u(`outline`,`message-plus`,`MessagePlus`,[[`path`,{d:`M8 9h8`,key:`svg-0`}],[`path`,{d:`M8 13h6`,key:`svg-1`}],[`path`,{d:`M12.01 18.594l-4.01 2.406v-3h-2a3 3 0 0 1 -3 -3v-8a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v5.5`,key:`svg-2`}],[`path`,{d:`M16 19h6`,key:`svg-3`}],[`path`,{d:`M19 16v6`,key:`svg-4`}]]),Fe=u(`outline`,`volume-off`,`VolumeOff`,[[`path`,{d:`M15 8a5 5 0 0 1 1.912 4.934m-1.377 2.602a5 5 0 0 1 -.535 .464`,key:`svg-0`}],[`path`,{d:`M17.7 5a9 9 0 0 1 2.362 11.086m-1.676 2.299a9 9 0 0 1 -.686 .615`,key:`svg-1`}],[`path`,{d:`M9.069 5.054l.431 -.554a.8 .8 0 0 1 1.5 .5v2m0 4v8a.8 .8 0 0 1 -1.5 .5l-3.5 -4.5h-2a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1h2l1.294 -1.664`,key:`svg-2`}],[`path`,{d:`M3 3l18 18`,key:`svg-3`}]]),Ie=u(`outline`,`volume`,`Volume`,[[`path`,{d:`M15 8a5 5 0 0 1 0 8`,key:`svg-0`}],[`path`,{d:`M17.7 5a9 9 0 0 1 0 14`,key:`svg-1`}],[`path`,{d:`M6 15h-2a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1h2l3.5 -4.5a.8 .8 0 0 1 1.5 .5v14a.8 .8 0 0 1 -1.5 .5l-3.5 -4.5`,key:`svg-2`}]]),Le=u(`filled`,`player-pause-filled`,`PlayerPauseFilled`,[[`path`,{d:`M9 4h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h2a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2z`,key:`svg-0`}],[`path`,{d:`M17 4h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h2a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2z`,key:`svg-1`}]]),Re=u(`filled`,`player-play-filled`,`PlayerPlayFilled`,[[`path`,{d:`M6 4v16a1 1 0 0 0 1.524 .852l13 -8a1 1 0 0 0 0 -1.704l-13 -8a1 1 0 0 0 -1.524 .852z`,key:`svg-0`}]]),ze={en:{"Start airplay":`Start airplay`,"Stop airplay":`Stop airplay`,Audio:`Audio`,Captions:`Captions`,"Enable captions":`Enable captions`,"Disable captions":`Disable captions`,"Start casting":`Start casting`,"Stop casting":`Stop casting`,"Enter fullscreen mode":`Enter fullscreen mode`,"Exit fullscreen mode":`Exit fullscreen mode`,Mute:`Mute`,Unmute:`Unmute`,Loop:`Loop`,"Enter picture in picture mode":`Enter picture in picture mode`,"Exit picture in picture mode":`Exit picture in picture mode`,Play:`Play`,Pause:`Pause`,"Playback rate":`Playback rate`,"Playback rate {playbackRate}":`Playback rate {playbackRate}`,Quality:`Quality`,"Seek backward":`Seek backward`,"Seek forward":`Seek forward`,Settings:`Settings`,Auto:`Auto`,"audio player":`audio player`,"video player":`video player`,volume:`volume`,seek:`seek`,"closed captions":`closed captions`,"current playback rate":`current playback rate`,"playback time":`playback time`,"media loading":`media loading`,settings:`settings`,"audio tracks":`audio tracks`,quality:`quality`,play:`play`,pause:`pause`,mute:`mute`,unmute:`unmute`,"chapter: {chapterName}":`chapter: {chapterName}`,live:`live`,Off:`Off`,"start airplay":`start airplay`,"stop airplay":`stop airplay`,"start casting":`start casting`,"stop casting":`stop casting`,"enter fullscreen mode":`enter fullscreen mode`,"exit fullscreen mode":`exit fullscreen mode`,"enter picture in picture mode":`enter picture in picture mode`,"exit picture in picture mode":`exit picture in picture mode`,"seek to live":`seek to live`,"playing live":`playing live`,"seek back {seekOffset} seconds":`seek back {seekOffset} seconds`,"seek forward {seekOffset} seconds":`seek forward {seekOffset} seconds`,"Network Error":`Network Error`,"Decode Error":`Decode Error`,"Source Not Supported":`Source Not Supported`,"Encryption Error":`Encryption Error`,"A network error caused the media download to fail.":`A network error caused the media download to fail.`,"A media error caused playback to be aborted. The media could be corrupt or your browser does not support this format.":`A media error caused playback to be aborted. The media could be corrupt or your browser does not support this format.`,"An unsupported error occurred. The server or network failed, or your browser does not support this format.":`An unsupported error occurred. The server or network failed, or your browser does not support this format.`,"The media is encrypted and there are no keys to decrypt it.":`The media is encrypted and there are no keys to decrypt it.`,hour:`hour`,hours:`hours`,minute:`minute`,minutes:`minutes`,second:`second`,seconds:`seconds`,"{time} remaining":`{time} remaining`,"{currentTime} of {totalTime}":`{currentTime} of {totalTime}`,"video not loaded, unknown time.":`video not loaded, unknown time.`}},Be=globalThis.navigator?.language||`en`,Ve=e=>{Be=e},He=(e,t)=>{ze[e]=t},Ue=e=>{let[t]=Be.split(`-`);return ze[Be]?.[e]||ze[t]?.[e]||ze.en?.[e]||e},S=()=>{let[e]=Be.split(`-`);return ze[Be]?Be:ze[e]?e:`en`},C=(e,t={})=>Ue(e).replace(/\{(\w+)\}/g,(e,n)=>n in t?String(t[n]):`{${n}}`);He(`zh-CN`,{"Start airplay":`开始 AirPlay`,"Stop airplay":`停止 AirPlay`,Audio:`音频`,Captions:`字幕`,"Enable captions":`开启字幕`,"Disable captions":`关闭字幕`,"Start casting":`开始投屏`,"Stop casting":`停止投屏`,"Enter fullscreen mode":`进入全屏`,"Exit fullscreen mode":`退出全屏`,Mute:`静音`,Unmute:`恢复音量`,Loop:`循环播放`,"Enter picture in picture mode":`开启画中画`,"Exit picture in picture mode":`关闭画中画`,Play:`播放`,Pause:`暂停`,"Playback rate":`播放速度`,"Playback rate {playbackRate}":`播放速度：{playbackRate}`,Quality:`清晰度`,"Seek backward":`快退`,"Seek forward":`快进`,Settings:`设置`,Auto:`自动`,"audio player":`音频播放器`,"video player":`视频播放器`,volume:`音量`,seek:`跳转`,"closed captions":`隐藏式辅助字幕`,"current playback rate":`当前播放速度`,"playback time":`播放时间`,"media loading":`媒体加载中...`,settings:`设置`,"audio tracks":`音轨`,quality:`清晰度`,play:`播放`,pause:`暂停`,mute:`静音`,unmute:`恢复音量`,"chapter: {chapterName}":`章节: {chapterName}`,live:`直播`,Off:`关闭`,"start airplay":`开始 AirPlay`,"stop airplay":`停止 AirPlay`,"start casting":`开始投屏`,"stop casting":`停止投屏`,"enter fullscreen mode":`进入全屏`,"exit fullscreen mode":`退出全屏`,"enter picture in picture mode":`开启画中画`,"exit picture in picture mode":`关闭画中画`,"seek to live":`跳转至直播进度`,"playing live":`正在直播中`,"seek back {seekOffset} seconds":`快退 {seekOffset} 秒`,"seek forward {seekOffset} seconds":`快进 {seekOffset} 秒`,"Network Error":`网络错误`,"Decode Error":`解码失败`,"Source Not Supported":`不支持的媒体来源`,"Encryption Error":`加密错误`,"A network error caused the media download to fail.":`媒体下载失败，请检查网络连接。`,"A media error caused playback to be aborted. The media could be corrupt or your browser does not support this format.":`媒体错误导致播放中止。可能是文件损坏，或浏览器不支持该格式。`,"An unsupported error occurred. The server or network failed, or your browser does not support this format.":`发生未支持的错误，可能是服务器或网络故障，或浏览器不支持该格式。`,"The media is encrypted and there are no keys to decrypt it.":`媒体已加密，缺少解密密钥。`,hour:`小时`,hours:`小时`,minute:`分钟`,minutes:`分钟`,second:`秒`,seconds:`秒`,"{time} remaining":`剩余 {time}`,"{currentTime} of {totalTime}":`{currentTime} / {totalTime}`,"video not loaded, unknown time.":`视频未加载，时间未知。`});var w=new Set([`style`,`children`,`ref`,`key`,`suppressContentEditableWarning`,`suppressHydrationWarning`,`dangerouslySetInnerHTML`]),T={className:`class`,htmlFor:`for`};function We(e){return e.toLowerCase()}function Ge(e){if(typeof e==`boolean`)return e?``:void 0;if(typeof e!=`function`&&!(typeof e==`object`&&e))return e}function E({react:e,tagName:t,elementClass:n,events:r,displayName:i,defaultProps:a,toAttributeName:o=We,toAttributeValue:s=Ge}){let c=Number.parseInt(e.version)>=19,l=e.forwardRef((i,l)=>{let u=e.useRef(null),d=e.useRef(new Map),f={},p={},m={},h={};for(let[e,t]of Object.entries(i)){if(w.has(e)){m[e]=t;continue}let r=o(T[e]??e);if(n.prototype&&e in n.prototype&&!(e in(globalThis.HTMLElement?.prototype??{}))&&!n.observedAttributes?.some(e=>e===r)){h[e]=t;continue}if(e.startsWith(`on`)){f[e]=t;continue}let i=s(t);r&&i!=null&&(p[r]=String(i),c||(m[r]=i)),r&&c&&(m[r]=i===Ge(t)?t:i)}if(typeof window<`u`){for(let t in f){let n=f[t],i=t.endsWith(`Capture`),a=(r?.[t]??t.slice(2).toLowerCase()).slice(0,i?-7:void 0);e.useLayoutEffect(()=>{let e=u?.current;if(e&&typeof n==`function`)return e.addEventListener(a,n,i),()=>{e.removeEventListener(a,n,i)}},[u?.current,n])}e.useLayoutEffect(()=>{if(u.current===null)return;let e=new Map;for(let t in h)Ke(u.current,t,h[t]),d.current.delete(t),e.set(t,h[t]);for(let[e,t]of d.current)Ke(u.current,e,void 0);d.current=e})}if(typeof window>`u`&&n?.getTemplateHTML&&n?.shadowRootOptions){let{mode:t,delegatesFocus:r}=n.shadowRootOptions;m.children=[e.createElement(`template`,{shadowrootmode:t,shadowrootdelegatesfocus:r,dangerouslySetInnerHTML:{__html:n.getTemplateHTML(p,i)},key:`ce-la-react-ssr-template-shadow-root`}),m.children]}return e.createElement(t,{...a,...m,ref:e.useCallback(e=>{u.current=e,typeof l==`function`?l(e):l!==null&&(l.current=e)},[l])},m.children)});return l.displayName=i??n.name,l}function Ke(e,t,n){e[t]=n,n==null&&t in(globalThis.HTMLElement?.prototype??{})&&e.removeAttribute(t)}var D={MEDIA_PLAY_REQUEST:`mediaplayrequest`,MEDIA_PAUSE_REQUEST:`mediapauserequest`,MEDIA_MUTE_REQUEST:`mediamuterequest`,MEDIA_UNMUTE_REQUEST:`mediaunmuterequest`,MEDIA_LOOP_REQUEST:`medialooprequest`,MEDIA_VOLUME_REQUEST:`mediavolumerequest`,MEDIA_SEEK_REQUEST:`mediaseekrequest`,MEDIA_AIRPLAY_REQUEST:`mediaairplayrequest`,MEDIA_ENTER_FULLSCREEN_REQUEST:`mediaenterfullscreenrequest`,MEDIA_EXIT_FULLSCREEN_REQUEST:`mediaexitfullscreenrequest`,MEDIA_PREVIEW_REQUEST:`mediapreviewrequest`,MEDIA_ENTER_PIP_REQUEST:`mediaenterpiprequest`,MEDIA_EXIT_PIP_REQUEST:`mediaexitpiprequest`,MEDIA_ENTER_CAST_REQUEST:`mediaentercastrequest`,MEDIA_EXIT_CAST_REQUEST:`mediaexitcastrequest`,MEDIA_SHOW_TEXT_TRACKS_REQUEST:`mediashowtexttracksrequest`,MEDIA_HIDE_TEXT_TRACKS_REQUEST:`mediahidetexttracksrequest`,MEDIA_SHOW_SUBTITLES_REQUEST:`mediashowsubtitlesrequest`,MEDIA_DISABLE_SUBTITLES_REQUEST:`mediadisablesubtitlesrequest`,MEDIA_TOGGLE_SUBTITLES_REQUEST:`mediatogglesubtitlesrequest`,MEDIA_PLAYBACK_RATE_REQUEST:`mediaplaybackraterequest`,MEDIA_RENDITION_REQUEST:`mediarenditionrequest`,MEDIA_AUDIO_TRACK_REQUEST:`mediaaudiotrackrequest`,MEDIA_SEEK_TO_LIVE_REQUEST:`mediaseektoliverequest`,REGISTER_MEDIA_STATE_RECEIVER:`registermediastatereceiver`,UNREGISTER_MEDIA_STATE_RECEIVER:`unregistermediastatereceiver`},O={MEDIA_CHROME_ATTRIBUTES:`mediachromeattributes`,MEDIA_CONTROLLER:`mediacontroller`},qe={MEDIA_AIRPLAY_UNAVAILABLE:`mediaAirplayUnavailable`,MEDIA_AUDIO_TRACK_ENABLED:`mediaAudioTrackEnabled`,MEDIA_AUDIO_TRACK_LIST:`mediaAudioTrackList`,MEDIA_AUDIO_TRACK_UNAVAILABLE:`mediaAudioTrackUnavailable`,MEDIA_BUFFERED:`mediaBuffered`,MEDIA_CAST_UNAVAILABLE:`mediaCastUnavailable`,MEDIA_CHAPTERS_CUES:`mediaChaptersCues`,MEDIA_CURRENT_TIME:`mediaCurrentTime`,MEDIA_DURATION:`mediaDuration`,MEDIA_ENDED:`mediaEnded`,MEDIA_ERROR:`mediaError`,MEDIA_ERROR_CODE:`mediaErrorCode`,MEDIA_ERROR_MESSAGE:`mediaErrorMessage`,MEDIA_FULLSCREEN_UNAVAILABLE:`mediaFullscreenUnavailable`,MEDIA_HAS_PLAYED:`mediaHasPlayed`,MEDIA_HAS_SEEKED:`mediaHasSeeked`,MEDIA_HEIGHT:`mediaHeight`,MEDIA_IS_AIRPLAYING:`mediaIsAirplaying`,MEDIA_IS_CASTING:`mediaIsCasting`,MEDIA_IS_FULLSCREEN:`mediaIsFullscreen`,MEDIA_IS_PIP:`mediaIsPip`,MEDIA_LOADING:`mediaLoading`,MEDIA_MUTED:`mediaMuted`,MEDIA_LOOP:`mediaLoop`,MEDIA_PAUSED:`mediaPaused`,MEDIA_PIP_UNAVAILABLE:`mediaPipUnavailable`,MEDIA_PLAYBACK_RATE:`mediaPlaybackRate`,MEDIA_PREVIEW_CHAPTER:`mediaPreviewChapter`,MEDIA_PREVIEW_COORDS:`mediaPreviewCoords`,MEDIA_PREVIEW_IMAGE:`mediaPreviewImage`,MEDIA_PREVIEW_TIME:`mediaPreviewTime`,MEDIA_RENDITION_LIST:`mediaRenditionList`,MEDIA_RENDITION_SELECTED:`mediaRenditionSelected`,MEDIA_RENDITION_UNAVAILABLE:`mediaRenditionUnavailable`,MEDIA_SEEKABLE:`mediaSeekable`,MEDIA_STREAM_TYPE:`mediaStreamType`,MEDIA_SUBTITLES_LIST:`mediaSubtitlesList`,MEDIA_SUBTITLES_SHOWING:`mediaSubtitlesShowing`,MEDIA_TARGET_LIVE_WINDOW:`mediaTargetLiveWindow`,MEDIA_TIME_IS_LIVE:`mediaTimeIsLive`,MEDIA_VOLUME:`mediaVolume`,MEDIA_VOLUME_LEVEL:`mediaVolumeLevel`,MEDIA_VOLUME_UNAVAILABLE:`mediaVolumeUnavailable`,MEDIA_LANG:`mediaLang`,MEDIA_WIDTH:`mediaWidth`},Je=Object.entries(qe),k=Je.reduce((e,[t,n])=>(e[t]=n.toLowerCase(),e),{}),Ye=Je.reduce((e,[t,n])=>(e[t]=n.toLowerCase(),e),{USER_INACTIVE_CHANGE:`userinactivechange`,BREAKPOINTS_CHANGE:`breakpointchange`,BREAKPOINTS_COMPUTED:`breakpointscomputed`});Object.entries(Ye).reduce((e,[t,n])=>{let r=k[t];return r&&(e[n]=r),e},{userinactivechange:`userinactive`});var Xe=Object.entries(k).reduce((e,[t,n])=>{let r=Ye[t];return r&&(e[n]=r),e},{userinactive:`userinactivechange`}),A={SUBTITLES:`subtitles`,CAPTIONS:`captions`,DESCRIPTIONS:`descriptions`,CHAPTERS:`chapters`,METADATA:`metadata`},Ze={DISABLED:`disabled`,HIDDEN:`hidden`,SHOWING:`showing`},Qe={MOUSE:`mouse`,PEN:`pen`,TOUCH:`touch`},$e={UNAVAILABLE:`unavailable`,UNSUPPORTED:`unsupported`},et={LIVE:`live`,ON_DEMAND:`on-demand`,UNKNOWN:`unknown`},tt={INLINE:`inline`,FULLSCREEN:`fullscreen`,PICTURE_IN_PICTURE:`picture-in-picture`};function nt(e){return e?.map(it).join(` `)}function rt(e){return e?.split(/\s+/).map(j)}function it(e){if(e){let{id:t,width:n,height:r}=e;return[t,n,r].filter(e=>e!=null).join(`:`)}}function j(e){if(e){let[t,n,r]=e.split(`:`);return{id:t,width:+n,height:+r}}}function at(e){return e?.map(st).join(` `)}function ot(e){return e?.split(/\s+/).map(ct)}function st(e){if(e){let{id:t,kind:n,language:r,label:i}=e;return[t,n,r,i].filter(e=>e!=null).join(`:`)}}function ct(e){if(e){let[t,n,r,i]=e.split(`:`);return{id:t,kind:n,language:r,label:i}}}function lt(e){return typeof e==`number`&&!Number.isNaN(e)&&Number.isFinite(e)}var ut=e=>new Promise(t=>setTimeout(t,e)),dt={"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`};function ft(e){return String(e).replace(/[&<>"']/g,e=>dt[e])}var pt=[{singular:`hour`,plural:`hours`},{singular:`minute`,plural:`minutes`},{singular:`second`,plural:`seconds`}],mt=(e,t)=>`${e} ${C(e===1?pt[t].singular:pt[t].plural)}`,ht=e=>{if(!lt(e))return``;let t=Math.abs(e),n=t!==e,r=[Math.floor(t/3600),Math.floor(t/60%60),Math.floor(t%60)].map((e,t)=>e&&mt(e,t)).filter(e=>e).join(`, `)||mt(0,2);return n?C(`{time} remaining`,{time:r}):r};function gt(e,t){let n=!1;e<0&&(n=!0,e=0-e),e=e<0?0:e;let r=Math.floor(e%60),i=Math.floor(e/60%60),a=Math.floor(e/3600),o=Math.floor(t/60%60),s=Math.floor(t/3600);return(isNaN(e)||e===1/0)&&(a=i=r=`0`),a=a>0||s>0?a+`:`:``,i=((a||o>=10)&&i<10?`0`+i:i)+`:`,r=r<10?`0`+r:r,(n?`-`:``)+a+i+r}Object.freeze({length:0,start(e){let t=e>>>0;if(t>=this.length)throw new DOMException(`Failed to execute 'start' on 'TimeRanges': The index provided (${t}) is greater than or equal to the maximum bound (${this.length}).`);return 0},end(e){let t=e>>>0;if(t>=this.length)throw new DOMException(`Failed to execute 'end' on 'TimeRanges': The index provided (${t}) is greater than or equal to the maximum bound (${this.length}).`);return 0}});var _t=class{addEventListener(){}removeEventListener(){}dispatchEvent(){return!0}},vt=class extends _t{},yt=class extends vt{constructor(){super(...arguments),this.role=null}},bt=class{observe(){}unobserve(){}disconnect(){}},xt={createElement:function(){return new St.HTMLElement},createElementNS:function(){return new St.HTMLElement},addEventListener(){},removeEventListener(){},dispatchEvent(e){return!1}},St={ResizeObserver:bt,document:xt,Node:vt,Element:yt,HTMLElement:class extends yt{constructor(){super(...arguments),this.innerHTML=``}get content(){return new St.DocumentFragment}},DocumentFragment:class extends _t{},customElements:{get:function(){},define:function(){},whenDefined:function(){}},localStorage:{getItem(e){return null},setItem(e,t){},removeItem(e){}},CustomEvent:function(){},getComputedStyle:function(){},navigator:{languages:[],get userAgent(){return``}},matchMedia(e){return{matches:!1,media:e}},DOMParser:class{parseFromString(e,t){return{body:{textContent:e}}}}},Ct=`global`in globalThis&&(globalThis==null?void 0:globalThis.global)===globalThis||typeof window>`u`||window.customElements===void 0,wt=Object.keys(St).every(e=>e in globalThis),M=Ct&&!wt?St:globalThis,Tt=Ct&&!wt?xt:globalThis.document,Et=new WeakMap,Dt=e=>{let t=Et.get(e);return t||Et.set(e,t=new Set),t},Ot=new M.ResizeObserver(e=>{for(let t of e)for(let e of Dt(t.target))e(t)});function kt(e,t){Dt(e).add(t),Ot.observe(e)}function At(e,t){let n=Dt(e);n.delete(t),n.size||Ot.unobserve(e)}function jt(e){let t={};for(let n of e)t[n.name]=n.value;return t}function Mt(e){return Nt(e)??Rt(e,`media-controller`)}function Nt(e){let{MEDIA_CONTROLLER:t}=O,n=e.getAttribute(t);if(n)return Bt(e)?.getElementById(n)}var Pt=(e,t,n=`.value`)=>{let r=e.querySelector(n);r&&(r.textContent=t)},Ft=(e,t)=>{let n=`slot[name="${t}"]`,r=e.shadowRoot.querySelector(n);return r?r.children:[]},It=(e,t)=>Ft(e,t)[0],Lt=(e,t)=>!e||!t?!1:e?.contains(t)?!0:Lt(e,t.getRootNode().host),Rt=(e,t)=>e?e.closest(t)||Rt(e.getRootNode().host,t):null;function zt(e=document){let t=e?.activeElement;return t?zt(t.shadowRoot)??t:null}function Bt(e){let t=(e?.getRootNode)?.call(e);return t instanceof ShadowRoot||t instanceof Document?t:null}function Vt(e,{depth:t=3,checkOpacity:n=!0,checkVisibilityCSS:r=!0}={}){if(e.checkVisibility)return e.checkVisibility({checkOpacity:n,checkVisibilityCSS:r});let i=e;for(;i&&t>0;){let e=getComputedStyle(i);if(n&&e.opacity===`0`||r&&e.visibility===`hidden`||e.display===`none`)return!1;i=i.parentElement,t--}return!0}function Ht(e,t,n,r){let i=r.x-n.x,a=r.y-n.y,o=i*i+a*a;if(o===0)return 0;let s=((e-n.x)*i+(t-n.y)*a)/o;return Math.max(0,Math.min(1,s))}function N(e,t){return Ut(e,e=>e===t)||Wt(e,t)}function Ut(e,t){let n;for(n of e.querySelectorAll(`style:not([media])`)??[]){let e;try{e=n.sheet?.cssRules}catch{continue}for(let n of e??[])if(t(n.selectorText))return n}}function Wt(e,t){let n=e.querySelectorAll(`style:not([media])`)??[],r=n?.[n.length-1];if(!r?.sheet)return console.warn(`Media Chrome: No style sheet found on style tag of`,e),{style:{setProperty:()=>{},removeProperty:()=>``,getPropertyValue:()=>``}};let i=r?.sheet.insertRule(`${t}{}`,r.sheet.cssRules.length);return r.sheet.cssRules?.[i]}function P(e,t,n=NaN){let r=e.getAttribute(t);return r==null?n:+r}function F(e,t,n){let r=+n;n==null||Number.isNaN(r)?e.hasAttribute(t)&&e.removeAttribute(t):P(e,t,void 0)!==r&&e.setAttribute(t,`${r}`)}function I(e,t){return e.hasAttribute(t)}function L(e,t,n){n==null?e.hasAttribute(t)&&e.removeAttribute(t):I(e,t)!=n&&e.toggleAttribute(t,n)}function R(e,t,n=null){return e.getAttribute(t)??n}function z(e,t,n){if(n==null){e.hasAttribute(t)&&e.removeAttribute(t);return}let r=`${n}`;R(e,t,void 0)!==r&&e.setAttribute(t,r)}var Gt=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},Kt=(e,t,n)=>(Gt(e,t,`read from private field`),n?n.call(e):t.get(e)),qt=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},Jt=(e,t,n,r)=>(Gt(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),Yt,Xt=class extends M.HTMLElement{constructor(){if(super(),qt(this,Yt,void 0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=jt(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[O.MEDIA_CONTROLLER,k.MEDIA_PAUSED]}attributeChangedCallback(e,t,n){var r,i,a,o;e===O.MEDIA_CONTROLLER&&(t&&((i=(r=Kt(this,Yt))?.unassociateElement)==null||i.call(r,this),Jt(this,Yt,null)),n&&this.isConnected&&(Jt(this,Yt,this.getRootNode()?.getElementById(n)),(o=(a=Kt(this,Yt))?.associateElement)==null||o.call(a,this)))}connectedCallback(){var e,t;this.tabIndex=-1,this.setAttribute(`aria-hidden`,`true`),Jt(this,Yt,Zt(this)),this.getAttribute(O.MEDIA_CONTROLLER)&&((t=(e=Kt(this,Yt))?.associateElement)==null||t.call(e,this)),Kt(this,Yt)&&(Kt(this,Yt).addEventListener(`pointerdown`,this),Kt(this,Yt).addEventListener(`click`,this),Kt(this,Yt).hasAttribute(`tabindex`)||(Kt(this,Yt).tabIndex=0))}disconnectedCallback(){var e,t,n,r;this.getAttribute(O.MEDIA_CONTROLLER)&&((t=(e=Kt(this,Yt))?.unassociateElement)==null||t.call(e,this)),(n=Kt(this,Yt))==null||n.removeEventListener(`pointerdown`,this),(r=Kt(this,Yt))==null||r.removeEventListener(`click`,this),Jt(this,Yt,null)}handleEvent(e){let t=e.composedPath()?.[0];if([`video`,`media-controller`].includes(t?.localName)){if(e.type===`pointerdown`)this._pointerType=e.pointerType;else if(e.type===`click`){let{clientX:t,clientY:n}=e,{left:r,top:i,width:a,height:o}=this.getBoundingClientRect(),s=t-r,c=n-i;if(s<0||c<0||s>a||c>o||a===0&&o===0)return;let l=this._pointerType||`mouse`;if(this._pointerType=void 0,l===Qe.TOUCH){this.handleTap(e);return}if(l===Qe.MOUSE||l===Qe.PEN){this.handleMouseClick(e);return}}}}get mediaPaused(){return I(this,k.MEDIA_PAUSED)}set mediaPaused(e){L(this,k.MEDIA_PAUSED,e)}handleTap(e){}handleMouseClick(e){let t=this.mediaPaused?D.MEDIA_PLAY_REQUEST:D.MEDIA_PAUSE_REQUEST;this.dispatchEvent(new M.CustomEvent(t,{composed:!0,bubbles:!0}))}};Yt=new WeakMap,Xt.shadowRootOptions={mode:`open`},Xt.getTemplateHTML=function(e){return`
    <style>
      :host {
        display: var(--media-control-display, var(--media-gesture-receiver-display, inline-block));
        box-sizing: border-box;
      }
    </style>
  `};function Zt(e){let t=e.getAttribute(O.MEDIA_CONTROLLER);return t?e.getRootNode()?.getElementById(t):Rt(e,`media-controller`)}M.customElements.get(`media-gesture-receiver`)||M.customElements.define(`media-gesture-receiver`,Xt);var Qt=Xt,$t=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},B=(e,t,n)=>($t(e,t,`read from private field`),n?n.call(e):t.get(e)),en=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},tn=(e,t,n,r)=>($t(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),nn=(e,t,n)=>($t(e,t,`access private method`),n),rn,an,on,sn,cn,ln,un,dn,fn,pn,mn,hn,gn,_n,vn,yn,bn,xn,Sn,Cn,V={AUDIO:`audio`,AUTOHIDE:`autohide`,BREAKPOINTS:`breakpoints`,GESTURES_DISABLED:`gesturesdisabled`,KEYBOARD_CONTROL:`keyboardcontrol`,NO_AUTOHIDE:`noautohide`,USER_INACTIVE:`userinactive`,AUTOHIDE_OVER_CONTROLS:`autohideovercontrols`},wn=Object.values(k),Tn=`sm:384 md:576 lg:768 xl:960`;function En(e){Dn(e.target,e.contentRect.width)}function Dn(e,t){if(!e.isConnected)return;let n=On(e.getAttribute(V.BREAKPOINTS)??Tn),r=kn(n,t),i=!1;if(Object.keys(n).forEach(t=>{r.includes(t)?e.hasAttribute(`breakpoint${t}`)||(e.setAttribute(`breakpoint${t}`,``),i=!0):e.hasAttribute(`breakpoint${t}`)&&(e.removeAttribute(`breakpoint${t}`),i=!0)}),i){let t=new CustomEvent(Ye.BREAKPOINTS_CHANGE,{detail:r});e.dispatchEvent(t)}e.breakpointsComputed||(e.breakpointsComputed=!0,e.dispatchEvent(new CustomEvent(Ye.BREAKPOINTS_COMPUTED,{bubbles:!0,composed:!0})))}function On(e){let t=e.split(/\s+/);return Object.fromEntries(t.map(e=>e.split(`:`)))}function kn(e,t){return Object.keys(e).filter(n=>t>=parseInt(e[n]))}var An=class extends M.HTMLElement{constructor(){if(super(),en(this,fn),en(this,mn),en(this,gn),en(this,vn),en(this,bn),en(this,rn,void 0),en(this,an,0),en(this,on,null),en(this,sn,null),en(this,cn,void 0),this.breakpointsComputed=!1,en(this,ln,e=>{let t=this.media;for(let n of e){if(n.type!==`childList`)continue;let e=n.removedNodes;for(let r of e){if(r.slot!=`media`||n.target!=this)continue;let e=n.previousSibling&&n.previousSibling.previousElementSibling;if(!e||!t)this.mediaUnsetCallback(r);else{let t=e.slot!==`media`;for(;(e=e.previousSibling)!==null;)e.slot==`media`&&(t=!1);t&&this.mediaUnsetCallback(r)}}if(t)for(let e of n.addedNodes)e===t&&this.handleMediaUpdated(t)}}),en(this,un,!1),en(this,dn,e=>{B(this,un)||(setTimeout(()=>{En(e),tn(this,un,!1)},0),tn(this,un,!0))}),en(this,Sn,void 0),en(this,Cn,()=>{B(this,Sn).assignedElements({flatten:!0}).length?this.handleMediaUpdated(this.media):B(this,on)&&this.mediaUnsetCallback(B(this,on))}),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=jt(this.attributes),t=this.constructor.getTemplateHTML(e);this.shadowRoot.setHTMLUnsafe?this.shadowRoot.setHTMLUnsafe(t):this.shadowRoot.innerHTML=t}tn(this,rn,new MutationObserver(B(this,ln)))}static get observedAttributes(){return[V.AUTOHIDE,V.GESTURES_DISABLED].concat(wn).filter(e=>![k.MEDIA_RENDITION_LIST,k.MEDIA_AUDIO_TRACK_LIST,k.MEDIA_CHAPTERS_CUES,k.MEDIA_WIDTH,k.MEDIA_HEIGHT,k.MEDIA_ERROR,k.MEDIA_ERROR_MESSAGE].includes(e))}attributeChangedCallback(e,t,n){e.toLowerCase()==V.AUTOHIDE&&(this.autohide=n)}get media(){let e=this.querySelector(`:scope > [slot=media]`);return e?.nodeName==`SLOT`&&(e=e.assignedElements({flatten:!0})[0]),e}async handleMediaUpdated(e){e&&(tn(this,on,e),e.localName.includes(`-`)&&await M.customElements.whenDefined(e.localName),this.mediaSetCallback(e))}connectedCallback(){var e;B(this,rn).observe(this,{childList:!0,subtree:!0}),kt(this,B(this,dn));let t=this.getAttribute(V.AUDIO)==null?C(`video player`):C(`audio player`);this.setAttribute(`role`,`region`),this.setAttribute(`aria-label`,t),this.handleMediaUpdated(this.media),this.setAttribute(V.USER_INACTIVE,``),Dn(this,this.getBoundingClientRect().width);let n=this.querySelector(`:scope > slot[slot=media]`);n&&(tn(this,Sn,n),B(this,Sn).addEventListener(`slotchange`,B(this,Cn))),this.addEventListener(`pointerdown`,this),this.addEventListener(`pointermove`,this),this.addEventListener(`pointerup`,this),this.addEventListener(`mouseleave`,this),this.addEventListener(`keyup`,this),(e=M.window)==null||e.addEventListener(`mouseup`,this)}disconnectedCallback(){var e;At(this,B(this,dn)),clearTimeout(B(this,sn)),B(this,rn).disconnect(),this.media&&this.mediaUnsetCallback(this.media),(e=M.window)==null||e.removeEventListener(`mouseup`,this),this.removeEventListener(`pointerdown`,this),this.removeEventListener(`pointermove`,this),this.removeEventListener(`pointerup`,this),this.removeEventListener(`mouseleave`,this),this.removeEventListener(`keyup`,this),B(this,Sn)&&(B(this,Sn).removeEventListener(`slotchange`,B(this,Cn)),tn(this,Sn,null)),tn(this,un,!1)}mediaSetCallback(e){}mediaUnsetCallback(e){tn(this,on,null)}handleEvent(e){switch(e.type){case`pointerdown`:tn(this,an,e.timeStamp);break;case`pointermove`:nn(this,fn,pn).call(this,e);break;case`pointerup`:nn(this,mn,hn).call(this,e);break;case`mouseleave`:nn(this,gn,_n).call(this);break;case`mouseup`:this.removeAttribute(V.KEYBOARD_CONTROL);break;case`keyup`:nn(this,bn,xn).call(this),this.setAttribute(V.KEYBOARD_CONTROL,``)}}set autohide(e){let t=Number(e);tn(this,cn,isNaN(t)?0:t)}get autohide(){return(B(this,cn)===void 0?2:B(this,cn)).toString()}get breakpoints(){return R(this,V.BREAKPOINTS)}set breakpoints(e){z(this,V.BREAKPOINTS,e)}get audio(){return I(this,V.AUDIO)}set audio(e){L(this,V.AUDIO,e)}get gesturesDisabled(){return I(this,V.GESTURES_DISABLED)}set gesturesDisabled(e){L(this,V.GESTURES_DISABLED,e)}get keyboardControl(){return I(this,V.KEYBOARD_CONTROL)}set keyboardControl(e){L(this,V.KEYBOARD_CONTROL,e)}get noAutohide(){return I(this,V.NO_AUTOHIDE)}set noAutohide(e){L(this,V.NO_AUTOHIDE,e)}get autohideOverControls(){return I(this,V.AUTOHIDE_OVER_CONTROLS)}set autohideOverControls(e){L(this,V.AUTOHIDE_OVER_CONTROLS,e)}get userInteractive(){return I(this,V.USER_INACTIVE)}set userInteractive(e){L(this,V.USER_INACTIVE,e)}};rn=new WeakMap,an=new WeakMap,on=new WeakMap,sn=new WeakMap,cn=new WeakMap,ln=new WeakMap,un=new WeakMap,dn=new WeakMap,fn=new WeakSet,pn=function(e){if(e.pointerType!==`mouse`&&e.timeStamp-B(this,an)<250)return;nn(this,vn,yn).call(this),clearTimeout(B(this,sn));let t=this.hasAttribute(V.AUTOHIDE_OVER_CONTROLS);([this,this.media].includes(e.target)||t)&&nn(this,bn,xn).call(this)},mn=new WeakSet,hn=function(e){if(e.pointerType===`touch`){let t=!this.hasAttribute(V.USER_INACTIVE);[this,this.media].includes(e.target)&&t?nn(this,gn,_n).call(this):nn(this,bn,xn).call(this)}else e.composedPath().some(e=>[`media-play-button`,`media-fullscreen-button`].includes(e?.localName))&&nn(this,bn,xn).call(this)},gn=new WeakSet,_n=function(){if(B(this,cn)<0||this.hasAttribute(V.USER_INACTIVE))return;this.setAttribute(V.USER_INACTIVE,``);let e=new M.CustomEvent(Ye.USER_INACTIVE_CHANGE,{composed:!0,bubbles:!0,detail:!0});this.dispatchEvent(e)},vn=new WeakSet,yn=function(){if(!this.hasAttribute(V.USER_INACTIVE))return;this.removeAttribute(V.USER_INACTIVE);let e=new M.CustomEvent(Ye.USER_INACTIVE_CHANGE,{composed:!0,bubbles:!0,detail:!1});this.dispatchEvent(e)},bn=new WeakSet,xn=function(){nn(this,vn,yn).call(this),clearTimeout(B(this,sn));let e=parseInt(this.autohide);e<0||tn(this,sn,setTimeout(()=>{nn(this,gn,_n).call(this)},e*1e3))},Sn=new WeakMap,Cn=new WeakMap,An.shadowRootOptions={mode:`open`},An.getTemplateHTML=function(e){return`
    <style>
      
      :host([${k.MEDIA_IS_FULLSCREEN}]) ::slotted([slot=media]) {
        outline: none;
      }

      :host {
        box-sizing: border-box;
        position: relative;
        display: inline-block;
        line-height: 0;
        background-color: var(--media-background-color, #000);
        overflow: hidden;
      }

      :host(:not([${V.AUDIO}])) [part~=layer]:not([part~=media-layer]) {
        position: absolute;
        top: 0;
        left: 0;
        bottom: 0;
        right: 0;
        display: flex;
        flex-flow: column nowrap;
        align-items: start;
        pointer-events: none;
        background: none;
      }

      slot[name=media] {
        display: var(--media-slot-display, contents);
      }

      
      :host([${V.AUDIO}]) slot[name=media] {
        display: var(--media-slot-display, none);
      }

      
      :host([${V.AUDIO}]) [part~=layer][part~=gesture-layer] {
        height: 0;
        display: block;
      }

      
      :host(:not([${V.AUDIO}])[${V.GESTURES_DISABLED}]) ::slotted([slot=gestures-chrome]),
          :host(:not([${V.AUDIO}])[${V.GESTURES_DISABLED}]) media-gesture-receiver[slot=gestures-chrome] {
        display: none;
      }

      
      ::slotted(:not([slot=media]):not([slot=poster]):not(media-loading-indicator):not([role=dialog]):not([hidden])) {
        pointer-events: auto;
      }

      :host(:not([${V.AUDIO}])) *[part~=layer][part~=centered-layer] {
        align-items: center;
        justify-content: center;
      }

      :host(:not([${V.AUDIO}])) ::slotted(media-gesture-receiver[slot=gestures-chrome]),
      :host(:not([${V.AUDIO}])) media-gesture-receiver[slot=gestures-chrome] {
        align-self: stretch;
        flex-grow: 1;
      }

      slot[name=middle-chrome] {
        display: inline;
        flex-grow: 1;
        pointer-events: none;
        background: none;
      }

      
      ::slotted([slot=media]),
      ::slotted([slot=poster]) {
        width: 100%;
        height: 100%;
      }

      
      :host(:not([${V.AUDIO}])) .spacer {
        flex-grow: 1;
      }

      
      :host(:-webkit-full-screen) {
        
        width: 100% !important;
        height: 100% !important;
      }

      
      ::slotted(:not([slot=media]):not([slot=poster]):not([${V.NO_AUTOHIDE}]):not([hidden]):not([role=dialog])) {
        opacity: 1;
        transition: var(--media-control-transition-in, opacity 0.25s);
      }

      
      :host([${V.USER_INACTIVE}]:not([${k.MEDIA_PAUSED}]):not([${k.MEDIA_IS_AIRPLAYING}]):not([${k.MEDIA_IS_CASTING}]):not([${V.AUDIO}])) ::slotted(:not([slot=media]):not([slot=poster]):not([${V.NO_AUTOHIDE}]):not([role=dialog])) {
        opacity: 0;
        transition: var(--media-control-transition-out, opacity 1s);
      }

      :host([${V.USER_INACTIVE}]:not([${V.NO_AUTOHIDE}]):not([${k.MEDIA_PAUSED}]):not([${k.MEDIA_IS_CASTING}]):not([${V.AUDIO}])) ::slotted([slot=media]) {
        cursor: none;
      }

      :host([${V.USER_INACTIVE}][${V.AUTOHIDE_OVER_CONTROLS}]:not([${V.NO_AUTOHIDE}]):not([${k.MEDIA_PAUSED}]):not([${k.MEDIA_IS_CASTING}]):not([${V.AUDIO}])) * {
        --media-cursor: none;
        cursor: none;
      }


      ::slotted(media-control-bar)  {
        align-self: stretch;
      }

      
      
      :host(:not([${V.AUDIO}])[${k.MEDIA_HAS_PLAYED}]) slot[name=poster],
      :host(:not([${V.AUDIO}])[${k.MEDIA_STREAM_TYPE}="${et.ON_DEMAND}"][${k.MEDIA_HAS_SEEKED}]) slot[name=poster] {
        display: none;
      }

      ::slotted([role=dialog]) {
        width: 100%;
        height: 100%;
        align-self: center;
      }

      ::slotted([role=menu]) {
        align-self: end;
      }
    </style>

    <slot name="media" part="layer media-layer"></slot>
    <slot name="poster" part="layer poster-layer"></slot>
    <slot name="gestures-chrome" part="layer gesture-layer">
      <media-gesture-receiver slot="gestures-chrome">
        <template shadowrootmode="${Qt.shadowRootOptions.mode}">
          ${Qt.getTemplateHTML({})}
        </template>
      </media-gesture-receiver>
    </slot>
    <span part="layer vertical-layer">
      <slot name="top-chrome" part="top chrome"></slot>
      <slot name="middle-chrome" part="middle chrome"></slot>
      <slot name="centered-chrome" part="layer centered-layer center centered chrome"></slot>
      
      <slot part="bottom chrome"></slot>
    </span>
    <slot name="dialog" part="layer dialog-layer"></slot>
  `},M.customElements.get(`media-container`)||M.customElements.define(`media-container`,An);var jn=An,Mn=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},Nn=(e,t,n)=>(Mn(e,t,`read from private field`),n?n.call(e):t.get(e)),Pn=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},Fn=(e,t,n,r)=>(Mn(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),In=(e,t,n)=>(Mn(e,t,`access private method`),n),Ln,Rn,zn,Bn,Vn,Hn,Un,Wn,Gn,Kn,qn,Jn,Yn,Xn,Zn,Qn={OPEN:`open`,ANCHOR:`anchor`},$n=class extends M.HTMLElement{constructor(){super(),Pn(this,Bn),Pn(this,Hn),Pn(this,Wn),Pn(this,Kn),Pn(this,Jn),Pn(this,Xn),Pn(this,Ln,!1),Pn(this,Rn,null),Pn(this,zn,null)}static get observedAttributes(){return[Qn.OPEN,Qn.ANCHOR]}get open(){return I(this,Qn.OPEN)}set open(e){L(this,Qn.OPEN,e)}handleEvent(e){switch(e.type){case`invoke`:In(this,Kn,qn).call(this,e);break;case`focusout`:In(this,Jn,Yn).call(this,e);break;case`keydown`:In(this,Xn,Zn).call(this,e)}}connectedCallback(){In(this,Bn,Vn).call(this),this.role||=`dialog`,this.addEventListener(`invoke`,this),this.addEventListener(`focusout`,this),this.addEventListener(`keydown`,this)}disconnectedCallback(){this.removeEventListener(`invoke`,this),this.removeEventListener(`focusout`,this),this.removeEventListener(`keydown`,this)}attributeChangedCallback(e,t,n){In(this,Bn,Vn).call(this),e===Qn.OPEN&&n!==t&&(this.open?In(this,Hn,Un).call(this):In(this,Wn,Gn).call(this))}focus(){Fn(this,Rn,zt());let e=!this.dispatchEvent(new Event(`focus`,{composed:!0,cancelable:!0})),t=!this.dispatchEvent(new Event(`focusin`,{composed:!0,bubbles:!0,cancelable:!0}));e||t||this.querySelector(`[autofocus], [tabindex]:not([tabindex="-1"]), [role="menu"]`)?.focus()}get keysUsed(){return[`Escape`,`Tab`]}};Ln=new WeakMap,Rn=new WeakMap,zn=new WeakMap,Bn=new WeakSet,Vn=function(){if(!Nn(this,Ln)&&(Fn(this,Ln,!0),!this.shadowRoot)){this.attachShadow(this.constructor.shadowRootOptions);let e=jt(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e),queueMicrotask(()=>{let{style:e}=N(this.shadowRoot,`:host`);e.setProperty(`transition`,`display .15s, visibility .15s, opacity .15s ease-in, transform .15s ease-in`)})}},Hn=new WeakSet,Un=function(){var e;(e=Nn(this,zn))==null||e.setAttribute(`aria-expanded`,`true`),this.dispatchEvent(new Event(`open`,{composed:!0,bubbles:!0})),this.addEventListener(`transitionend`,()=>this.focus(),{once:!0})},Wn=new WeakSet,Gn=function(){var e;(e=Nn(this,zn))==null||e.setAttribute(`aria-expanded`,`false`),this.dispatchEvent(new Event(`close`,{composed:!0,bubbles:!0}))},Kn=new WeakSet,qn=function(e){Fn(this,zn,e.relatedTarget),Lt(this,e.relatedTarget)||(this.open=!this.open)},Jn=new WeakSet,Yn=function(e){var t;Lt(this,e.relatedTarget)||((t=Nn(this,Rn))==null||t.focus(),Nn(this,zn)&&Nn(this,zn)!==e.relatedTarget&&this.open&&(this.open=!1))},Xn=new WeakSet,Zn=function(e){var t,n,r,i,a;let{key:o,ctrlKey:s,altKey:c,metaKey:l}=e;s||c||l||this.keysUsed.includes(o)&&(e.preventDefault(),e.stopPropagation(),o===`Tab`?(e.shiftKey?(n=(t=this.previousElementSibling)?.focus)==null||n.call(t):(i=(r=this.nextElementSibling)?.focus)==null||i.call(r),this.blur()):o===`Escape`&&((a=Nn(this,Rn))==null||a.focus(),this.open=!1))},$n.shadowRootOptions={mode:`open`},$n.getTemplateHTML=function(e){return`
    <style>
      :host {
        font: var(--media-font,
          var(--media-font-weight, normal)
          var(--media-font-size, 14px) /
          var(--media-text-content-height, var(--media-control-height, 24px))
          var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        display: var(--media-dialog-display, inline-flex);
        justify-content: center;
        align-items: center;
        
        transition-behavior: allow-discrete;
        visibility: hidden;
        opacity: 0;
        transform: translateY(2px) scale(.99);
        pointer-events: none;
      }

      :host([open]) {
        transition: display .2s, visibility 0s, opacity .2s ease-out, transform .15s ease-out;
        visibility: visible;
        opacity: 1;
        transform: translateY(0) scale(1);
        pointer-events: auto;
      }

      #content {
        display: flex;
        position: relative;
        box-sizing: border-box;
        width: min(320px, 100%);
        word-wrap: break-word;
        max-height: 100%;
        overflow: auto;
        text-align: center;
        line-height: 1.4;
      }
    </style>
    ${this.getSlotTemplateHTML(e)}
  `},$n.getSlotTemplateHTML=function(e){return`
    <slot id="content"></slot>
  `},M.customElements.get(`media-chrome-dialog`)||M.customElements.define(`media-chrome-dialog`,$n);var er=$n,tr=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},nr=(e,t,n)=>(tr(e,t,`read from private field`),n?n.call(e):t.get(e)),rr=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},ir,ar,or={HOTKEYS:`hotkeys`},sr=[{keys:[{key:` `,label:`Space`},{key:`k`}],description:`Toggle Playback`},{keys:[{key:`m`}],description:`Toggle mute`},{keys:[{key:`f`}],description:`Toggle fullscreen`},{keys:[{key:`c`}],description:`Toggle captions or subtitles, if available`},{keys:[{key:`p`}],description:`Toggle Picture in Picture`},{keys:[{key:`ArrowLeft`,label:`←`},{key:`j`}],description:`Seek back 10s`},{keys:[{key:`ArrowRight`,label:`→`},{key:`l`}],description:`Seek forward 10s`},{keys:[{key:`ArrowUp`,label:`↑`}],description:`Turn volume up`},{keys:[{key:`ArrowDown`,label:`↓`}],description:`Turn volume down`},{keys:[{key:`<`,label:`< (SHIFT+,)`}],description:`Decrease playback rate`},{keys:[{key:`>`,label:`> (SHIFT+.)`}],description:`Increase playback rate`},{keys:[{key:`shift+/`,label:`SHIFT+/`}],description:`Show keyboard shortcuts`}];function cr(e){return e===` `?`nospace`:`no${e.toLowerCase()}`}function lr(e){let t=new Set(e?.split(/\s+/));return sr.map(({keys:e,description:n})=>({keys:e.filter(({key:e})=>!t.has(cr(e))),description:n})).filter(({keys:e})=>e.length)}function ur(e){return`
    <h2>Keyboard Shortcuts</h2>
    <table class="shortcuts-table">${lr(e).map(({keys:e,description:t})=>`
        <tr>
          <td>
            <div class="key-combo">${e.map(({key:e,label:t=e},n)=>n>0?`<span class="key-separator">or</span><span class="key">${t}</span>`:`<span class="key">${t}</span>`).join(``)}</div>
          </td>
          <td class="description">${t}</td>
        </tr>
      `).join(``)}</table>
  `}var dr=class extends $n{constructor(){super(...arguments),rr(this,ir,e=>{if(!this.open)return;let t=this.shadowRoot?.querySelector(`#content`);if(!t)return;let n=e.composedPath(),r=n[0]===this||n.includes(this),i=n.includes(t);r&&!i&&(this.open=!1)}),rr(this,ar,e=>{if(!this.open)return;let t=e.shiftKey&&(e.key===`/`||e.key===`?`);e.key!==`Escape`&&!t||e.ctrlKey||e.altKey||e.metaKey||(this.open=!1,e.preventDefault(),e.stopPropagation())})}static get observedAttributes(){return[...super.observedAttributes,or.HOTKEYS]}get hotkeys(){return R(this,or.HOTKEYS)??void 0}set hotkeys(e){z(this,or.HOTKEYS,e)}connectedCallback(){super.connectedCallback(),this.open&&(this.addEventListener(`click`,nr(this,ir)),document.addEventListener(`keydown`,nr(this,ar)))}disconnectedCallback(){this.removeEventListener(`click`,nr(this,ir)),document.removeEventListener(`keydown`,nr(this,ar))}attributeChangedCallback(e,t,n){if(super.attributeChangedCallback(e,t,n),e===`open`)this.open?(this.addEventListener(`click`,nr(this,ir)),document.addEventListener(`keydown`,nr(this,ar))):(this.removeEventListener(`click`,nr(this,ir)),document.removeEventListener(`keydown`,nr(this,ar)));else if(e===or.HOTKEYS&&n!==t){let e=this.shadowRoot?.querySelector(`#content`);e&&(e.innerHTML=ur(n))}}};ir=new WeakMap,ar=new WeakMap,dr.getSlotTemplateHTML=function(e){return`
    <style>
      :host {
        position: fixed;
        top: 0;
        left: 0;
        z-index: 9999;
        background: rgb(20 20 30 / .8);
        backdrop-filter: blur(10px);
      }

      #content {
        display: block;
        width: clamp(400px, 40vw, 700px);
        max-width: 90vw;
        text-align: left;
      }

      h2 {
        margin: 0 0 1.5rem 0;
        font-size: 1.5rem;
        font-weight: 500;
        text-align: center;
      }

      .shortcuts-table {
        width: 100%;
        border-collapse: collapse;
      }

      .shortcuts-table tr {
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      }

      .shortcuts-table tr:last-child {
        border-bottom: none;
      }

      .shortcuts-table td {
        padding: 0.75rem 0.5rem;
      }

      .shortcuts-table td:first-child {
        text-align: right;
        padding-right: 1rem;
        width: 40%;
        min-width: 120px;
      }

      .shortcuts-table td:last-child {
        padding-left: 1rem;
      }

      .key {
        display: inline-block;
        background: rgba(255, 255, 255, 0.15);
        border: 1px solid rgba(255, 255, 255, 0.2);
        border-radius: 4px;
        padding: 0.25rem 0.5rem;
        font-family: 'Courier New', monospace;
        font-size: 0.9rem;
        font-weight: 500;
        min-width: 1.5rem;
        text-align: center;
        margin: 0 0.2rem;
      }

      .description {
        color: rgba(255, 255, 255, 0.9);
        font-size: 0.95rem;
      }

      .key-combo {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 0.3rem;
      }

      .key-separator {
        color: rgba(255, 255, 255, 0.5);
        font-size: 0.9rem;
      }
    </style>
    <slot id="content">
      ${ur(e[or.HOTKEYS])}
    </slot>
  `},M.customElements.get(`media-keyboard-shortcuts-dialog`)||M.customElements.define(`media-keyboard-shortcuts-dialog`,dr);var fr=dr,pr=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},mr=(e,t,n)=>(pr(e,t,`read from private field`),n?n.call(e):t.get(e)),hr=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},gr=(e,t,n,r)=>(pr(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),_r,vr,yr,br,xr,Sr,Cr=class{constructor(e,t,{defaultValue:n}={defaultValue:void 0}){hr(this,xr),hr(this,_r,void 0),hr(this,vr,void 0),hr(this,yr,void 0),hr(this,br,new Set),gr(this,_r,e),gr(this,vr,t),gr(this,yr,new Set(n))}[Symbol.iterator](){return mr(this,xr,Sr).values()}get length(){return mr(this,xr,Sr).size}get value(){return[...mr(this,xr,Sr)].join(` `)??``}set value(e){e!==this.value&&(gr(this,br,new Set),this.add(...e?.split(` `)??[]))}toString(){return this.value}item(e){return[...mr(this,xr,Sr)][e]}values(){return mr(this,xr,Sr).values()}forEach(e,t){mr(this,xr,Sr).forEach(e,t)}add(...e){var t;e.forEach(e=>mr(this,br).add(e)),this.value===``&&!mr(this,_r)?.hasAttribute(`${mr(this,vr)}`)||(t=mr(this,_r))==null||t.setAttribute(`${mr(this,vr)}`,`${this.value}`)}remove(...e){var t;e.forEach(e=>mr(this,br).delete(e)),(t=mr(this,_r))==null||t.setAttribute(`${mr(this,vr)}`,`${this.value}`)}contains(e){return mr(this,xr,Sr).has(e)}toggle(e,t){return t===void 0?this.contains(e)?(this.remove(e),!1):(this.add(e),!0):t?(this.add(e),!0):(this.remove(e),!1)}replace(e,t){return this.remove(e),this.add(t),e===t}};_r=new WeakMap,vr=new WeakMap,yr=new WeakMap,br=new WeakMap,xr=new WeakSet,Sr=function(){return mr(this,br).size?mr(this,br):mr(this,yr)};var wr=(e=``)=>e.split(/\s+/),Tr=(e=``)=>{let[t,n,r]=e.split(`:`),i=r===void 0?void 0:decodeURIComponent(r);return{kind:t===`cc`?A.CAPTIONS:A.SUBTITLES,language:n,label:i}},Er=(e=``,t={})=>wr(e).map(e=>{let n=Tr(e);return{...t,...n}}),Dr=e=>e?Array.isArray(e)?e.map(e=>typeof e==`string`?Tr(e):e):typeof e==`string`?Er(e):[e]:[],Or=({kind:e,label:t,language:n}={kind:`subtitles`})=>`${e===`captions`?`cc`:`sb`}:${n}:${encodeURIComponent(t??``)}`,kr=(e=[])=>Array.prototype.map.call(e,Or).join(` `),Ar=(e,t)=>n=>n[e]===t,jr=e=>{let t=Object.entries(e).map(([e,t])=>Ar(e,t));return e=>t.every(t=>t(e))},Mr=(e,t=[],n=[])=>{let r=Dr(n).map(jr);Array.from(t).filter(e=>r.some(t=>t(e))).forEach(t=>{t.mode=e})},Nr=(e,t=()=>!0)=>{if(!e?.textTracks)return[];let n=typeof t==`function`?t:jr(t);return Array.from(e.textTracks).filter(n)},Pr=e=>!!e.mediaSubtitlesShowing?.length||e.hasAttribute(k.MEDIA_SUBTITLES_SHOWING),Fr=e=>{let{media:t,fullscreenElement:n}=e;try{let e=n&&`requestFullscreen`in n?`requestFullscreen`:n&&`webkitRequestFullScreen`in n?`webkitRequestFullScreen`:void 0;if(e){let t=n[e]?.call(n);if(t instanceof Promise)return t.catch(()=>{})}else t?.webkitEnterFullscreen?t.webkitEnterFullscreen():t?.requestFullscreen&&t.requestFullscreen()}catch(e){console.error(e)}},Ir=`exitFullscreen`in Tt?`exitFullscreen`:`webkitExitFullscreen`in Tt?`webkitExitFullscreen`:`webkitCancelFullScreen`in Tt?`webkitCancelFullScreen`:void 0,Lr=e=>{let{documentElement:t}=e;if(Ir){let e=(t?.[Ir])?.call(t);if(e instanceof Promise)return e.catch(()=>{})}},Rr=`fullscreenElement`in Tt?`fullscreenElement`:`webkitFullscreenElement`in Tt?`webkitFullscreenElement`:void 0,zr=e=>{let{documentElement:t,media:n}=e,r=t?.[Rr];return!r&&`webkitDisplayingFullscreen`in n&&`webkitPresentationMode`in n&&n.webkitDisplayingFullscreen&&n.webkitPresentationMode===tt.FULLSCREEN?n:r},Br=e=>{let{media:t,documentElement:n,fullscreenElement:r=t}=e;if(!t||!n)return!1;let i=zr(e);if(!i)return!1;if(i===r||i===t)return!0;if(i.localName.includes(`-`)){let e=i.shadowRoot;if(!(Rr in e))return Lt(i,r);for(;e?.[Rr];){if(e[Rr]===r)return!0;e=e[Rr]?.shadowRoot}}return!1},Vr=`fullscreenEnabled`in Tt?`fullscreenEnabled`:`webkitFullscreenEnabled`in Tt?`webkitFullscreenEnabled`:void 0,Hr=e=>{let{documentElement:t,media:n}=e;return!!t?.[Vr]||n&&`webkitSupportsFullscreen`in n},Ur,Wr=()=>{var e;return Ur||(Ur=((e=Tt)?.createElement)?.call(e,`video`),Ur)},Gr=async(e=Wr())=>{if(!e)return!1;let t=e.volume;e.volume=t/2+.1;let n=new AbortController,r=await Promise.race([Kr(e,n.signal),qr(e,t)]);return n.abort(),r},Kr=(e,t)=>new Promise(n=>{e.addEventListener(`volumechange`,()=>n(!0),{signal:t})}),qr=async(e,t)=>{for(let n=0;n<10;n++){if(e.volume===t)return!1;await ut(10)}return e.volume!==t},Jr=/.*Version\/.*Safari\/.*/.test(M.navigator.userAgent),Yr=(e=Wr())=>M.matchMedia(`(display-mode: standalone)`).matches&&Jr?!1:typeof e?.requestPictureInPicture==`function`,Xr=(e=Wr())=>Hr({documentElement:Tt,media:e}),Zr=Xr(),Qr=Yr(),$r=!!M.WebKitPlaybackTargetAvailabilityEvent,ei=!!M.chrome,ti=e=>Nr(e.media,e=>[A.SUBTITLES,A.CAPTIONS].includes(e.kind)).sort((e,t)=>e.kind>=t.kind?1:-1),ni=e=>Nr(e.media,e=>e.mode===Ze.SHOWING&&[A.SUBTITLES,A.CAPTIONS].includes(e.kind)),ri=(e,t)=>{let n=ti(e),r=ni(e),i=!!r.length;if(n.length){if(t===!1||i&&t!==!0)Mr(Ze.DISABLED,n,r);else if(t===!0||!i&&t!==!1){let t=n[0],{options:i}=e;if(!i?.noSubtitlesLangPref){let e=M.localStorage.getItem(`media-chrome-pref-subtitles-lang`),r=e?[e,...M.navigator.languages]:M.navigator.languages,i=n.filter(e=>r.some(t=>e.language.toLowerCase().startsWith(t.split(`-`)[0]))).sort((e,t)=>r.findIndex(t=>e.language.toLowerCase().startsWith(t.split(`-`)[0]))-r.findIndex(e=>t.language.toLowerCase().startsWith(e.split(`-`)[0])));i[0]&&(t=i[0])}let{language:a,label:o,kind:s}=t;Mr(Ze.DISABLED,n,r),Mr(Ze.SHOWING,n,[{language:a,label:o,kind:s}])}}},ii=(e,t)=>e===t?!0:e==null||t==null||typeof e!=typeof t?!1:typeof e==`number`&&Number.isNaN(e)&&Number.isNaN(t)?!0:typeof e==`object`?Array.isArray(e)?ai(e,t):Object.entries(e).every(([e,n])=>e in t&&ii(n,t[e])):!1,ai=(e,t)=>{let n=Array.isArray(e),r=Array.isArray(t);return n===r?n||r?e.length===t.length&&e.every((e,n)=>ii(e,t[n])):!0:!1},oi=Object.values(et),si,ci=Gr().then(e=>(si=e,si)),li=async(...e)=>{await Promise.all(e.filter(e=>e).map(async e=>{if(!(`localName`in e&&e instanceof M.HTMLElement))return;let t=e.localName;if(!t.includes(`-`))return;let n=M.customElements.get(t);n&&e instanceof n||(await M.customElements.whenDefined(t),M.customElements.upgrade(e))}))},ui=new M.DOMParser,di=e=>e&&(ui.parseFromString(e,`text/html`).body.textContent||e),fi={mediaError:{get(e,t){let{media:n}=e;if(t?.type!==`playing`)return n?.error},mediaEvents:[`emptied`,`error`,`playing`]},mediaErrorCode:{get(e,t){let{media:n}=e;if(t?.type!==`playing`)return n?.error?.code},mediaEvents:[`emptied`,`error`,`playing`]},mediaErrorMessage:{get(e,t){let{media:n}=e;if(t?.type!==`playing`)return n?.error?.message??``},mediaEvents:[`emptied`,`error`,`playing`]},mediaWidth:{get(e){let{media:t}=e;return t?.videoWidth??0},mediaEvents:[`resize`]},mediaHeight:{get(e){let{media:t}=e;return t?.videoHeight??0},mediaEvents:[`resize`]},mediaPaused:{get(e){let{media:t}=e;return t?.paused??!0},set(e,t){var n;let{media:r}=t;r&&(e?r.pause():(n=r.play())==null||n.catch(()=>{}))},mediaEvents:[`play`,`playing`,`pause`,`emptied`]},mediaHasPlayed:{get(e,t){let{media:n}=e;return n?t?t.type===`playing`:!n.paused:!1},mediaEvents:[`playing`,`emptied`]},mediaHasSeeked:{get(e,t){let{media:n}=e;return n?t?t.type===`seeking`:!!n.seeking:!1},mediaEvents:[`seeking`,`emptied`]},mediaEnded:{get(e){let{media:t}=e;return t?.ended??!1},mediaEvents:[`seeked`,`ended`,`emptied`]},mediaPlaybackRate:{get(e){let{media:t}=e;return t?.playbackRate??1},set(e,t){let{media:n}=t;n&&Number.isFinite(+e)&&(n.playbackRate=+e)},mediaEvents:[`ratechange`,`loadstart`]},mediaMuted:{get(e){let{media:t}=e;return t?.muted??!1},set(e,t){let{media:n,options:{noMutedPref:r}={}}=t;if(n){n.muted=e;try{let t=M.localStorage.getItem(`media-chrome-pref-muted`)!==null,i=n.hasAttribute(`muted`);if(r){t&&M.localStorage.removeItem(`media-chrome-pref-muted`);return}if(i&&!t)return;M.localStorage.setItem(`media-chrome-pref-muted`,e?`true`:`false`)}catch(e){console.debug(`Error setting muted pref`,e)}}},mediaEvents:[`volumechange`],stateOwnersUpdateHandlers:[(e,t)=>{let{options:{noMutedPref:n}}=t,{media:r}=t;if(!(!r||r.muted||n))try{let n=M.localStorage.getItem(`media-chrome-pref-muted`)===`true`;fi.mediaMuted.set(n,t),e(n)}catch(e){console.debug(`Error getting muted pref`,e)}}]},mediaLoop:{get(e){let{media:t}=e;return t?.loop},set(e,t){let{media:n}=t;n&&(n.loop=e)},mediaEvents:[`medialooprequest`]},mediaVolume:{get(e){let{media:t}=e;return t?.volume??1},set(e,t){let{media:n,options:{noVolumePref:r}={}}=t;if(n){try{e==null?M.localStorage.removeItem(`media-chrome-pref-volume`):!n.hasAttribute(`muted`)&&!r&&M.localStorage.setItem(`media-chrome-pref-volume`,e.toString())}catch(e){console.debug(`Error setting volume pref`,e)}Number.isFinite(+e)&&(n.volume=+e)}},mediaEvents:[`volumechange`],stateOwnersUpdateHandlers:[(e,t)=>{let{options:{noVolumePref:n}}=t;if(!n)try{let{media:n}=t;if(!n)return;let r=M.localStorage.getItem(`media-chrome-pref-volume`);if(r==null)return;fi.mediaVolume.set(+r,t),e(+r)}catch(e){console.debug(`Error getting volume pref`,e)}}]},mediaVolumeLevel:{get(e){let{media:t}=e;return t?.volume===void 0?`high`:t.muted||t.volume===0?`off`:t.volume<.5?`low`:t.volume<.75?`medium`:`high`},mediaEvents:[`volumechange`]},mediaCurrentTime:{get(e){let{media:t}=e;return t?.currentTime??0},set(e,t){let{media:n}=t;n&&lt(e)&&(n.currentTime=e)},mediaEvents:[`timeupdate`,`loadedmetadata`,`seeking`]},mediaDuration:{get(e){let{media:t,options:{defaultDuration:n}={}}=e;return n&&(!t||!t.duration||Number.isNaN(t.duration)||!Number.isFinite(t.duration))?n:Number.isFinite(t?.duration)?t.duration:NaN},mediaEvents:[`durationchange`,`loadedmetadata`,`emptied`]},mediaLoading:{get(e){let{media:t}=e;return t?.readyState<3},mediaEvents:[`waiting`,`playing`,`emptied`]},mediaSeekable:{get(e){let{media:t}=e;if(!t?.seekable?.length)return;let n=t.seekable.start(0),r=t.seekable.end(t.seekable.length-1);if(n||r)return[Number(n.toFixed(3)),Number(r.toFixed(3))]},mediaEvents:[`loadedmetadata`,`emptied`,`progress`,`seekablechange`]},mediaBuffered:{get(e){let{media:t}=e,n=t?.buffered??[];return Array.from(n).map((e,t)=>[Number(n.start(t).toFixed(3)),Number(n.end(t).toFixed(3))])},mediaEvents:[`progress`,`emptied`]},mediaStreamType:{get(e){let{media:t,options:{defaultStreamType:n}={}}=e,r=[et.LIVE,et.ON_DEMAND].includes(n)?n:void 0;if(!t)return r;let{streamType:i}=t;if(oi.includes(i))return i===et.UNKNOWN?r:i;let a=t.duration;return a===1/0?et.LIVE:Number.isFinite(a)?et.ON_DEMAND:r},mediaEvents:[`emptied`,`durationchange`,`loadedmetadata`,`streamtypechange`]},mediaTargetLiveWindow:{get(e){let{media:t}=e;if(!t)return NaN;let{targetLiveWindow:n}=t,r=fi.mediaStreamType.get(e);return(n==null||Number.isNaN(n))&&r===et.LIVE?0:n},mediaEvents:[`emptied`,`durationchange`,`loadedmetadata`,`streamtypechange`,`targetlivewindowchange`]},mediaTimeIsLive:{get(e){let{media:t,options:{liveEdgeOffset:n=10}={}}=e;if(!t)return!1;if(typeof t.liveEdgeStart==`number`)return!Number.isNaN(t.liveEdgeStart)&&t.currentTime>=t.liveEdgeStart;if(fi.mediaStreamType.get(e)!==et.LIVE)return!1;let r=t.seekable;if(!r)return!0;if(!r.length)return!1;let i=r.end(r.length-1)-n;return t.currentTime>=i},mediaEvents:[`playing`,`timeupdate`,`progress`,`waiting`,`emptied`]},mediaSubtitlesList:{get(e){return ti(e).map(({kind:e,label:t,language:n})=>({kind:e,label:t,language:n}))},mediaEvents:[`loadstart`],textTracksEvents:[`addtrack`,`removetrack`]},mediaSubtitlesShowing:{get(e){return ni(e).map(({kind:e,label:t,language:n})=>({kind:e,label:t,language:n}))},mediaEvents:[`loadstart`],textTracksEvents:[`addtrack`,`removetrack`,`change`],stateOwnersUpdateHandlers:[(e,t)=>{var n,r;let{media:i,options:a}=t;if(!i)return;let o=e=>{a.defaultSubtitles&&(!e||[A.CAPTIONS,A.SUBTITLES].includes(e?.track?.kind))&&ri(t,!0)};return i.addEventListener(`loadstart`,o),(n=i.textTracks)==null||n.addEventListener(`addtrack`,o),(r=i.textTracks)==null||r.addEventListener(`removetrack`,o),()=>{var e,t;i.removeEventListener(`loadstart`,o),(e=i.textTracks)==null||e.removeEventListener(`addtrack`,o),(t=i.textTracks)==null||t.removeEventListener(`removetrack`,o)}}]},mediaChaptersCues:{get(e){let{media:t}=e;if(!t)return[];let[n]=Nr(t,{kind:A.CHAPTERS});return Array.from(n?.cues??[]).map(({text:e,startTime:t,endTime:n})=>({text:di(e),startTime:t,endTime:n}))},mediaEvents:[`loadstart`,`loadedmetadata`],textTracksEvents:[`addtrack`,`removetrack`,`change`],stateOwnersUpdateHandlers:[(e,t)=>{let{media:n}=t;if(!n)return;let r=n.querySelector(`track[kind="chapters"][default][src]`),i=n.shadowRoot?.querySelector(`:is(video,audio) > track[kind="chapters"][default][src]`);return r?.addEventListener(`load`,e),i?.addEventListener(`load`,e),()=>{r?.removeEventListener(`load`,e),i?.removeEventListener(`load`,e)}}]},mediaIsPip:{get(e){let{media:t,documentElement:n}=e;if(!t||!n||!n.pictureInPictureElement)return!1;if(n.pictureInPictureElement===t)return!0;if(n.pictureInPictureElement instanceof HTMLMediaElement)return t.localName?.includes(`-`)?Lt(t,n.pictureInPictureElement):!1;if(n.pictureInPictureElement.localName.includes(`-`)){let e=n.pictureInPictureElement.shadowRoot;for(;e?.pictureInPictureElement;){if(e.pictureInPictureElement===t)return!0;e=e.pictureInPictureElement?.shadowRoot}}return!1},set(e,t){let{media:n}=t;if(n){if(e){if(!Tt.pictureInPictureEnabled){console.warn(`MediaChrome: Picture-in-picture is not enabled`);return}if(!n.requestPictureInPicture){console.warn(`MediaChrome: The current media does not support picture-in-picture`);return}let e=()=>{console.warn(`MediaChrome: The media is not ready for picture-in-picture. It must have a readyState > 0.`)};n.requestPictureInPicture().catch(t=>{if(t.code===11){if(!n.src){console.warn(`MediaChrome: The media is not ready for picture-in-picture. It must have a src set.`);return}if(n.readyState===0&&n.preload===`none`){let t=()=>{n.removeEventListener(`loadedmetadata`,r),n.preload=`none`},r=()=>{n.requestPictureInPicture().catch(e),t()};n.addEventListener(`loadedmetadata`,r),n.preload=`metadata`,setTimeout(()=>{n.readyState===0&&e(),t()},1e3)}else throw t}else throw t})}else Tt.pictureInPictureElement&&Tt.exitPictureInPicture()}},mediaEvents:[`enterpictureinpicture`,`leavepictureinpicture`]},mediaRenditionList:{get(e){let{media:t}=e;return[...t?.videoRenditions??[]].map(e=>({...e}))},mediaEvents:[`emptied`,`loadstart`],videoRenditionsEvents:[`addrendition`,`removerendition`]},mediaRenditionSelected:{get(e){let{media:t}=e;return t?.videoRenditions?.[t.videoRenditions?.selectedIndex]?.id},set(e,t){let{media:n}=t;if(!n?.videoRenditions){console.warn(`MediaController: Rendition selection not supported by this media.`);return}let r=e,i=Array.prototype.findIndex.call(n.videoRenditions,e=>e.id==r);n.videoRenditions.selectedIndex!=i&&(n.videoRenditions.selectedIndex=i)},mediaEvents:[`emptied`],videoRenditionsEvents:[`addrendition`,`removerendition`,`change`]},mediaAudioTrackList:{get(e){let{media:t}=e;return[...t?.audioTracks??[]]},mediaEvents:[`emptied`,`loadstart`],audioTracksEvents:[`addtrack`,`removetrack`]},mediaAudioTrackEnabled:{get(e){let{media:t}=e;return[...t?.audioTracks??[]].find(e=>e.enabled)?.id},set(e,t){let{media:n}=t;if(!n?.audioTracks){console.warn(`MediaChrome: Audio track selection not supported by this media.`);return}let r=e;for(let e of n.audioTracks)e.enabled=r==e.id},mediaEvents:[`emptied`],audioTracksEvents:[`addtrack`,`removetrack`,`change`]},mediaIsFullscreen:{get(e){return Br(e)},set(e,t,n){var r;e?(Fr(t),n.detail&&!t.media?.inert&&((r=t.media)==null||r.focus())):Lr(t)},rootEvents:[`fullscreenchange`,`webkitfullscreenchange`],mediaEvents:[`webkitbeginfullscreen`,`webkitendfullscreen`,`webkitpresentationmodechanged`]},mediaIsCasting:{get(e){let{media:t}=e;return!t?.remote||t.remote?.state===`disconnected`?!1:t.remote.state===`connected`},set(e,t){let{media:n}=t;n&&(e&&n.remote?.state!==`disconnected`||(e||n.remote?.state===`connected`)&&(typeof n.remote.prompt==`function`?n.remote.prompt().catch(()=>{}):console.warn(`MediaChrome: Casting is not supported in this environment`)))},remoteEvents:[`connect`,`connecting`,`disconnect`]},mediaIsAirplaying:{get(){return!1},set(e,t){let{media:n}=t;n&&(n.webkitShowPlaybackTargetPicker&&M.WebKitPlaybackTargetAvailabilityEvent?n.webkitShowPlaybackTargetPicker():console.error(`MediaChrome: received a request to select AirPlay but AirPlay is not supported in this environment`))},mediaEvents:[`webkitcurrentplaybacktargetiswirelesschanged`]},mediaFullscreenUnavailable:{get(e){let{media:t}=e;if(!Zr||!Xr(t))return $e.UNSUPPORTED}},mediaPipUnavailable:{get(e){let{media:t}=e;if(!Qr||!Yr(t))return $e.UNSUPPORTED;if(t?.disablePictureInPicture)return $e.UNAVAILABLE}},mediaVolumeUnavailable:{get(e){let{media:t}=e;if(si===!1||t?.volume==null)return $e.UNSUPPORTED},stateOwnersUpdateHandlers:[e=>{si??ci.then(t=>e(t?void 0:$e.UNSUPPORTED))}]},mediaCastUnavailable:{get(e,{availability:t=`not-available`}={}){let{media:n}=e;if(!ei||!n?.remote?.state)return $e.UNSUPPORTED;if(t!=null&&t!==`available`)return $e.UNAVAILABLE},stateOwnersUpdateHandlers:[(e,t)=>{var n;let{media:r}=t;if(r)return r.disableRemotePlayback||r.hasAttribute(`disableremoteplayback`)||(n=r?.remote)==null||n.watchAvailability(t=>{e({availability:t?`available`:`not-available`})}).catch(t=>{t.name===`NotSupportedError`?e({availability:null}):e({availability:`not-available`})}),()=>{var e;(e=r?.remote)==null||e.cancelWatchAvailability().catch(()=>{})}}]},mediaAirplayUnavailable:{get(e,t){if(!$r)return $e.UNSUPPORTED;if(t?.availability===`not-available`)return $e.UNAVAILABLE},mediaEvents:[`webkitplaybacktargetavailabilitychanged`],stateOwnersUpdateHandlers:[(e,t)=>{var n;let{media:r}=t;if(r)return r.disableRemotePlayback||r.hasAttribute(`disableremoteplayback`)||(n=r?.remote)==null||n.watchAvailability(t=>{e({availability:t?`available`:`not-available`})}).catch(t=>{t.name===`NotSupportedError`?e({availability:null}):e({availability:`not-available`})}),()=>{var e;(e=r?.remote)==null||e.cancelWatchAvailability().catch(()=>{})}}]},mediaRenditionUnavailable:{get(e){let{media:t}=e;if(!t?.videoRenditions)return $e.UNSUPPORTED;if(!t.videoRenditions?.length)return $e.UNAVAILABLE},mediaEvents:[`emptied`,`loadstart`],videoRenditionsEvents:[`addrendition`,`removerendition`]},mediaAudioTrackUnavailable:{get(e){let{media:t}=e;if(!t?.audioTracks)return $e.UNSUPPORTED;if((t.audioTracks?.length??0)<=1)return $e.UNAVAILABLE},mediaEvents:[`emptied`,`loadstart`],audioTracksEvents:[`addtrack`,`removetrack`]},mediaLang:{get(e){let{options:{mediaLang:t}={}}=e;return t??`en`}}},pi={[D.MEDIA_PREVIEW_REQUEST](e,t,{detail:n}){let{media:r}=t,i=n??void 0,a,o;if(r&&i!=null){let[e]=Nr(r,{kind:A.METADATA,label:`thumbnails`}),t=Array.prototype.find.call(e?.cues??[],(e,t,n)=>t===0?e.endTime>i:t===n.length-1?e.startTime<=i:e.startTime<=i&&e.endTime>i);if(t){let e=/'^(?:[a-z]+:)?\/\//i.test(t.text)?void 0:r?.querySelector(`track[label="thumbnails"]`)?.src,n=new URL(t.text,e);o=new URLSearchParams(n.hash).get(`#xywh`).split(`,`).map(e=>+e),a=n.href}}let s=e.mediaDuration.get(t),c=e.mediaChaptersCues.get(t).find((e,t,n)=>t===n.length-1&&s===e.endTime?e.startTime<=i&&e.endTime>=i:e.startTime<=i&&e.endTime>i)?.text;return n!=null&&c==null&&(c=``),{mediaPreviewTime:i,mediaPreviewImage:a,mediaPreviewCoords:o,mediaPreviewChapter:c}},[D.MEDIA_PAUSE_REQUEST](e,t){e.mediaPaused.set(!0,t)},[D.MEDIA_PLAY_REQUEST](e,t){let n=e.mediaStreamType.get(t)===et.LIVE,r=!t.options?.noAutoSeekToLive,i=e.mediaTargetLiveWindow.get(t)>0;if(n&&r&&!i){let n=e.mediaSeekable.get(t)?.[1];if(n){let r=n-(t.options?.seekToLiveOffset??0);e.mediaCurrentTime.set(r,t)}}e.mediaPaused.set(!1,t)},[D.MEDIA_PLAYBACK_RATE_REQUEST](e,t,{detail:n}){let r=n;e.mediaPlaybackRate.set(r,t)},[D.MEDIA_MUTE_REQUEST](e,t){e.mediaMuted.set(!0,t)},[D.MEDIA_UNMUTE_REQUEST](e,t){e.mediaVolume.get(t)||e.mediaVolume.set(.25,t),e.mediaMuted.set(!1,t)},[D.MEDIA_LOOP_REQUEST](e,t,{detail:n}){let r=!!n;return e.mediaLoop.set(r,t),{mediaLoop:r}},[D.MEDIA_VOLUME_REQUEST](e,t,{detail:n}){let r=n;r&&e.mediaMuted.get(t)&&e.mediaMuted.set(!1,t),e.mediaVolume.set(r,t)},[D.MEDIA_SEEK_REQUEST](e,t,{detail:n}){let r=n;e.mediaCurrentTime.set(r,t)},[D.MEDIA_SEEK_TO_LIVE_REQUEST](e,t){let n=e.mediaSeekable.get(t)?.[1];if(Number.isNaN(Number(n)))return;let r=n-(t.options?.seekToLiveOffset??0);e.mediaCurrentTime.set(r,t)},[D.MEDIA_SHOW_SUBTITLES_REQUEST](e,t,{detail:n}){let{options:r}=t,i=ti(t),a=Dr(n),o=a[0]?.language;o&&!r.noSubtitlesLangPref&&M.localStorage.setItem(`media-chrome-pref-subtitles-lang`,o),Mr(Ze.SHOWING,i,a)},[D.MEDIA_DISABLE_SUBTITLES_REQUEST](e,t,{detail:n}){let r=ti(t),i=n??[];Mr(Ze.DISABLED,r,i)},[D.MEDIA_TOGGLE_SUBTITLES_REQUEST](e,t,{detail:n}){ri(t,n)},[D.MEDIA_RENDITION_REQUEST](e,t,{detail:n}){let r=n;e.mediaRenditionSelected.set(r,t)},[D.MEDIA_AUDIO_TRACK_REQUEST](e,t,{detail:n}){let r=n;e.mediaAudioTrackEnabled.set(r,t)},[D.MEDIA_ENTER_PIP_REQUEST](e,t){e.mediaIsFullscreen.get(t)&&e.mediaIsFullscreen.set(!1,t),e.mediaIsPip.set(!0,t)},[D.MEDIA_EXIT_PIP_REQUEST](e,t){e.mediaIsPip.set(!1,t)},[D.MEDIA_ENTER_FULLSCREEN_REQUEST](e,t,n){e.mediaIsPip.get(t)&&e.mediaIsPip.set(!1,t),e.mediaIsFullscreen.set(!0,t,n)},[D.MEDIA_EXIT_FULLSCREEN_REQUEST](e,t){e.mediaIsFullscreen.set(!1,t)},[D.MEDIA_ENTER_CAST_REQUEST](e,t){e.mediaIsFullscreen.get(t)&&e.mediaIsFullscreen.set(!1,t),e.mediaIsCasting.set(!0,t)},[D.MEDIA_EXIT_CAST_REQUEST](e,t){e.mediaIsCasting.set(!1,t)},[D.MEDIA_AIRPLAY_REQUEST](e,t){e.mediaIsAirplaying.set(!0,t)}},mi=({media:e,fullscreenElement:t,documentElement:n,stateMediator:r=fi,requestMap:i=pi,options:a={},monitorStateOwnersOnlyWithSubscriptions:o=!0})=>{let s=[],c={options:{...a}},l=Object.freeze({mediaPreviewTime:void 0,mediaPreviewImage:void 0,mediaPreviewCoords:void 0,mediaPreviewChapter:void 0}),u=e=>{e!=null&&(ii(e,l)||(l=Object.freeze({...l,...e}),s.forEach(e=>e(l))))},d=()=>{let e=Object.entries(r).reduce((e,[t,{get:n}])=>(e[t]=n(c),e),{});u(e)},f={},p,m=async(e,t)=>{let n=!!p;if(p={...c,...p??{},...e},n)return;await li(...Object.values(e));let i=s.length>0&&t===0&&o,a=c.media!==p.media,l=c.media?.textTracks!==p.media?.textTracks,m=c.media?.videoRenditions!==p.media?.videoRenditions,h=c.media?.audioTracks!==p.media?.audioTracks,g=c.media?.remote!==p.media?.remote,_=c.documentElement!==p.documentElement,ee=!!c.media&&(a||i),v=!!c.media?.textTracks&&(l||i),te=!!c.media?.videoRenditions&&(m||i),y=!!c.media?.audioTracks&&(h||i),ne=!!c.media?.remote&&(g||i),re=!!c.documentElement&&(_||i),ie=ee||v||te||y||ne||re,ae=s.length===0&&t===1&&o,oe=!!p.media&&(a||ae),se=!!p.media?.textTracks&&(l||ae),ce=!!p.media?.videoRenditions&&(m||ae),le=!!p.media?.audioTracks&&(h||ae),ue=!!p.media?.remote&&(g||ae),de=!!p.documentElement&&(_||ae),b=oe||se||ce||le||ue||de;ie||b?(Object.entries(r).forEach(([e,{get:t,mediaEvents:n=[],textTracksEvents:r=[],videoRenditionsEvents:i=[],audioTracksEvents:a=[],remoteEvents:o=[],rootEvents:s=[],stateOwnersUpdateHandlers:l=[]}])=>{f[e]||(f[e]={});let d=n=>{let r=t(c,n);u({[e]:r})},m;m=f[e].mediaEvents,n.forEach(t=>{m&&ee&&(c.media.removeEventListener(t,m),f[e].mediaEvents=void 0),oe&&(p.media.addEventListener(t,d),f[e].mediaEvents=d)}),m=f[e].textTracksEvents,r.forEach(t=>{var n,r;m&&v&&((n=c.media.textTracks)==null||n.removeEventListener(t,m),f[e].textTracksEvents=void 0),se&&((r=p.media.textTracks)==null||r.addEventListener(t,d),f[e].textTracksEvents=d)}),m=f[e].videoRenditionsEvents,i.forEach(t=>{var n,r;m&&te&&((n=c.media.videoRenditions)==null||n.removeEventListener(t,m),f[e].videoRenditionsEvents=void 0),ce&&((r=p.media.videoRenditions)==null||r.addEventListener(t,d),f[e].videoRenditionsEvents=d)}),m=f[e].audioTracksEvents,a.forEach(t=>{var n,r;m&&y&&((n=c.media.audioTracks)==null||n.removeEventListener(t,m),f[e].audioTracksEvents=void 0),le&&((r=p.media.audioTracks)==null||r.addEventListener(t,d),f[e].audioTracksEvents=d)}),m=f[e].remoteEvents,o.forEach(t=>{var n,r;m&&ne&&((n=c.media.remote)==null||n.removeEventListener(t,m),f[e].remoteEvents=void 0),ue&&((r=p.media.remote)==null||r.addEventListener(t,d),f[e].remoteEvents=d)}),m=f[e].rootEvents,s.forEach(t=>{m&&re&&(c.documentElement.removeEventListener(t,m),f[e].rootEvents=void 0),de&&(p.documentElement.addEventListener(t,d),f[e].rootEvents=d)});let h=f[e].stateOwnersUpdateHandlers;if(h&&ie&&(Array.isArray(h)?h:[h]).forEach(e=>{typeof e==`function`&&e()}),b){let t=l.map(e=>e(d,p)).filter(e=>typeof e==`function`);f[e].stateOwnersUpdateHandlers=t.length===1?t[0]:t}else ie&&(f[e].stateOwnersUpdateHandlers=void 0)}),Object.entries(p).forEach(([e,t])=>{c[e]=t}),d(),p=void 0):(Object.entries(p).forEach(([e,t])=>{c[e]=t}),d(),p=void 0)};return m({media:e,fullscreenElement:t,documentElement:n,options:a}),{dispatch(e){let{type:t,detail:n}=e;i[t]&&l.mediaErrorCode==null?u(i[t](r,c,e)):t===`mediaelementchangerequest`?m({media:n}):t===`fullscreenelementchangerequest`?m({fullscreenElement:n}):t===`documentelementchangerequest`?m({documentElement:n}):t===`optionschangerequest`&&(Object.entries(n??{}).forEach(([e,t])=>{c.options[e]=t}),d())},getState(){return l},subscribe(e){return m({},s.length+1),s.push(e),e(l),()=>{let t=s.indexOf(e);t>=0&&(m({},s.length-1),s.splice(t,1))}}}},hi=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},H=(e,t,n)=>(hi(e,t,`read from private field`),n?n.call(e):t.get(e)),gi=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},_i=(e,t,n,r)=>(hi(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),vi=(e,t,n)=>(hi(e,t,`access private method`),n),yi,bi,U,xi,Si,Ci,wi,Ti,Ei,Di,Oi,ki,Ai,ji,Mi,Ni,Pi,Fi=[`ArrowLeft`,`ArrowRight`,`ArrowUp`,`ArrowDown`,`Enter`,` `,`f`,`m`,`k`,`c`,`l`,`j`,`>`,`<`,`p`],Ii=10,Li=.025,Ri=.25,zi=.25,Bi=2,W={DEFAULT_SUBTITLES:`defaultsubtitles`,DEFAULT_STREAM_TYPE:`defaultstreamtype`,DEFAULT_DURATION:`defaultduration`,FULLSCREEN_ELEMENT:`fullscreenelement`,HOTKEYS:`hotkeys`,KEYBOARD_BACKWARD_SEEK_OFFSET:`keyboardbackwardseekoffset`,KEYBOARD_FORWARD_SEEK_OFFSET:`keyboardforwardseekoffset`,KEYBOARD_DOWN_VOLUME_STEP:`keyboarddownvolumestep`,KEYBOARD_UP_VOLUME_STEP:`keyboardupvolumestep`,KEYS_USED:`keysused`,LANG:`lang`,LOOP:`loop`,LIVE_EDGE_OFFSET:`liveedgeoffset`,NO_AUTO_SEEK_TO_LIVE:`noautoseektolive`,NO_DEFAULT_STORE:`nodefaultstore`,NO_HOTKEYS:`nohotkeys`,NO_MUTED_PREF:`nomutedpref`,NO_SUBTITLES_LANG_PREF:`nosubtitleslangpref`,NO_VOLUME_PREF:`novolumepref`,SEEK_TO_LIVE_OFFSET:`seektoliveoffset`},Vi=class extends An{constructor(){super(),gi(this,Ei),gi(this,ki),gi(this,ji),gi(this,Ni),this.mediaStateReceivers=[],this.associatedElementSubscriptions=new Map,gi(this,yi,new Cr(this,W.HOTKEYS)),gi(this,bi,void 0),gi(this,U,void 0),gi(this,xi,null),gi(this,Si,void 0),gi(this,Ci,void 0),gi(this,wi,e=>{var t;(t=H(this,U))==null||t.dispatch(e)}),gi(this,Ti,void 0),gi(this,Oi,e=>{let{key:t,shiftKey:n}=e;n&&(t===`/`||t===`?`)||Fi.includes(t)?this.keyboardShortcutHandler(e):this.removeEventListener(`keyup`,H(this,Oi))}),this.associateElement(this);let e={};_i(this,Si,t=>{Object.entries(t).forEach(([t,n])=>{if(t in e&&e[t]===n)return;this.propagateMediaState(t,n);let r=t.toLowerCase(),i=new M.CustomEvent(Xe[r],{composed:!0,detail:n});this.dispatchEvent(i)}),e=t})}static get observedAttributes(){return super.observedAttributes.concat(W.NO_HOTKEYS,W.HOTKEYS,W.DEFAULT_STREAM_TYPE,W.DEFAULT_SUBTITLES,W.DEFAULT_DURATION,W.NO_MUTED_PREF,W.NO_VOLUME_PREF,W.LANG,W.LOOP,W.LIVE_EDGE_OFFSET,W.SEEK_TO_LIVE_OFFSET,W.NO_AUTO_SEEK_TO_LIVE)}get mediaStore(){return H(this,U)}set mediaStore(e){var t;H(this,U)&&((t=H(this,Ci))==null||t.call(this),_i(this,Ci,void 0)),_i(this,U,e),!H(this,U)&&!this.hasAttribute(W.NO_DEFAULT_STORE)?vi(this,Ei,Di).call(this):_i(this,Ci,H(this,U)?.subscribe(H(this,Si)))}get fullscreenElement(){return H(this,bi)??this}set fullscreenElement(e){var t;this.hasAttribute(W.FULLSCREEN_ELEMENT)&&this.removeAttribute(W.FULLSCREEN_ELEMENT),_i(this,bi,e),(t=H(this,U))==null||t.dispatch({type:`fullscreenelementchangerequest`,detail:this.fullscreenElement})}get defaultSubtitles(){return I(this,W.DEFAULT_SUBTITLES)}set defaultSubtitles(e){L(this,W.DEFAULT_SUBTITLES,e)}get defaultStreamType(){return R(this,W.DEFAULT_STREAM_TYPE)}set defaultStreamType(e){z(this,W.DEFAULT_STREAM_TYPE,e)}get defaultDuration(){return P(this,W.DEFAULT_DURATION)}set defaultDuration(e){F(this,W.DEFAULT_DURATION,e)}get noHotkeys(){return I(this,W.NO_HOTKEYS)}set noHotkeys(e){L(this,W.NO_HOTKEYS,e)}get keysUsed(){return R(this,W.KEYS_USED)}set keysUsed(e){z(this,W.KEYS_USED,e)}get liveEdgeOffset(){return P(this,W.LIVE_EDGE_OFFSET)}set liveEdgeOffset(e){F(this,W.LIVE_EDGE_OFFSET,e)}get noAutoSeekToLive(){return I(this,W.NO_AUTO_SEEK_TO_LIVE)}set noAutoSeekToLive(e){L(this,W.NO_AUTO_SEEK_TO_LIVE,e)}get noVolumePref(){return I(this,W.NO_VOLUME_PREF)}set noVolumePref(e){L(this,W.NO_VOLUME_PREF,e)}get noMutedPref(){return I(this,W.NO_MUTED_PREF)}set noMutedPref(e){L(this,W.NO_MUTED_PREF,e)}get noSubtitlesLangPref(){return I(this,W.NO_SUBTITLES_LANG_PREF)}set noSubtitlesLangPref(e){L(this,W.NO_SUBTITLES_LANG_PREF,e)}get noDefaultStore(){return I(this,W.NO_DEFAULT_STORE)}set noDefaultStore(e){L(this,W.NO_DEFAULT_STORE,e)}get resolvedLang(){return S()}attributeChangedCallback(e,t,n){var r,i,a,o,s,c,l,u,d,f;if(super.attributeChangedCallback(e,t,n),e===W.NO_HOTKEYS)n!==t&&n===``?(this.hasAttribute(W.HOTKEYS)&&console.warn("Media Chrome: Both `hotkeys` and `nohotkeys` have been set. All hotkeys will be disabled."),this.disableHotkeys()):n!==t&&n===null&&this.enableHotkeys(),vi(this,ji,Mi).call(this);else if(e===W.HOTKEYS)H(this,yi).value=n,vi(this,ji,Mi).call(this);else if(e===W.DEFAULT_SUBTITLES&&n!==t)(r=H(this,U))==null||r.dispatch({type:`optionschangerequest`,detail:{defaultSubtitles:this.hasAttribute(W.DEFAULT_SUBTITLES)}});else if(e===W.DEFAULT_STREAM_TYPE)(i=H(this,U))==null||i.dispatch({type:`optionschangerequest`,detail:{defaultStreamType:this.getAttribute(W.DEFAULT_STREAM_TYPE)??void 0}});else if(e===W.LIVE_EDGE_OFFSET&&n!==t)(a=H(this,U))==null||a.dispatch({type:`optionschangerequest`,detail:{liveEdgeOffset:this.hasAttribute(W.LIVE_EDGE_OFFSET)?+this.getAttribute(W.LIVE_EDGE_OFFSET):void 0,seekToLiveOffset:this.hasAttribute(W.SEEK_TO_LIVE_OFFSET)?+this.getAttribute(W.SEEK_TO_LIVE_OFFSET):this.hasAttribute(W.LIVE_EDGE_OFFSET)?+this.getAttribute(W.LIVE_EDGE_OFFSET):void 0}});else if(e===W.SEEK_TO_LIVE_OFFSET&&n!==t)(o=H(this,U))==null||o.dispatch({type:`optionschangerequest`,detail:{seekToLiveOffset:this.hasAttribute(W.SEEK_TO_LIVE_OFFSET)?+this.getAttribute(W.SEEK_TO_LIVE_OFFSET):this.hasAttribute(W.LIVE_EDGE_OFFSET)?+this.getAttribute(W.LIVE_EDGE_OFFSET):void 0}});else if(e===W.NO_AUTO_SEEK_TO_LIVE)(s=H(this,U))==null||s.dispatch({type:`optionschangerequest`,detail:{noAutoSeekToLive:this.hasAttribute(W.NO_AUTO_SEEK_TO_LIVE)}});else if(e===W.FULLSCREEN_ELEMENT){let e=n?this.getRootNode()?.getElementById(n):void 0;_i(this,bi,e),(c=H(this,U))==null||c.dispatch({type:`fullscreenelementchangerequest`,detail:this.fullscreenElement})}else e===W.LANG&&n!==t?(Ve(n),(l=H(this,U))==null||l.dispatch({type:`optionschangerequest`,detail:{mediaLang:n}})):e===W.LOOP&&n!==t?(u=H(this,U))==null||u.dispatch({type:D.MEDIA_LOOP_REQUEST,detail:n!=null}):e===W.NO_VOLUME_PREF&&n!==t?(d=H(this,U))==null||d.dispatch({type:`optionschangerequest`,detail:{noVolumePref:this.hasAttribute(W.NO_VOLUME_PREF)}}):e===W.NO_MUTED_PREF&&n!==t&&((f=H(this,U))==null||f.dispatch({type:`optionschangerequest`,detail:{noMutedPref:this.hasAttribute(W.NO_MUTED_PREF)}}))}connectedCallback(){var e,t;this.associateElement(this),!H(this,U)&&!this.hasAttribute(W.NO_DEFAULT_STORE)&&vi(this,Ei,Di).call(this),(e=H(this,U))==null||e.dispatch({type:`documentelementchangerequest`,detail:Tt}),(t=H(this,U))==null||t.dispatch({type:`fullscreenelementchangerequest`,detail:this.fullscreenElement}),super.connectedCallback(),H(this,U)&&!H(this,Ci)&&_i(this,Ci,H(this,U)?.subscribe(H(this,Si))),H(this,Ti)!==void 0&&H(this,U)&&this.media&&setTimeout(()=>{var e;this.media?.textTracks?.length&&((e=H(this,U))==null||e.dispatch({type:D.MEDIA_TOGGLE_SUBTITLES_REQUEST,detail:H(this,Ti)}))},0),this.hasAttribute(W.NO_HOTKEYS)?this.disableHotkeys():this.enableHotkeys()}disconnectedCallback(){var e,t,n,r,i;if((e=super.disconnectedCallback)==null||e.call(this),this.disableHotkeys(),H(this,U)){let e=H(this,U).getState();_i(this,Ti,!!e.mediaSubtitlesShowing?.length),(t=H(this,U))==null||t.dispatch({type:`fullscreenelementchangerequest`,detail:void 0}),(n=H(this,U))==null||n.dispatch({type:`documentelementchangerequest`,detail:void 0}),(r=H(this,U))==null||r.dispatch({type:D.MEDIA_TOGGLE_SUBTITLES_REQUEST,detail:!1})}H(this,Ci)&&((i=H(this,Ci))==null||i.call(this),_i(this,Ci,void 0)),this.unassociateElement(this),H(this,xi)&&(H(this,xi).remove(),_i(this,xi,null))}mediaSetCallback(e){var t;super.mediaSetCallback(e),(t=H(this,U))==null||t.dispatch({type:`mediaelementchangerequest`,detail:e}),e.hasAttribute(`tabindex`)||(e.tabIndex=-1)}mediaUnsetCallback(e){var t;super.mediaUnsetCallback(e),(t=H(this,U))==null||t.dispatch({type:`mediaelementchangerequest`,detail:void 0})}propagateMediaState(e,t){Qi(this.mediaStateReceivers,e,t)}associateElement(e){if(!e)return;let{associatedElementSubscriptions:t}=this;if(t.has(e))return;let n=$i(e,this.registerMediaStateReceiver.bind(this),this.unregisterMediaStateReceiver.bind(this));Object.values(D).forEach(t=>{e.addEventListener(t,H(this,wi))}),t.set(e,n)}unassociateElement(e){if(!e)return;let{associatedElementSubscriptions:t}=this;t.has(e)&&(t.get(e)(),t.delete(e),Object.values(D).forEach(t=>{e.removeEventListener(t,H(this,wi))}))}registerMediaStateReceiver(e){if(!e)return;let t=this.mediaStateReceivers;t.indexOf(e)>-1||(t.push(e),H(this,U)&&Object.entries(H(this,U).getState()).forEach(([t,n])=>{Qi([e],t,n)}))}unregisterMediaStateReceiver(e){let t=this.mediaStateReceivers,n=t.indexOf(e);n<0||t.splice(n,1)}enableHotkeys(){this.addEventListener(`keydown`,vi(this,ki,Ai))}disableHotkeys(){this.removeEventListener(`keydown`,vi(this,ki,Ai)),this.removeEventListener(`keyup`,H(this,Oi))}get hotkeys(){return H(this,yi)}set hotkeys(e){z(this,W.HOTKEYS,e)}keyboardShortcutHandler(e){let t=e.target;if((t.getAttribute(W.KEYS_USED)?.split(` `)??t?.keysUsed??[]).map(e=>e===`Space`?` `:e).filter(Boolean).includes(e.key))return;let n,r,i;if(!H(this,yi).contains(cr(e.key))&&(!e.shiftKey||e.key!==`/`&&e.key!==`?`||!H(this,yi).contains(`noshift+/`)))switch(e.key){case` `:case`k`:n=H(this,U).getState().mediaPaused?D.MEDIA_PLAY_REQUEST:D.MEDIA_PAUSE_REQUEST,this.dispatchEvent(new M.CustomEvent(n,{composed:!0,bubbles:!0}));break;case`m`:n=this.mediaStore.getState().mediaVolumeLevel===`off`?D.MEDIA_UNMUTE_REQUEST:D.MEDIA_MUTE_REQUEST,this.dispatchEvent(new M.CustomEvent(n,{composed:!0,bubbles:!0}));break;case`f`:n=this.mediaStore.getState().mediaIsFullscreen?D.MEDIA_EXIT_FULLSCREEN_REQUEST:D.MEDIA_ENTER_FULLSCREEN_REQUEST,this.dispatchEvent(new M.CustomEvent(n,{composed:!0,bubbles:!0}));break;case`c`:this.dispatchEvent(new M.CustomEvent(D.MEDIA_TOGGLE_SUBTITLES_REQUEST,{composed:!0,bubbles:!0}));break;case`ArrowLeft`:case`j`:{let e=this.hasAttribute(W.KEYBOARD_BACKWARD_SEEK_OFFSET)?+this.getAttribute(W.KEYBOARD_BACKWARD_SEEK_OFFSET):Ii;r=Math.max((this.mediaStore.getState().mediaCurrentTime??0)-e,0),i=new M.CustomEvent(D.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:r}),this.dispatchEvent(i);break}case`ArrowRight`:case`l`:{let e=this.hasAttribute(W.KEYBOARD_FORWARD_SEEK_OFFSET)?+this.getAttribute(W.KEYBOARD_FORWARD_SEEK_OFFSET):Ii;r=Math.max((this.mediaStore.getState().mediaCurrentTime??0)+e,0),i=new M.CustomEvent(D.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:r}),this.dispatchEvent(i);break}case`ArrowUp`:{let e=this.hasAttribute(W.KEYBOARD_UP_VOLUME_STEP)?+this.getAttribute(W.KEYBOARD_UP_VOLUME_STEP):Li;r=Math.min((this.mediaStore.getState().mediaVolume??1)+e,1),i=new M.CustomEvent(D.MEDIA_VOLUME_REQUEST,{composed:!0,bubbles:!0,detail:r}),this.dispatchEvent(i);break}case`ArrowDown`:{let e=this.hasAttribute(W.KEYBOARD_DOWN_VOLUME_STEP)?+this.getAttribute(W.KEYBOARD_DOWN_VOLUME_STEP):Li;r=Math.max((this.mediaStore.getState().mediaVolume??1)-e,0),i=new M.CustomEvent(D.MEDIA_VOLUME_REQUEST,{composed:!0,bubbles:!0,detail:r}),this.dispatchEvent(i);break}case`<`:{let e=this.mediaStore.getState().mediaPlaybackRate??1;r=Math.max(e-Ri,zi).toFixed(2),i=new M.CustomEvent(D.MEDIA_PLAYBACK_RATE_REQUEST,{composed:!0,bubbles:!0,detail:r}),this.dispatchEvent(i);break}case`>`:{let e=this.mediaStore.getState().mediaPlaybackRate??1;r=Math.min(e+Ri,Bi).toFixed(2),i=new M.CustomEvent(D.MEDIA_PLAYBACK_RATE_REQUEST,{composed:!0,bubbles:!0,detail:r}),this.dispatchEvent(i);break}case`/`:case`?`:e.shiftKey&&vi(this,Ni,Pi).call(this);break;case`p`:n=this.mediaStore.getState().mediaIsPip?D.MEDIA_EXIT_PIP_REQUEST:D.MEDIA_ENTER_PIP_REQUEST,i=new M.CustomEvent(n,{composed:!0,bubbles:!0}),this.dispatchEvent(i)}}};yi=new WeakMap,bi=new WeakMap,U=new WeakMap,xi=new WeakMap,Si=new WeakMap,Ci=new WeakMap,wi=new WeakMap,Ti=new WeakMap,Ei=new WeakSet,Di=function(){this.mediaStore=mi({media:this.media,fullscreenElement:this.fullscreenElement,options:{defaultSubtitles:this.hasAttribute(W.DEFAULT_SUBTITLES),defaultDuration:this.hasAttribute(W.DEFAULT_DURATION)?+this.getAttribute(W.DEFAULT_DURATION):void 0,defaultStreamType:this.getAttribute(W.DEFAULT_STREAM_TYPE)??void 0,liveEdgeOffset:this.hasAttribute(W.LIVE_EDGE_OFFSET)?+this.getAttribute(W.LIVE_EDGE_OFFSET):void 0,seekToLiveOffset:this.hasAttribute(W.SEEK_TO_LIVE_OFFSET)?+this.getAttribute(W.SEEK_TO_LIVE_OFFSET):this.hasAttribute(W.LIVE_EDGE_OFFSET)?+this.getAttribute(W.LIVE_EDGE_OFFSET):void 0,noAutoSeekToLive:this.hasAttribute(W.NO_AUTO_SEEK_TO_LIVE),noVolumePref:this.hasAttribute(W.NO_VOLUME_PREF),noMutedPref:this.hasAttribute(W.NO_MUTED_PREF),noSubtitlesLangPref:this.hasAttribute(W.NO_SUBTITLES_LANG_PREF)}})},Oi=new WeakMap,ki=new WeakSet,Ai=function(e){let{metaKey:t,altKey:n,ctrlKey:r,key:i,shiftKey:a}=e,o=a&&(i===`/`||i===`?`);if(o&&H(this,xi)?.open||t||n||r||!o&&!Fi.includes(i)){this.removeEventListener(`keyup`,H(this,Oi));return}let s=e.target,c=s instanceof HTMLElement&&(s.tagName.toLowerCase()===`media-volume-range`||s.tagName.toLowerCase()===`media-time-range`);[` `,`ArrowLeft`,`ArrowRight`,`ArrowUp`,`ArrowDown`].includes(i)&&!H(this,yi).contains(cr(i))&&!c&&e.preventDefault(),this.addEventListener(`keyup`,H(this,Oi),{once:!0})},ji=new WeakSet,Mi=function(){H(this,xi)&&(H(this,xi).hotkeys=H(this,yi).value||void 0,(this.noHotkeys||H(this,yi).contains(`noshift+/`))&&(H(this,xi).open=!1))},Ni=new WeakSet,Pi=function(){H(this,xi)||(_i(this,xi,Tt.createElement(`media-keyboard-shortcuts-dialog`)),vi(this,ji,Mi).call(this),this.appendChild(H(this,xi))),H(this,xi).open=!0};var Hi=Object.values(k),Ui=Object.values(qe),Wi=e=>{var t;let{observedAttributes:n}=e.constructor;!n&&e.nodeName?.includes(`-`)&&(M.customElements.upgrade(e),{observedAttributes:n}=e.constructor);let r=((t=(e?.getAttribute)?.call(e,O.MEDIA_CHROME_ATTRIBUTES))?.split)?.call(t,/\s+/);return Array.isArray(n||r)?(n||r).filter(e=>Hi.includes(e)):[]},Gi=e=>(e.nodeName?.includes(`-`)&&M.customElements.get(e.nodeName?.toLowerCase())&&!(e instanceof M.customElements.get(e.nodeName.toLowerCase()))&&M.customElements.upgrade(e),Ui.some(t=>t in e)),Ki=e=>Gi(e)||!!Wi(e).length,qi=e=>(e?.join)?.call(e,`:`),Ji={[k.MEDIA_SUBTITLES_LIST]:kr,[k.MEDIA_SUBTITLES_SHOWING]:kr,[k.MEDIA_SEEKABLE]:qi,[k.MEDIA_BUFFERED]:e=>e?.map(qi).join(` `),[k.MEDIA_PREVIEW_COORDS]:e=>e?.join(` `),[k.MEDIA_RENDITION_LIST]:nt,[k.MEDIA_AUDIO_TRACK_LIST]:at},Yi=async(e,t,n)=>{if(e.isConnected||await ut(0),typeof n==`boolean`||n==null)return L(e,t,n);if(typeof n==`number`)return F(e,t,n);if(typeof n==`string`)return z(e,t,n);if(Array.isArray(n)&&!n.length)return e.removeAttribute(t);let r=Ji[t]?.call(Ji,n)??n;return e.setAttribute(t,r)},Xi=e=>!!e.closest?.call(e,`*[slot="media"]`),Zi=(e,t)=>{if(Xi(e))return;let n=(e,t)=>{Ki(e)&&t(e);let{children:n=[]}=e??{},r=e?.shadowRoot?.children??[];[...n,...r].forEach(e=>Zi(e,t))},r=e?.nodeName.toLowerCase();r.includes(`-`)&&!Ki(e)?M.customElements.whenDefined(r).then(()=>{n(e,t)}):n(e,t)},Qi=(e,t,n)=>{e.forEach(e=>{if(t in e){e[t]=n;return}let r=Wi(e),i=t.toLowerCase();r.includes(i)&&Yi(e,i,n)})},$i=(e,t,n)=>{Zi(e,t);let r=e=>{t(e?.composedPath()[0]??e.target)},i=e=>{n(e?.composedPath()[0]??e.target)};e.addEventListener(D.REGISTER_MEDIA_STATE_RECEIVER,r),e.addEventListener(D.UNREGISTER_MEDIA_STATE_RECEIVER,i);let a=e=>{e.forEach(e=>{let{addedNodes:r=[],removedNodes:i=[],type:a,target:o,attributeName:s}=e;a===`childList`?(Array.prototype.forEach.call(r,e=>Zi(e,t)),Array.prototype.forEach.call(i,e=>Zi(e,n))):a===`attributes`&&s===O.MEDIA_CHROME_ATTRIBUTES&&(Ki(o)?t(o):n(o))})},o=[],s=e=>{let r=e.target;r.name!==`media`&&(o.forEach(e=>Zi(e,n)),o=[...r.assignedElements({flatten:!0})],o.forEach(e=>Zi(e,t)))};e.addEventListener(`slotchange`,s);let c=new MutationObserver(a);return c.observe(e,{childList:!0,attributes:!0,subtree:!0}),()=>{Zi(e,n),e.removeEventListener(`slotchange`,s),c.disconnect(),e.removeEventListener(D.REGISTER_MEDIA_STATE_RECEIVER,r),e.removeEventListener(D.UNREGISTER_MEDIA_STATE_RECEIVER,i)}};M.customElements.get(`media-controller`)||M.customElements.define(`media-controller`,Vi);var ea=Vi,ta={PLACEMENT:`placement`,BOUNDS:`bounds`},na=class extends M.HTMLElement{constructor(){if(super(),this.updateXOffset=()=>{if(!Vt(this,{checkOpacity:!1,checkVisibilityCSS:!1}))return;let e=this.placement;if(e===`left`||e===`right`){this.style.removeProperty(`--media-tooltip-offset-x`);return}let t=getComputedStyle(this),n=Rt(this,`#`+this.bounds)??Mt(this);if(!n)return;let{x:r,width:i}=n.getBoundingClientRect(),{x:a,width:o}=this.getBoundingClientRect(),s=a+o,c=r+i,l=t.getPropertyValue(`--media-tooltip-offset-x`),u=l?parseFloat(l.replace(`px`,``)):0,d=t.getPropertyValue(`--media-tooltip-container-margin`),f=d?parseFloat(d.replace(`px`,``)):0,p=a-r+u-f,m=s-c+u+f;p<0?this.style.setProperty(`--media-tooltip-offset-x`,`${p}px`):m>0?this.style.setProperty(`--media-tooltip-offset-x`,`${m}px`):this.style.removeProperty(`--media-tooltip-offset-x`)},!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=jt(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}if(this.arrowEl=this.shadowRoot.querySelector(`#arrow`),Object.prototype.hasOwnProperty.call(this,`placement`)){let e=this.placement;delete this.placement,this.placement=e}}static get observedAttributes(){return[ta.PLACEMENT,ta.BOUNDS]}get placement(){return R(this,ta.PLACEMENT)}set placement(e){z(this,ta.PLACEMENT,e)}get bounds(){return R(this,ta.BOUNDS)}set bounds(e){z(this,ta.BOUNDS,e)}};na.shadowRootOptions={mode:`open`},na.getTemplateHTML=function(e){return`
    <style>
      :host {
        --_tooltip-background-color: var(--media-tooltip-background-color, var(--media-secondary-color, rgba(20, 20, 30, .7)));
        --_tooltip-background: var(--media-tooltip-background, var(--_tooltip-background-color));
        --_tooltip-arrow-half-width: calc(var(--media-tooltip-arrow-width, 12px) / 2);
        --_tooltip-arrow-height: var(--media-tooltip-arrow-height, 5px);
        --_tooltip-arrow-background: var(--media-tooltip-arrow-color, var(--_tooltip-background-color));
        position: relative;
        pointer-events: none;
        display: var(--media-tooltip-display, inline-flex);
        justify-content: center;
        align-items: center;
        box-sizing: border-box;
        z-index: var(--media-tooltip-z-index, 1);
        background: var(--_tooltip-background);
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        font: var(--media-font,
          var(--media-font-weight, 400)
          var(--media-font-size, 13px) /
          var(--media-text-content-height, var(--media-control-height, 18px))
          var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
        padding: var(--media-tooltip-padding, .35em .7em);
        border: var(--media-tooltip-border, none);
        border-radius: var(--media-tooltip-border-radius, 5px);
        filter: var(--media-tooltip-filter, drop-shadow(0 0 4px rgba(0, 0, 0, .2)));
        white-space: var(--media-tooltip-white-space, nowrap);
      }

      :host([hidden]) {
        display: none;
      }

      img, svg {
        display: inline-block;
      }

      #arrow {
        position: absolute;
        width: 0px;
        height: 0px;
        border-style: solid;
        display: var(--media-tooltip-arrow-display, block);
      }

      :host(:not([placement])),
      :host([placement="top"]) {
        position: absolute;
        bottom: calc(100% + var(--media-tooltip-distance, 12px));
        left: 50%;
        transform: translate(calc(-50% - var(--media-tooltip-offset-x, 0px)), 0);
      }
      :host(:not([placement])) #arrow,
      :host([placement="top"]) #arrow {
        top: 100%;
        left: 50%;
        border-width: var(--_tooltip-arrow-height) var(--_tooltip-arrow-half-width) 0 var(--_tooltip-arrow-half-width);
        border-color: var(--_tooltip-arrow-background) transparent transparent transparent;
        transform: translate(calc(-50% + var(--media-tooltip-offset-x, 0px)), 0);
      }

      :host([placement="right"]) {
        position: absolute;
        left: calc(100% + var(--media-tooltip-distance, 12px));
        top: 50%;
        transform: translate(0, -50%);
      }
      :host([placement="right"]) #arrow {
        top: 50%;
        right: 100%;
        border-width: var(--_tooltip-arrow-half-width) var(--_tooltip-arrow-height) var(--_tooltip-arrow-half-width) 0;
        border-color: transparent var(--_tooltip-arrow-background) transparent transparent;
        transform: translate(0, -50%);
      }

      :host([placement="bottom"]) {
        position: absolute;
        top: calc(100% + var(--media-tooltip-distance, 12px));
        left: 50%;
        transform: translate(calc(-50% - var(--media-tooltip-offset-x, 0px)), 0);
      }
      :host([placement="bottom"]) #arrow {
        bottom: 100%;
        left: 50%;
        border-width: 0 var(--_tooltip-arrow-half-width) var(--_tooltip-arrow-height) var(--_tooltip-arrow-half-width);
        border-color: transparent transparent var(--_tooltip-arrow-background) transparent;
        transform: translate(calc(-50% + var(--media-tooltip-offset-x, 0px)), 0);
      }

      :host([placement="left"]) {
        position: absolute;
        right: calc(100% + var(--media-tooltip-distance, 12px));
        top: 50%;
        transform: translate(0, -50%);
      }
      :host([placement="left"]) #arrow {
        top: 50%;
        left: 100%;
        border-width: var(--_tooltip-arrow-half-width) 0 var(--_tooltip-arrow-half-width) var(--_tooltip-arrow-height);
        border-color: transparent transparent transparent var(--_tooltip-arrow-background);
        transform: translate(0, -50%);
      }
      
      :host([placement="none"]) #arrow {
        display: none;
      }
    </style>
    <slot></slot>
    <div id="arrow"></div>
  `},M.customElements.get(`media-tooltip`)||M.customElements.define(`media-tooltip`,na);var ra=na,ia=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},G=(e,t,n)=>(ia(e,t,`read from private field`),n?n.call(e):t.get(e)),aa=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},oa=(e,t,n,r)=>(ia(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),sa=(e,t,n)=>(ia(e,t,`access private method`),n),ca,la,ua,da,fa,pa,ma,ha,ga,_a={TOOLTIP_PLACEMENT:`tooltipplacement`,DISABLED:`disabled`,NO_TOOLTIP:`notooltip`},K=class extends M.HTMLElement{constructor(){if(super(),aa(this,ua),aa(this,ha),aa(this,ca,void 0),this.preventClick=!1,this.tooltipEl=null,aa(this,la,e=>{this.preventClick||this.handleClick(e),setTimeout(G(this,fa),0)}),aa(this,fa,()=>{var e,t;(t=(e=this.tooltipEl)?.updateXOffset)==null||t.call(e)}),aa(this,pa,e=>{let{key:t}=e;this.keysUsed.includes(t)?this.preventClick||this.handleClick(e):this.removeEventListener(`keyup`,G(this,pa))}),aa(this,ma,e=>{let{metaKey:t,altKey:n,key:r}=e;t||n||!this.keysUsed.includes(r)?this.removeEventListener(`keyup`,G(this,pa)):this.addEventListener(`keyup`,G(this,pa),{once:!0})}),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=jt(this.attributes),t=this.constructor.getTemplateHTML(e);this.shadowRoot.setHTMLUnsafe?this.shadowRoot.setHTMLUnsafe(t):this.shadowRoot.innerHTML=t}this.tooltipEl=this.shadowRoot.querySelector(`media-tooltip`)}static get observedAttributes(){return[`disabled`,_a.TOOLTIP_PLACEMENT,O.MEDIA_CONTROLLER,k.MEDIA_LANG]}enable(){this.addEventListener(`click`,G(this,la)),this.addEventListener(`keydown`,G(this,ma)),this.tabIndex=0}disable(){this.removeEventListener(`click`,G(this,la)),this.removeEventListener(`keydown`,G(this,ma)),this.removeEventListener(`keyup`,G(this,pa)),this.tabIndex=-1}attributeChangedCallback(e,t,n){var r,i,a,o;e===O.MEDIA_CONTROLLER?(t&&((i=(r=G(this,ca))?.unassociateElement)==null||i.call(r,this),oa(this,ca,null)),n&&this.isConnected&&(oa(this,ca,this.getRootNode()?.getElementById(n)),(o=(a=G(this,ca))?.associateElement)==null||o.call(a,this))):e===`disabled`&&n!==t?n==null?this.enable():this.disable():e===_a.TOOLTIP_PLACEMENT&&this.tooltipEl&&n!==t?this.tooltipEl.placement=n:e===k.MEDIA_LANG&&(this.shadowRoot.querySelector(`slot[name="tooltip-content"]`).innerHTML=this.constructor.getTooltipContentHTML()),sa(this,ua,da).call(this)&&G(this,fa).call(this)}connectedCallback(){var e,t;let{style:n}=N(this.shadowRoot,`:host`);n.setProperty(`display`,`var(--media-control-display, var(--${this.localName}-display, inline-flex))`),this.hasAttribute(`disabled`)?this.disable():this.enable(),this.setAttribute(`role`,`button`);let r=this.getAttribute(O.MEDIA_CONTROLLER);r&&(oa(this,ca,this.getRootNode()?.getElementById(r)),(t=(e=G(this,ca))?.associateElement)==null||t.call(e,this)),M.customElements.whenDefined(`media-tooltip`).then(()=>sa(this,ha,ga).call(this))}disconnectedCallback(){var e,t;this.disable(),(t=(e=G(this,ca))?.unassociateElement)==null||t.call(e,this),oa(this,ca,null),this.removeEventListener(`mouseenter`,G(this,fa)),this.removeEventListener(`focus`,G(this,fa)),this.removeEventListener(`click`,G(this,la))}get keysUsed(){return[`Enter`,` `]}get tooltipPlacement(){return R(this,_a.TOOLTIP_PLACEMENT)}set tooltipPlacement(e){z(this,_a.TOOLTIP_PLACEMENT,e)}get mediaController(){return R(this,O.MEDIA_CONTROLLER)}set mediaController(e){z(this,O.MEDIA_CONTROLLER,e)}get disabled(){return I(this,_a.DISABLED)}set disabled(e){L(this,_a.DISABLED,e)}get noTooltip(){return I(this,_a.NO_TOOLTIP)}set noTooltip(e){L(this,_a.NO_TOOLTIP,e)}handleClick(e){}};ca=new WeakMap,la=new WeakMap,ua=new WeakSet,da=function(){try{return this.matches(`:hover, :focus-visible`)}catch{return this.matches(`:hover, :focus`)}},fa=new WeakMap,pa=new WeakMap,ma=new WeakMap,ha=new WeakSet,ga=function(){this.addEventListener(`mouseenter`,G(this,fa)),this.addEventListener(`focus`,G(this,fa)),this.addEventListener(`click`,G(this,la));let e=this.tooltipPlacement;e&&this.tooltipEl&&(this.tooltipEl.placement=e)},K.shadowRootOptions={mode:`open`},K.getTemplateHTML=function(e,t={}){return`
    <style>
      :host {
        position: relative;
        font: var(--media-font,
          var(--media-font-weight, bold)
          var(--media-font-size, 14px) /
          var(--media-text-content-height, var(--media-control-height, 24px))
          var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        background: var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7)));
        padding: var(--media-button-padding, var(--media-control-padding, 10px));
        justify-content: var(--media-button-justify-content, center);
        display: inline-flex;
        align-items: center;
        vertical-align: middle;
        box-sizing: border-box;
        transition: background .15s linear;
        pointer-events: auto;
        cursor: var(--media-cursor, pointer);
        -webkit-tap-highlight-color: transparent;
      }

      
      :host(:focus-visible) {
        box-shadow: var(--media-focus-box-shadow, inset 0 0 0 2px rgb(27 127 204 / .9));
        outline: 0;
      }
      
      :host(:where(:focus)) {
        box-shadow: none;
        outline: 0;
      }

      :host(:hover) {
        background: var(--media-control-hover-background, rgba(50 50 70 / .7));
      }

      slot[name="icon"] {
        display: inline-flex;
        align-items: center;
      }

      svg, img, ::slotted(svg), ::slotted(img) {
        width: var(--media-button-icon-width);
        height: var(--media-button-icon-height, var(--media-control-height, 24px));
        transform: var(--media-button-icon-transform);
        transition: var(--media-button-icon-transition);
        fill: var(--media-icon-color, var(--media-primary-color, rgb(238 238 238)));
        vertical-align: middle;
        max-width: 100%;
        max-height: 100%;
        min-width: 100%;
      }

      media-tooltip {
        
        max-width: 0;
        overflow-x: clip;
        opacity: 0;
        transition: opacity .3s, max-width 0s 9s;
      }

      :host(:hover) media-tooltip,
      :host(:focus-visible) media-tooltip {
        max-width: 100vw;
        opacity: 1;
        transition: opacity .3s;
      }

      :host([notooltip]) slot[name="tooltip"] {
        display: none;
      }
    </style>

    ${this.getSlotTemplateHTML(e,t)}

    <slot name="tooltip">
      <media-tooltip part="tooltip" aria-hidden="true">
        <template shadowrootmode="${ra.shadowRootOptions.mode}">
          ${ra.getTemplateHTML({})}
        </template>
        <slot name="tooltip-content">
          ${this.getTooltipContentHTML(e)}
        </slot>
      </media-tooltip>
    </slot>
  `},K.getSlotTemplateHTML=function(e,t){return`
    <slot></slot>
  `},K.getTooltipContentHTML=function(){return``},M.customElements.get(`media-chrome-button`)||M.customElements.define(`media-chrome-button`,K);var va=K,ya=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M22.13 3H3.87a.87.87 0 0 0-.87.87v13.26a.87.87 0 0 0 .87.87h3.4L9 16H5V5h16v11h-4l1.72 2h3.4a.87.87 0 0 0 .87-.87V3.87a.87.87 0 0 0-.86-.87Zm-8.75 11.44a.5.5 0 0 0-.76 0l-4.91 5.73a.5.5 0 0 0 .38.83h9.82a.501.501 0 0 0 .38-.83l-4.91-5.73Z"/>
</svg>
`,ba=e=>{let t=e.mediaIsAirplaying?C(`stop airplay`):C(`start airplay`);e.setAttribute(`aria-label`,t)},xa=class extends K{static get observedAttributes(){return[...super.observedAttributes,k.MEDIA_IS_AIRPLAYING,k.MEDIA_AIRPLAY_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),ba(this)}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),e===k.MEDIA_IS_AIRPLAYING&&ba(this)}get mediaIsAirplaying(){return I(this,k.MEDIA_IS_AIRPLAYING)}set mediaIsAirplaying(e){L(this,k.MEDIA_IS_AIRPLAYING,e)}get mediaAirplayUnavailable(){return R(this,k.MEDIA_AIRPLAY_UNAVAILABLE)}set mediaAirplayUnavailable(e){z(this,k.MEDIA_AIRPLAY_UNAVAILABLE,e)}handleClick(){let e=new M.CustomEvent(D.MEDIA_AIRPLAY_REQUEST,{composed:!0,bubbles:!0});this.dispatchEvent(e)}};xa.getSlotTemplateHTML=function(e){return`
    <style>
      :host([${k.MEDIA_IS_AIRPLAYING}]) slot[name=icon] slot:not([name=exit]) {
        display: none !important;
      }

      
      :host(:not([${k.MEDIA_IS_AIRPLAYING}])) slot[name=icon] slot:not([name=enter]) {
        display: none !important;
      }

      :host([${k.MEDIA_IS_AIRPLAYING}]) slot[name=tooltip-enter],
      :host(:not([${k.MEDIA_IS_AIRPLAYING}])) slot[name=tooltip-exit] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="enter">${ya}</slot>
      <slot name="exit">${ya}</slot>
    </slot>
  `},xa.getTooltipContentHTML=function(){return`
    <slot name="tooltip-enter">${C(`start airplay`)}</slot>
    <slot name="tooltip-exit">${C(`stop airplay`)}</slot>
  `},M.customElements.get(`media-airplay-button`)||M.customElements.define(`media-airplay-button`,xa);var Sa=xa,Ca=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M22.83 5.68a2.58 2.58 0 0 0-2.3-2.5c-3.62-.24-11.44-.24-15.06 0a2.58 2.58 0 0 0-2.3 2.5c-.23 4.21-.23 8.43 0 12.64a2.58 2.58 0 0 0 2.3 2.5c3.62.24 11.44.24 15.06 0a2.58 2.58 0 0 0 2.3-2.5c.23-4.21.23-8.43 0-12.64Zm-11.39 9.45a3.07 3.07 0 0 1-1.91.57 3.06 3.06 0 0 1-2.34-1 3.75 3.75 0 0 1-.92-2.67 3.92 3.92 0 0 1 .92-2.77 3.18 3.18 0 0 1 2.43-1 2.94 2.94 0 0 1 2.13.78c.364.359.62.813.74 1.31l-1.43.35a1.49 1.49 0 0 0-1.51-1.17 1.61 1.61 0 0 0-1.29.58 2.79 2.79 0 0 0-.5 1.89 3 3 0 0 0 .49 1.93 1.61 1.61 0 0 0 1.27.58 1.48 1.48 0 0 0 1-.37 2.1 2.1 0 0 0 .59-1.14l1.4.44a3.23 3.23 0 0 1-1.07 1.69Zm7.22 0a3.07 3.07 0 0 1-1.91.57 3.06 3.06 0 0 1-2.34-1 3.75 3.75 0 0 1-.92-2.67 3.88 3.88 0 0 1 .93-2.77 3.14 3.14 0 0 1 2.42-1 3 3 0 0 1 2.16.82 2.8 2.8 0 0 1 .73 1.31l-1.43.35a1.49 1.49 0 0 0-1.51-1.21 1.61 1.61 0 0 0-1.29.58A2.79 2.79 0 0 0 15 12a3 3 0 0 0 .49 1.93 1.61 1.61 0 0 0 1.27.58 1.44 1.44 0 0 0 1-.37 2.1 2.1 0 0 0 .6-1.15l1.4.44a3.17 3.17 0 0 1-1.1 1.7Z"/>
</svg>`,wa=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M17.73 14.09a1.4 1.4 0 0 1-1 .37 1.579 1.579 0 0 1-1.27-.58A3 3 0 0 1 15 12a2.8 2.8 0 0 1 .5-1.85 1.63 1.63 0 0 1 1.29-.57 1.47 1.47 0 0 1 1.51 1.2l1.43-.34A2.89 2.89 0 0 0 19 9.07a3 3 0 0 0-2.14-.78 3.14 3.14 0 0 0-2.42 1 3.91 3.91 0 0 0-.93 2.78 3.74 3.74 0 0 0 .92 2.66 3.07 3.07 0 0 0 2.34 1 3.07 3.07 0 0 0 1.91-.57 3.17 3.17 0 0 0 1.07-1.74l-1.4-.45c-.083.43-.3.822-.62 1.12Zm-7.22 0a1.43 1.43 0 0 1-1 .37 1.58 1.58 0 0 1-1.27-.58A3 3 0 0 1 7.76 12a2.8 2.8 0 0 1 .5-1.85 1.63 1.63 0 0 1 1.29-.57 1.47 1.47 0 0 1 1.51 1.2l1.43-.34a2.81 2.81 0 0 0-.74-1.32 2.94 2.94 0 0 0-2.13-.78 3.18 3.18 0 0 0-2.43 1 4 4 0 0 0-.92 2.78 3.74 3.74 0 0 0 .92 2.66 3.07 3.07 0 0 0 2.34 1 3.07 3.07 0 0 0 1.91-.57 3.23 3.23 0 0 0 1.07-1.74l-1.4-.45a2.06 2.06 0 0 1-.6 1.07Zm12.32-8.41a2.59 2.59 0 0 0-2.3-2.51C18.72 3.05 15.86 3 13 3c-2.86 0-5.72.05-7.53.17a2.59 2.59 0 0 0-2.3 2.51c-.23 4.207-.23 8.423 0 12.63a2.57 2.57 0 0 0 2.3 2.5c1.81.13 4.67.19 7.53.19 2.86 0 5.72-.06 7.53-.19a2.57 2.57 0 0 0 2.3-2.5c.23-4.207.23-8.423 0-12.63Zm-1.49 12.53a1.11 1.11 0 0 1-.91 1.11c-1.67.11-4.45.18-7.43.18-2.98 0-5.76-.07-7.43-.18a1.11 1.11 0 0 1-.91-1.11c-.21-4.14-.21-8.29 0-12.43a1.11 1.11 0 0 1 .91-1.11C7.24 4.56 10 4.49 13 4.49s5.76.07 7.43.18a1.11 1.11 0 0 1 .91 1.11c.21 4.14.21 8.29 0 12.43Z"/>
</svg>`,Ta=e=>{e.setAttribute(`aria-checked`,Pr(e).toString())},Ea=class extends K{static get observedAttributes(){return[...super.observedAttributes,k.MEDIA_SUBTITLES_LIST,k.MEDIA_SUBTITLES_SHOWING]}connectedCallback(){super.connectedCallback(),this.setAttribute(`role`,`switch`),this.setAttribute(`aria-label`,C(`closed captions`)),Ta(this)}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),e===k.MEDIA_SUBTITLES_SHOWING&&Ta(this)}get mediaSubtitlesList(){return Da(this,k.MEDIA_SUBTITLES_LIST)}set mediaSubtitlesList(e){Oa(this,k.MEDIA_SUBTITLES_LIST,e)}get mediaSubtitlesShowing(){return Da(this,k.MEDIA_SUBTITLES_SHOWING)}set mediaSubtitlesShowing(e){Oa(this,k.MEDIA_SUBTITLES_SHOWING,e)}handleClick(){this.dispatchEvent(new M.CustomEvent(D.MEDIA_TOGGLE_SUBTITLES_REQUEST,{composed:!0,bubbles:!0}))}};Ea.getSlotTemplateHTML=function(e){return`
    <style>
      :host([aria-checked="true"]) slot[name=off] {
        display: none !important;
      }

      
      :host(:not([aria-checked="true"])) slot[name=on] {
        display: none !important;
      }

      :host([aria-checked="true"]) slot[name=tooltip-enable],
      :host(:not([aria-checked="true"])) slot[name=tooltip-disable] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="on">${Ca}</slot>
      <slot name="off">${wa}</slot>
    </slot>
  `},Ea.getTooltipContentHTML=function(){return`
    <slot name="tooltip-enable">${C(`Enable captions`)}</slot>
    <slot name="tooltip-disable">${C(`Disable captions`)}</slot>
  `};var Da=(e,t)=>{let n=e.getAttribute(t);return n?Er(n):[]},Oa=(e,t,n)=>{if(!n?.length){e.removeAttribute(t);return}let r=kr(n);e.getAttribute(t)!==r&&e.setAttribute(t,r)};M.customElements.get(`media-captions-button`)||M.customElements.define(`media-captions-button`,Ea);var ka=Ea,Aa=`<svg aria-hidden="true" viewBox="0 0 24 24"><g><path class="cast_caf_icon_arch0" d="M1,18 L1,21 L4,21 C4,19.3 2.66,18 1,18 L1,18 Z"/><path class="cast_caf_icon_arch1" d="M1,14 L1,16 C3.76,16 6,18.2 6,21 L8,21 C8,17.13 4.87,14 1,14 L1,14 Z"/><path class="cast_caf_icon_arch2" d="M1,10 L1,12 C5.97,12 10,16.0 10,21 L12,21 C12,14.92 7.07,10 1,10 L1,10 Z"/><path class="cast_caf_icon_box" d="M21,3 L3,3 C1.9,3 1,3.9 1,5 L1,8 L3,8 L3,5 L21,5 L21,19 L14,19 L14,21 L21,21 C22.1,21 23,20.1 23,19 L23,5 C23,3.9 22.1,3 21,3 L21,3 Z"/></g></svg>`,ja=`<svg aria-hidden="true" viewBox="0 0 24 24"><g><path class="cast_caf_icon_arch0" d="M1,18 L1,21 L4,21 C4,19.3 2.66,18 1,18 L1,18 Z"/><path class="cast_caf_icon_arch1" d="M1,14 L1,16 C3.76,16 6,18.2 6,21 L8,21 C8,17.13 4.87,14 1,14 L1,14 Z"/><path class="cast_caf_icon_arch2" d="M1,10 L1,12 C5.97,12 10,16.0 10,21 L12,21 C12,14.92 7.07,10 1,10 L1,10 Z"/><path class="cast_caf_icon_box" d="M21,3 L3,3 C1.9,3 1,3.9 1,5 L1,8 L3,8 L3,5 L21,5 L21,19 L14,19 L14,21 L21,21 C22.1,21 23,20.1 23,19 L23,5 C23,3.9 22.1,3 21,3 L21,3 Z"/><path class="cast_caf_icon_boxfill" d="M5,7 L5,8.63 C8,8.6 13.37,14 13.37,17 L19,17 L19,7 Z"/></g></svg>`,Ma=e=>{let t=e.mediaIsCasting?C(`stop casting`):C(`start casting`);e.setAttribute(`aria-label`,t)},Na=class extends K{static get observedAttributes(){return[...super.observedAttributes,k.MEDIA_IS_CASTING,k.MEDIA_CAST_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),Ma(this)}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),e===k.MEDIA_IS_CASTING&&Ma(this)}get mediaIsCasting(){return I(this,k.MEDIA_IS_CASTING)}set mediaIsCasting(e){L(this,k.MEDIA_IS_CASTING,e)}get mediaCastUnavailable(){return R(this,k.MEDIA_CAST_UNAVAILABLE)}set mediaCastUnavailable(e){z(this,k.MEDIA_CAST_UNAVAILABLE,e)}handleClick(){let e=this.mediaIsCasting?D.MEDIA_EXIT_CAST_REQUEST:D.MEDIA_ENTER_CAST_REQUEST;this.dispatchEvent(new M.CustomEvent(e,{composed:!0,bubbles:!0}))}};Na.getSlotTemplateHTML=function(e){return`
    <style>
      :host([${k.MEDIA_IS_CASTING}]) slot[name=icon] slot:not([name=exit]) {
        display: none !important;
      }

      
      :host(:not([${k.MEDIA_IS_CASTING}])) slot[name=icon] slot:not([name=enter]) {
        display: none !important;
      }

      :host([${k.MEDIA_IS_CASTING}]) slot[name=tooltip-enter],
      :host(:not([${k.MEDIA_IS_CASTING}])) slot[name=tooltip-exit] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="enter">${Aa}</slot>
      <slot name="exit">${ja}</slot>
    </slot>
  `},Na.getTooltipContentHTML=function(){return`
    <slot name="tooltip-enter">${C(`Start casting`)}</slot>
    <slot name="tooltip-exit">${C(`Stop casting`)}</slot>
  `},M.customElements.get(`media-cast-button`)||M.customElements.define(`media-cast-button`,Na);var Pa=Na,Fa=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},q=(e,t,n)=>(Fa(e,t,`read from private field`),n?n.call(e):t.get(e)),Ia=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},La=(e,t,n,r)=>(Fa(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),Ra=(e,t,n)=>(Fa(e,t,`access private method`),n),za,Ba,Va,Ha,Ua,Wa,Ga,Ka,qa,Ja,Ya,Xa,Za,Qa,$a,eo,to,no,ro,io,ao,oo,so,co,lo,uo=class extends M.HTMLElement{constructor(){if(super(),Ia(this,Ja),Ia(this,Xa),Ia(this,Qa),Ia(this,eo),Ia(this,no),Ia(this,io),Ia(this,oo),Ia(this,co),Ia(this,za,void 0),Ia(this,Ba,void 0),Ia(this,Va,void 0),Ia(this,Ha,void 0),Ia(this,Ua,{}),Ia(this,Wa,[]),Ia(this,Ga,()=>{if(this.range.matches(`:focus-visible`)){let{style:e}=N(this.shadowRoot,`:host`);e.setProperty(`--_focus-visible-box-shadow`,`var(--_focus-box-shadow)`)}}),Ia(this,Ka,()=>{let{style:e}=N(this.shadowRoot,`:host`);e.removeProperty(`--_focus-visible-box-shadow`)}),Ia(this,qa,()=>{let e=this.shadowRoot.querySelector(`#segments-clipping`);e&&e.parentNode.append(e)}),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=jt(this.attributes),t=this.constructor.getTemplateHTML(e);this.shadowRoot.setHTMLUnsafe?this.shadowRoot.setHTMLUnsafe(t):this.shadowRoot.innerHTML=t}this.container=this.shadowRoot.querySelector(`#container`),La(this,Va,this.shadowRoot.querySelector(`#startpoint`)),La(this,Ha,this.shadowRoot.querySelector(`#endpoint`)),this.range=this.shadowRoot.querySelector(`#range`),this.appearance=this.shadowRoot.querySelector(`#appearance`)}static get observedAttributes(){return[`disabled`,`aria-disabled`,O.MEDIA_CONTROLLER]}attributeChangedCallback(e,t,n){var r,i,a,o;e===O.MEDIA_CONTROLLER?(t&&((i=(r=q(this,za))?.unassociateElement)==null||i.call(r,this),La(this,za,null)),n&&this.isConnected&&(La(this,za,this.getRootNode()?.getElementById(n)),(o=(a=q(this,za))?.associateElement)==null||o.call(a,this))):(e===`disabled`||e===`aria-disabled`&&t!==n)&&(n==null?(this.range.removeAttribute(e),Ra(this,Xa,Za).call(this)):(this.range.setAttribute(e,n),Ra(this,Qa,$a).call(this)))}connectedCallback(){var e,t;let{style:n}=N(this.shadowRoot,`:host`);n.setProperty(`display`,`var(--media-control-display, var(--${this.localName}-display, inline-flex))`),q(this,Ua).pointer=N(this.shadowRoot,`#pointer`),q(this,Ua).progress=N(this.shadowRoot,`#progress`),q(this,Ua).thumb=N(this.shadowRoot,`#thumb, ::slotted([slot="thumb"])`),q(this,Ua).activeSegment=N(this.shadowRoot,`#segments-clipping rect:nth-child(0)`);let r=this.getAttribute(O.MEDIA_CONTROLLER);r&&(La(this,za,this.getRootNode()?.getElementById(r)),(t=(e=q(this,za))?.associateElement)==null||t.call(e,this)),this.updateBar(),this.shadowRoot.addEventListener(`focusin`,q(this,Ga)),this.shadowRoot.addEventListener(`focusout`,q(this,Ka)),Ra(this,Xa,Za).call(this),kt(this.container,q(this,qa))}disconnectedCallback(){var e,t;Ra(this,Qa,$a).call(this),(t=(e=q(this,za))?.unassociateElement)==null||t.call(e,this),La(this,za,null),this.shadowRoot.removeEventListener(`focusin`,q(this,Ga)),this.shadowRoot.removeEventListener(`focusout`,q(this,Ka)),At(this.container,q(this,qa))}updatePointerBar(e){var t;(t=q(this,Ua).pointer)==null||t.style.setProperty(`width`,`${this.getPointerRatio(e)*100}%`)}updateBar(){var e,t;let n=this.range.valueAsNumber*100;(e=q(this,Ua).progress)==null||e.style.setProperty(`width`,`${n}%`),(t=q(this,Ua).thumb)==null||t.style.setProperty(`left`,`${n}%`)}updateSegments(e){let t=this.shadowRoot.querySelector(`#segments-clipping`);if(t.textContent=``,this.container.classList.toggle(`segments`,!!e?.length),!e?.length)return;let n=[...new Set([+this.range.min,...e.flatMap(e=>[e.start,e.end]),+this.range.max])];La(this,Wa,[...n]);let r=n.pop();for(let[e,i]of n.entries()){let[a,o]=[e===0,e===n.length-1],s=a?`calc(var(--segments-gap) / -1)`:`${i*100}%`,c=`calc(${((o?r:n[e+1])-i)*100}%${a||o?``:` - var(--segments-gap)`})`,l=Tt.createElementNS(`http://www.w3.org/2000/svg`,`rect`),u=Wt(this.shadowRoot,`#segments-clipping rect:nth-child(${e+1})`);u.style.setProperty(`x`,s),u.style.setProperty(`width`,c),t.append(l)}}getPointerRatio(e){return Ht(e.clientX,e.clientY,q(this,Va).getBoundingClientRect(),q(this,Ha).getBoundingClientRect())}get dragging(){return this.hasAttribute(`dragging`)}handleEvent(e){switch(e.type){case`pointermove`:Ra(this,co,lo).call(this,e);break;case`input`:this.updateBar();break;case`pointerenter`:Ra(this,no,ro).call(this,e);break;case`pointerdown`:Ra(this,eo,to).call(this,e);break;case`pointerup`:Ra(this,io,ao).call(this);break;case`pointerleave`:Ra(this,oo,so).call(this)}}get keysUsed(){return[`ArrowUp`,`ArrowRight`,`ArrowDown`,`ArrowLeft`]}};za=new WeakMap,Ba=new WeakMap,Va=new WeakMap,Ha=new WeakMap,Ua=new WeakMap,Wa=new WeakMap,Ga=new WeakMap,Ka=new WeakMap,qa=new WeakMap,Ja=new WeakSet,Ya=function(e){let t=q(this,Ua).activeSegment;if(!t)return;let n=this.getPointerRatio(e),r=`#segments-clipping rect:nth-child(${q(this,Wa).findIndex((e,t,r)=>{let i=r[t+1];return i!=null&&n>=e&&n<=i})+1})`;t.selectorText==r&&t.style.transform||(t.selectorText=r,t.style.setProperty(`transform`,`var(--media-range-segment-hover-transform, scaleY(2))`))},Xa=new WeakSet,Za=function(){!this.hasAttribute(`disabled`)&&this.isConnected&&(this.addEventListener(`input`,this),this.addEventListener(`pointerdown`,this),this.addEventListener(`pointerenter`,this))},Qa=new WeakSet,$a=function(){var e,t;this.removeEventListener(`input`,this),this.removeEventListener(`pointerdown`,this),this.removeEventListener(`pointerenter`,this),this.removeEventListener(`pointerleave`,this),(e=M.window)==null||e.removeEventListener(`pointerup`,this),(t=M.window)==null||t.removeEventListener(`pointermove`,this)},eo=new WeakSet,to=function(e){var t;La(this,Ba,e.composedPath().includes(this.range)),(t=M.window)==null||t.addEventListener(`pointerup`,this,{once:!0})},no=new WeakSet,ro=function(e){var t;e.pointerType!==`mouse`&&Ra(this,eo,to).call(this,e),this.addEventListener(`pointerleave`,this,{once:!0}),(t=M.window)==null||t.addEventListener(`pointermove`,this)},io=new WeakSet,ao=function(){var e;(e=M.window)==null||e.removeEventListener(`pointerup`,this),this.toggleAttribute(`dragging`,!1),this.range.disabled=this.hasAttribute(`disabled`)},oo=new WeakSet,so=function(){var e,t;this.removeEventListener(`pointerleave`,this),(e=M.window)==null||e.removeEventListener(`pointermove`,this),this.toggleAttribute(`dragging`,!1),this.range.disabled=this.hasAttribute(`disabled`),(t=q(this,Ua).activeSegment)==null||t.style.removeProperty(`transform`)},co=new WeakSet,lo=function(e){(e.pointerType!==`pen`||e.buttons!==0)&&(this.toggleAttribute(`dragging`,e.buttons===1||e.pointerType!==`mouse`),this.updatePointerBar(e),Ra(this,Ja,Ya).call(this,e),this.dragging&&(e.pointerType!==`mouse`||!q(this,Ba))&&(this.range.disabled=!0,this.range.valueAsNumber=this.getPointerRatio(e),this.range.dispatchEvent(new Event(`input`,{bubbles:!0,composed:!0}))))},uo.shadowRootOptions={mode:`open`},uo.getTemplateHTML=function(e){return`
    <style>
      :host {
        --_focus-box-shadow: var(--media-focus-box-shadow, inset 0 0 0 2px rgb(27 127 204 / .9));
        --_media-range-padding: var(--media-range-padding, var(--media-control-padding, 10px));

        box-shadow: var(--_focus-visible-box-shadow, none);
        background: var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7)));
        height: calc(var(--media-control-height, 24px) + 2 * var(--_media-range-padding));
        display: inline-flex;
        align-items: center;
        
        vertical-align: middle;
        box-sizing: border-box;
        position: relative;
        width: 100px;
        transition: background .15s linear;
        cursor: var(--media-cursor, pointer);
        pointer-events: auto;
        touch-action: none; 
      }

      
      input[type=range]:focus {
        outline: 0;
      }
      input[type=range]:focus::-webkit-slider-runnable-track {
        outline: 0;
      }

      :host(:hover) {
        background: var(--media-control-hover-background, rgb(50 50 70 / .7));
      }

      #leftgap {
        padding-left: var(--media-range-padding-left, var(--_media-range-padding));
      }

      #rightgap {
        padding-right: var(--media-range-padding-right, var(--_media-range-padding));
      }

      #startpoint,
      #endpoint {
        position: absolute;
      }

      #endpoint {
        right: 0;
      }

      #container {
        
        width: var(--media-range-track-width, 100%);
        transform: translate(var(--media-range-track-translate-x, 0px), var(--media-range-track-translate-y, 0px));
        position: relative;
        height: 100%;
        display: flex;
        align-items: center;
        min-width: 40px;
      }

      #range {
        
        display: var(--media-time-range-hover-display, block);
        bottom: var(--media-time-range-hover-bottom, 0);
        height: var(--media-time-range-hover-height, max(100% , 25px));
        width: 100%;
        position: absolute;
        cursor: var(--media-cursor, pointer);

        -webkit-appearance: none; 
        -webkit-tap-highlight-color: transparent;
        background: transparent; 
        margin: 0;
        z-index: 1;
      }

      @media (hover: hover) {
        #range {
          bottom: var(--media-time-range-hover-bottom, 0);
          height: var(--media-time-range-hover-height, max(100%, 20px));
        }
      }

      
      
      #range::-webkit-slider-thumb {
        -webkit-appearance: none;
        background: transparent;
        width: .1px;
        height: .1px;
      }

      
      #range::-moz-range-thumb {
        background: transparent;
        border: transparent;
        width: .1px;
        height: .1px;
      }

      #appearance {
        height: var(--media-range-track-height, 4px);
        display: flex;
        flex-direction: column;
        justify-content: center;
        width: 100%;
        position: absolute;
        
        will-change: transform;
      }

      #track {
        background: var(--media-range-track-background, rgb(255 255 255 / .2));
        border-radius: var(--media-range-track-border-radius, 1px);
        border: var(--media-range-track-border, none);
        outline: var(--media-range-track-outline);
        outline-offset: var(--media-range-track-outline-offset);
        backdrop-filter: var(--media-range-track-backdrop-filter);
        -webkit-backdrop-filter: var(--media-range-track-backdrop-filter);
        box-shadow: var(--media-range-track-box-shadow, none);
        position: absolute;
        width: 100%;
        height: 100%;
        overflow: hidden;
      }

      #progress,
      #pointer {
        position: absolute;
        height: 100%;
        will-change: width;
      }

      #progress {
        background: var(--media-range-bar-color, var(--media-primary-color, rgb(238 238 238)));
        transition: var(--media-range-track-transition);
      }

      #pointer {
        background: var(--media-range-track-pointer-background);
        border-right: var(--media-range-track-pointer-border-right);
        transition: visibility .25s, opacity .25s;
        visibility: hidden;
        opacity: 0;
      }

      @media (hover: hover) {
        :host(:hover) #pointer {
          transition: visibility .5s, opacity .5s;
          visibility: visible;
          opacity: 1;
        }
      }

      #thumb,
      ::slotted([slot=thumb]) {
        width: var(--media-range-thumb-width, 10px);
        height: var(--media-range-thumb-height, 10px);
        transition: var(--media-range-thumb-transition);
        transform: var(--media-range-thumb-transform, none);
        opacity: var(--media-range-thumb-opacity, 1);
        translate: -50%;
        position: absolute;
        left: 0;
        cursor: var(--media-cursor, pointer);
      }

      #thumb {
        border-radius: var(--media-range-thumb-border-radius, 10px);
        background: var(--media-range-thumb-background, var(--media-primary-color, rgb(238 238 238)));
        box-shadow: var(--media-range-thumb-box-shadow, 1px 1px 1px transparent);
        border: var(--media-range-thumb-border, none);
      }

      :host([disabled]) #thumb {
        background-color: #777;
      }

      .segments #appearance {
        height: var(--media-range-segment-hover-height, 7px);
      }

      #track {
        clip-path: url(#segments-clipping);
      }

      #segments {
        --segments-gap: var(--media-range-segments-gap, 2px);
        position: absolute;
        width: 100%;
        height: 100%;
      }

      #segments-clipping {
        transform: translateX(calc(var(--segments-gap) / 2));
      }

      #segments-clipping:empty {
        display: none;
      }

      #segments-clipping rect {
        height: var(--media-range-track-height, 4px);
        y: calc((var(--media-range-segment-hover-height, 7px) - var(--media-range-track-height, 4px)) / 2);
        transition: var(--media-range-segment-transition, transform .1s ease-in-out);
        transform: var(--media-range-segment-transform, scaleY(1));
        transform-origin: center;
      }

      /* Visible label for accessibility - positioned off-screen but technically visible (Firefox requires visible labels) */
      #range-label {
        position: absolute;
        left: -10000px;
        background: var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7)));
        pointer-events: none;
      }
    </style>
    <div id="leftgap"></div>
    <div id="container">
      <div id="startpoint"></div>
      <div id="endpoint"></div>
      <div id="appearance">
        <div id="track" part="track">
          <div id="pointer"></div>
          <div id="progress" part="progress"></div>
        </div>
        <slot name="thumb">
          <div id="thumb" part="thumb"></div>
        </slot>
        <svg id="segments" aria-hidden="true"><clipPath id="segments-clipping"></clipPath></svg>
      </div>
        <input id="range" type="range" min="0" max="1" step="any" value="0">
        <label for="range" id="range-label"></label>

      ${this.getContainerTemplateHTML(e)}
    </div>
    <div id="rightgap"></div>
  `},uo.getContainerTemplateHTML=function(e){return``},M.customElements.get(`media-chrome-range`)||M.customElements.define(`media-chrome-range`,uo);var fo=uo,po=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},mo=(e,t,n)=>(po(e,t,`read from private field`),n?n.call(e):t.get(e)),ho=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},go=(e,t,n,r)=>(po(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),_o,vo=class extends M.HTMLElement{constructor(){if(super(),ho(this,_o,void 0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=jt(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[O.MEDIA_CONTROLLER]}attributeChangedCallback(e,t,n){var r,i,a,o;e===O.MEDIA_CONTROLLER&&(t&&((i=(r=mo(this,_o))?.unassociateElement)==null||i.call(r,this),go(this,_o,null)),n&&this.isConnected&&(go(this,_o,this.getRootNode()?.getElementById(n)),(o=(a=mo(this,_o))?.associateElement)==null||o.call(a,this)))}connectedCallback(){var e,t;let n=this.getAttribute(O.MEDIA_CONTROLLER);n&&(go(this,_o,this.getRootNode()?.getElementById(n)),(t=(e=mo(this,_o))?.associateElement)==null||t.call(e,this))}disconnectedCallback(){var e,t;(t=(e=mo(this,_o))?.unassociateElement)==null||t.call(e,this),go(this,_o,null)}};_o=new WeakMap,vo.shadowRootOptions={mode:`open`},vo.getTemplateHTML=function(e){return`
    <style>
      :host {
        
        box-sizing: border-box;
        display: var(--media-control-display, var(--media-control-bar-display, inline-flex));
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        --media-loading-indicator-icon-height: 44px;
      }

      ::slotted(media-time-range),
      ::slotted(media-volume-range) {
        min-height: 100%;
      }

      ::slotted(media-time-range),
      ::slotted(media-clip-selector) {
        flex-grow: 1;
      }

      ::slotted([role="menu"]) {
        position: absolute;
      }
    </style>

    <slot></slot>
  `},M.customElements.get(`media-control-bar`)||M.customElements.define(`media-control-bar`,vo);var yo=vo,bo=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},xo=(e,t,n)=>(bo(e,t,`read from private field`),n?n.call(e):t.get(e)),So=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},Co=(e,t,n,r)=>(bo(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),wo,To=class extends M.HTMLElement{constructor(){if(super(),So(this,wo,void 0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=jt(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[O.MEDIA_CONTROLLER]}attributeChangedCallback(e,t,n){var r,i,a,o;e===O.MEDIA_CONTROLLER&&(t&&((i=(r=xo(this,wo))?.unassociateElement)==null||i.call(r,this),Co(this,wo,null)),n&&this.isConnected&&(Co(this,wo,this.getRootNode()?.getElementById(n)),(o=(a=xo(this,wo))?.associateElement)==null||o.call(a,this)))}connectedCallback(){var e,t;let{style:n}=N(this.shadowRoot,`:host`);n.setProperty(`display`,`var(--media-control-display, var(--${this.localName}-display, inline-flex))`);let r=this.getAttribute(O.MEDIA_CONTROLLER);r&&(Co(this,wo,this.getRootNode()?.getElementById(r)),(t=(e=xo(this,wo))?.associateElement)==null||t.call(e,this))}disconnectedCallback(){var e,t;(t=(e=xo(this,wo))?.unassociateElement)==null||t.call(e,this),Co(this,wo,null)}};wo=new WeakMap,To.shadowRootOptions={mode:`open`},To.getTemplateHTML=function(e,t={}){return`
    <style>
      :host {
        font: var(--media-font,
          var(--media-font-weight, normal)
          var(--media-font-size, 14px) /
          var(--media-text-content-height, var(--media-control-height, 24px))
          var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        background: var(--media-text-background, var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7))));
        padding: var(--media-control-padding, 10px);
        display: inline-flex;
        justify-content: center;
        align-items: center;
        vertical-align: middle;
        box-sizing: border-box;
        text-align: center;
        pointer-events: auto;
      }

      
      :host(:focus-visible) {
        box-shadow: var(--media-focus-box-shadow, inset 0 0 0 2px rgb(27 127 204 / .9));
        outline: 0;
      }

      
      :host(:where(:focus)) {
        box-shadow: none;
        outline: 0;
      }
    </style>

    ${this.getSlotTemplateHTML(e,t)}
  `},To.getSlotTemplateHTML=function(e,t){return`
    <slot></slot>
  `},M.customElements.get(`media-text-display`)||M.customElements.define(`media-text-display`,To);var Eo=To,Do=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},Oo=(e,t,n)=>(Do(e,t,`read from private field`),n?n.call(e):t.get(e)),ko=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},Ao=(e,t,n,r)=>(Do(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),jo,Mo=class extends To{constructor(){super(),ko(this,jo,void 0),Ao(this,jo,this.shadowRoot.querySelector(`slot`)),Oo(this,jo).textContent=gt(this.mediaDuration??0)}static get observedAttributes(){return[...super.observedAttributes,k.MEDIA_DURATION]}attributeChangedCallback(e,t,n){e===k.MEDIA_DURATION&&(Oo(this,jo).textContent=gt(+n)),super.attributeChangedCallback(e,t,n)}get mediaDuration(){return P(this,k.MEDIA_DURATION)}set mediaDuration(e){F(this,k.MEDIA_DURATION,e)}};jo=new WeakMap,Mo.getSlotTemplateHTML=function(e,t){return`
    <slot>${gt(t.mediaDuration)}</slot>
  `},M.customElements.get(`media-duration-display`)||M.customElements.define(`media-duration-display`,Mo);var No=Mo,Po={2:C(`Network Error`),3:C(`Decode Error`),4:C(`Source Not Supported`),5:C(`Encryption Error`)},Fo={2:C(`A network error caused the media download to fail.`),3:C(`A media error caused playback to be aborted. The media could be corrupt or your browser does not support this format.`),4:C(`An unsupported error occurred. The server or network failed, or your browser does not support this format.`),5:C(`The media is encrypted and there are no keys to decrypt it.`)},Io=e=>e.code===1?null:{title:Po[e.code]??`Error ${e.code}`,message:Fo[e.code]??e.message},Lo=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},Ro=(e,t,n)=>(Lo(e,t,`read from private field`),n?n.call(e):t.get(e)),zo=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},Bo=(e,t,n,r)=>(Lo(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),Vo;function Ho(e){return e.code&&Io(e)!==null}function Uo(e){let{title:t,message:n}=Io(e)??{},r=ft(e.code),i=``;return t&&(i+=`<slot name="error-${r}-title"><h3>${ft(t)}</h3></slot>`),n&&(i+=`<slot name="error-${r}-message"><p>${ft(n)}</p></slot>`),i}var Wo=[k.MEDIA_ERROR_CODE,k.MEDIA_ERROR_MESSAGE],Go=class extends $n{constructor(){super(...arguments),zo(this,Vo,null)}static get observedAttributes(){return[...super.observedAttributes,...Wo]}formatErrorMessage(e){return this.constructor.formatErrorMessage(e)}attributeChangedCallback(e,t,n){if(super.attributeChangedCallback(e,t,n),!Wo.includes(e))return;let r=this.mediaError??{code:this.mediaErrorCode,message:this.mediaErrorMessage};if(this.open=Ho(r),this.open&&(this.shadowRoot.querySelector(`slot`).name=`error-${this.mediaErrorCode}`,this.shadowRoot.querySelector(`#content`).innerHTML=this.formatErrorMessage(r),!this.hasAttribute(`aria-label`))){let{title:e}=Io(r);e&&this.setAttribute(`aria-label`,e)}}get mediaError(){return Ro(this,Vo)}set mediaError(e){Bo(this,Vo,e)}get mediaErrorCode(){return P(this,`mediaerrorcode`)}set mediaErrorCode(e){F(this,`mediaerrorcode`,e)}get mediaErrorMessage(){return R(this,`mediaerrormessage`)}set mediaErrorMessage(e){z(this,`mediaerrormessage`,e)}};Vo=new WeakMap,Go.getSlotTemplateHTML=function(e){let t=+e.mediaerrorcode;return`
    <style>
      :host {
        background: rgb(20 20 30 / .8);
      }

      #content {
        display: block;
        padding: 1.2em 1.5em;
      }

      h3,
      p {
        margin-block: 0 .3em;
      }
    </style>
    <slot name="error-${t}" id="content">
      ${Uo({code:t,message:e.mediaerrormessage})}
    </slot>
  `},Go.formatErrorMessage=Uo,M.customElements.get(`media-error-dialog`)||M.customElements.define(`media-error-dialog`,Go);var Ko=Go,qo=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},Jo=(e,t,n)=>(qo(e,t,`read from private field`),n?n.call(e):t.get(e)),Yo=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},Xo=(e,t,n,r)=>(qo(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),Zo,Qo=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M16 3v2.5h3.5V9H22V3h-6ZM4 9h2.5V5.5H10V3H4v6Zm15.5 9.5H16V21h6v-6h-2.5v3.5ZM6.5 15H4v6h6v-2.5H6.5V15Z"/>
</svg>`,$o=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M18.5 6.5V3H16v6h6V6.5h-3.5ZM16 21h2.5v-3.5H22V15h-6v6ZM4 17.5h3.5V21H10v-6H4v2.5Zm3.5-11H4V9h6V3H7.5v3.5Z"/>
</svg>`,es=e=>{let t=e.mediaIsFullscreen?C(`exit fullscreen mode`):C(`enter fullscreen mode`);e.setAttribute(`aria-label`,t)},ts=class extends K{constructor(){super(...arguments),Yo(this,Zo,null)}static get observedAttributes(){return[...super.observedAttributes,k.MEDIA_IS_FULLSCREEN,k.MEDIA_FULLSCREEN_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),es(this)}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),e===k.MEDIA_IS_FULLSCREEN&&es(this)}get mediaFullscreenUnavailable(){return R(this,k.MEDIA_FULLSCREEN_UNAVAILABLE)}set mediaFullscreenUnavailable(e){z(this,k.MEDIA_FULLSCREEN_UNAVAILABLE,e)}get mediaIsFullscreen(){return I(this,k.MEDIA_IS_FULLSCREEN)}set mediaIsFullscreen(e){L(this,k.MEDIA_IS_FULLSCREEN,e)}handleClick(e){Xo(this,Zo,e);let t=Jo(this,Zo)instanceof PointerEvent,n=this.mediaIsFullscreen?new M.CustomEvent(D.MEDIA_EXIT_FULLSCREEN_REQUEST,{composed:!0,bubbles:!0}):new M.CustomEvent(D.MEDIA_ENTER_FULLSCREEN_REQUEST,{composed:!0,bubbles:!0,detail:t});this.dispatchEvent(n)}};Zo=new WeakMap,ts.getSlotTemplateHTML=function(e){return`
    <style>
      :host([${k.MEDIA_IS_FULLSCREEN}]) slot[name=icon] slot:not([name=exit]) {
        display: none !important;
      }

      
      :host(:not([${k.MEDIA_IS_FULLSCREEN}])) slot[name=icon] slot:not([name=enter]) {
        display: none !important;
      }

      :host([${k.MEDIA_IS_FULLSCREEN}]) slot[name=tooltip-enter],
      :host(:not([${k.MEDIA_IS_FULLSCREEN}])) slot[name=tooltip-exit] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="enter">${Qo}</slot>
      <slot name="exit">${$o}</slot>
    </slot>
  `},ts.getTooltipContentHTML=function(){return`
    <slot name="tooltip-enter">${C(`Enter fullscreen mode`)}</slot>
    <slot name="tooltip-exit">${C(`Exit fullscreen mode`)}</slot>
  `},M.customElements.get(`media-fullscreen-button`)||M.customElements.define(`media-fullscreen-button`,ts);var ns=ts,{MEDIA_TIME_IS_LIVE:rs,MEDIA_PAUSED:is}=k,{MEDIA_SEEK_TO_LIVE_REQUEST:as,MEDIA_PLAY_REQUEST:os}=D,ss=`<svg viewBox="0 0 6 12" aria-hidden="true"><circle cx="3" cy="6" r="2"></circle></svg>`,cs=e=>{let t=e.mediaPaused||!e.mediaTimeIsLive,n=C(t?`seek to live`:`playing live`);e.setAttribute(`aria-label`,n);let r=e.shadowRoot?.querySelector(`slot[name="text"]`);r&&(r.textContent=C(`live`)),t?e.removeAttribute(`aria-disabled`):e.setAttribute(`aria-disabled`,`true`)},ls=class extends K{static get observedAttributes(){return[...super.observedAttributes,rs,is]}connectedCallback(){super.connectedCallback(),cs(this)}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),cs(this)}get mediaPaused(){return I(this,k.MEDIA_PAUSED)}set mediaPaused(e){L(this,k.MEDIA_PAUSED,e)}get mediaTimeIsLive(){return I(this,k.MEDIA_TIME_IS_LIVE)}set mediaTimeIsLive(e){L(this,k.MEDIA_TIME_IS_LIVE,e)}handleClick(){(this.mediaPaused||!this.mediaTimeIsLive)&&(this.dispatchEvent(new M.CustomEvent(as,{composed:!0,bubbles:!0})),this.hasAttribute(is)&&this.dispatchEvent(new M.CustomEvent(os,{composed:!0,bubbles:!0})))}};ls.getSlotTemplateHTML=function(e){return`
    <style>
      :host { --media-tooltip-display: none; }
      
      slot[name=indicator] > *,
      :host ::slotted([slot=indicator]) {
        
        min-width: auto;
        fill: var(--media-live-button-icon-color, rgb(140, 140, 140));
        color: var(--media-live-button-icon-color, rgb(140, 140, 140));
      }

      :host([${rs}]:not([${is}])) slot[name=indicator] > *,
      :host([${rs}]:not([${is}])) ::slotted([slot=indicator]) {
        fill: var(--media-live-button-indicator-color, rgb(255, 0, 0));
        color: var(--media-live-button-indicator-color, rgb(255, 0, 0));
      }

      :host([${rs}]:not([${is}])) {
        cursor: var(--media-cursor, not-allowed);
      }

      slot[name=text]{
        text-transform: uppercase;
      }

    </style>

    <slot name="indicator">${ss}</slot>
    
    <slot name="spacer">&nbsp;</slot><slot name="text">${C(`live`)}</slot>
  `},M.customElements.get(`media-live-button`)||M.customElements.define(`media-live-button`,ls);var us=ls,ds=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},fs=(e,t,n)=>(ds(e,t,`read from private field`),n?n.call(e):t.get(e)),ps=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},ms=(e,t,n,r)=>(ds(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),hs,gs,_s={LOADING_DELAY:`loadingdelay`,NO_AUTOHIDE:`noautohide`},vs=500,ys=`
<svg aria-hidden="true" viewBox="0 0 100 100">
  <path d="M73,50c0-12.7-10.3-23-23-23S27,37.3,27,50 M30.9,50c0-10.5,8.5-19.1,19.1-19.1S69.1,39.5,69.1,50">
    <animateTransform
       attributeName="transform"
       attributeType="XML"
       type="rotate"
       dur="1s"
       from="0 50 50"
       to="360 50 50"
       repeatCount="indefinite" />
  </path>
</svg>
`,bs=class extends M.HTMLElement{constructor(){if(super(),ps(this,hs,void 0),ps(this,gs,vs),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=jt(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[O.MEDIA_CONTROLLER,k.MEDIA_PAUSED,k.MEDIA_LOADING,_s.LOADING_DELAY]}attributeChangedCallback(e,t,n){var r,i,a,o;e===_s.LOADING_DELAY&&t!==n?this.loadingDelay=Number(n):e===O.MEDIA_CONTROLLER&&(t&&((i=(r=fs(this,hs))?.unassociateElement)==null||i.call(r,this),ms(this,hs,null)),n&&this.isConnected&&(ms(this,hs,this.getRootNode()?.getElementById(n)),(o=(a=fs(this,hs))?.associateElement)==null||o.call(a,this)))}connectedCallback(){var e,t;let n=this.getAttribute(O.MEDIA_CONTROLLER);n&&(ms(this,hs,this.getRootNode()?.getElementById(n)),(t=(e=fs(this,hs))?.associateElement)==null||t.call(e,this))}disconnectedCallback(){var e,t;(t=(e=fs(this,hs))?.unassociateElement)==null||t.call(e,this),ms(this,hs,null)}get loadingDelay(){return fs(this,gs)}set loadingDelay(e){ms(this,gs,e);let{style:t}=N(this.shadowRoot,`:host`);t.setProperty(`--_loading-indicator-delay`,`var(--media-loading-indicator-transition-delay, ${e}ms)`)}get mediaPaused(){return I(this,k.MEDIA_PAUSED)}set mediaPaused(e){L(this,k.MEDIA_PAUSED,e)}get mediaLoading(){return I(this,k.MEDIA_LOADING)}set mediaLoading(e){L(this,k.MEDIA_LOADING,e)}get mediaController(){return R(this,O.MEDIA_CONTROLLER)}set mediaController(e){z(this,O.MEDIA_CONTROLLER,e)}get noAutohide(){return I(this,_s.NO_AUTOHIDE)}set noAutohide(e){L(this,_s.NO_AUTOHIDE,e)}};hs=new WeakMap,gs=new WeakMap,bs.shadowRootOptions={mode:`open`},bs.getTemplateHTML=function(e){return`
    <style>
      :host {
        display: var(--media-control-display, var(--media-loading-indicator-display, inline-block));
        vertical-align: middle;
        box-sizing: border-box;
        --_loading-indicator-delay: var(--media-loading-indicator-transition-delay, ${vs}ms);
      }

      #status {
        color: rgba(0,0,0,0);
        width: 0px;
        height: 0px;
      }

      :host slot[name=icon] > *,
      :host ::slotted([slot=icon]) {
        opacity: var(--media-loading-indicator-opacity, 0);
        transition: opacity 0.15s;
      }

      :host([${k.MEDIA_LOADING}]:not([${k.MEDIA_PAUSED}])) slot[name=icon] > *,
      :host([${k.MEDIA_LOADING}]:not([${k.MEDIA_PAUSED}])) ::slotted([slot=icon]) {
        opacity: var(--media-loading-indicator-opacity, 1);
        transition: opacity 0.15s var(--_loading-indicator-delay);
      }

      :host #status {
        visibility: var(--media-loading-indicator-opacity, hidden);
        transition: visibility 0.15s;
      }

      :host([${k.MEDIA_LOADING}]:not([${k.MEDIA_PAUSED}])) #status {
        visibility: var(--media-loading-indicator-opacity, visible);
        transition: visibility 0.15s var(--_loading-indicator-delay);
      }

      svg, img, ::slotted(svg), ::slotted(img) {
        width: var(--media-loading-indicator-icon-width);
        height: var(--media-loading-indicator-icon-height, 100px);
        fill: var(--media-icon-color, var(--media-primary-color, rgb(238 238 238)));
        vertical-align: middle;
      }
    </style>

    <slot name="icon">${ys}</slot>
    <div id="status" role="status" aria-live="polite">${C(`media loading`)}</div>
  `},M.customElements.get(`media-loading-indicator`)||M.customElements.define(`media-loading-indicator`,bs);var xs=bs,Ss=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M16.5 12A4.5 4.5 0 0 0 14 8v2.18l2.45 2.45a4.22 4.22 0 0 0 .05-.63Zm2.5 0a6.84 6.84 0 0 1-.54 2.64L20 16.15A8.8 8.8 0 0 0 21 12a9 9 0 0 0-7-8.77v2.06A7 7 0 0 1 19 12ZM4.27 3 3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25A6.92 6.92 0 0 1 14 18.7v2.06A9 9 0 0 0 17.69 19l2 2.05L21 19.73l-9-9L4.27 3ZM12 4 9.91 6.09 12 8.18V4Z"/>
</svg>`,Cs=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M3 9v6h4l5 5V4L7 9H3Zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.47 4.47 0 0 0 2.5-4Z"/>
</svg>`,ws=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M3 9v6h4l5 5V4L7 9H3Zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.47 4.47 0 0 0 2.5-4ZM14 3.23v2.06a7 7 0 0 1 0 13.42v2.06a9 9 0 0 0 0-17.54Z"/>
</svg>`,Ts=e=>{let t=e.mediaVolumeLevel===`off`?C(`unmute`):C(`mute`);e.setAttribute(`aria-label`,t)},Es=class extends K{static get observedAttributes(){return[...super.observedAttributes,k.MEDIA_VOLUME_LEVEL]}connectedCallback(){super.connectedCallback(),Ts(this)}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),e===k.MEDIA_VOLUME_LEVEL&&Ts(this)}get mediaVolumeLevel(){return R(this,k.MEDIA_VOLUME_LEVEL)}set mediaVolumeLevel(e){z(this,k.MEDIA_VOLUME_LEVEL,e)}handleClick(){let e=this.mediaVolumeLevel===`off`?D.MEDIA_UNMUTE_REQUEST:D.MEDIA_MUTE_REQUEST;this.dispatchEvent(new M.CustomEvent(e,{composed:!0,bubbles:!0}))}};Es.getSlotTemplateHTML=function(e){return`
    <style>
      :host(:not([${k.MEDIA_VOLUME_LEVEL}])) slot[name=icon] slot:not([name=high]),
      :host([${k.MEDIA_VOLUME_LEVEL}=high]) slot[name=icon] slot:not([name=high]) {
        display: none !important;
      }

      :host([${k.MEDIA_VOLUME_LEVEL}=off]) slot[name=icon] slot:not([name=off]) {
        display: none !important;
      }

      :host([${k.MEDIA_VOLUME_LEVEL}=low]) slot[name=icon] slot:not([name=low]) {
        display: none !important;
      }

      :host([${k.MEDIA_VOLUME_LEVEL}=medium]) slot[name=icon] slot:not([name=medium]) {
        display: none !important;
      }

      :host(:not([${k.MEDIA_VOLUME_LEVEL}=off])) slot[name=tooltip-unmute],
      :host([${k.MEDIA_VOLUME_LEVEL}=off]) slot[name=tooltip-mute] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="off">${Ss}</slot>
      <slot name="low">${Cs}</slot>
      <slot name="medium">${Cs}</slot>
      <slot name="high">${ws}</slot>
    </slot>
  `},Es.getTooltipContentHTML=function(){return`
    <slot name="tooltip-mute">${C(`Mute`)}</slot>
    <slot name="tooltip-unmute">${C(`Unmute`)}</slot>
  `},M.customElements.get(`media-mute-button`)||M.customElements.define(`media-mute-button`,Es);var Ds=Es,Os=`<svg aria-hidden="true" viewBox="0 0 28 24">
  <path d="M24 3H4a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h20a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1Zm-1 16H5V5h18v14Zm-3-8h-7v5h7v-5Z"/>
</svg>`,ks=e=>{let t=e.mediaIsPip?C(`exit picture in picture mode`):C(`enter picture in picture mode`);e.setAttribute(`aria-label`,t)},As=class extends K{static get observedAttributes(){return[...super.observedAttributes,k.MEDIA_IS_PIP,k.MEDIA_PIP_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),ks(this)}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),e===k.MEDIA_IS_PIP&&ks(this)}get mediaPipUnavailable(){return R(this,k.MEDIA_PIP_UNAVAILABLE)}set mediaPipUnavailable(e){z(this,k.MEDIA_PIP_UNAVAILABLE,e)}get mediaIsPip(){return I(this,k.MEDIA_IS_PIP)}set mediaIsPip(e){L(this,k.MEDIA_IS_PIP,e)}handleClick(){let e=this.mediaIsPip?D.MEDIA_EXIT_PIP_REQUEST:D.MEDIA_ENTER_PIP_REQUEST;this.dispatchEvent(new M.CustomEvent(e,{composed:!0,bubbles:!0}))}};As.getSlotTemplateHTML=function(e){return`
    <style>
      :host([${k.MEDIA_IS_PIP}]) slot[name=icon] slot:not([name=exit]) {
        display: none !important;
      }

      :host(:not([${k.MEDIA_IS_PIP}])) slot[name=icon] slot:not([name=enter]) {
        display: none !important;
      }

      :host([${k.MEDIA_IS_PIP}]) slot[name=tooltip-enter],
      :host(:not([${k.MEDIA_IS_PIP}])) slot[name=tooltip-exit] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="enter">${Os}</slot>
      <slot name="exit">${Os}</slot>
    </slot>
  `},As.getTooltipContentHTML=function(){return`
    <slot name="tooltip-enter">${C(`Enter picture in picture mode`)}</slot>
    <slot name="tooltip-exit">${C(`Exit picture in picture mode`)}</slot>
  `},M.customElements.get(`media-pip-button`)||M.customElements.define(`media-pip-button`,As);var js=As,Ms=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},Ns=(e,t,n)=>(Ms(e,t,`read from private field`),n?n.call(e):t.get(e)),Ps=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},Fs,Is={RATES:`rates`},Ls=[1,1.2,1.5,1.7,2];function Rs(e){return Math.round(e*100)/100}var zs=class extends K{constructor(){super(),Ps(this,Fs,new Cr(this,Is.RATES,{defaultValue:Ls})),this.container=this.shadowRoot.querySelector(`slot[name="icon"]`),this.container.innerHTML=`${Rs(this.mediaPlaybackRate??1)}x`}static get observedAttributes(){return[...super.observedAttributes,k.MEDIA_PLAYBACK_RATE,Is.RATES]}attributeChangedCallback(e,t,n){if(super.attributeChangedCallback(e,t,n),e===Is.RATES&&(Ns(this,Fs).value=n),e===k.MEDIA_PLAYBACK_RATE){let e=n?+n:NaN,t=Rs(Number.isNaN(e)?1:e);this.container.innerHTML=`${t}x`,this.setAttribute(`aria-label`,C(`Playback rate {playbackRate}`,{playbackRate:t}))}}get rates(){return Ns(this,Fs)}set rates(e){e?Array.isArray(e)?Ns(this,Fs).value=e.join(` `):typeof e==`string`&&(Ns(this,Fs).value=e):Ns(this,Fs).value=``}get mediaPlaybackRate(){return P(this,k.MEDIA_PLAYBACK_RATE,1)}set mediaPlaybackRate(e){F(this,k.MEDIA_PLAYBACK_RATE,e)}handleClick(){let e=Array.from(Ns(this,Fs).values(),e=>+e).sort((e,t)=>e-t),t=e.find(e=>e>this.mediaPlaybackRate)??e[0]??1,n=new M.CustomEvent(D.MEDIA_PLAYBACK_RATE_REQUEST,{composed:!0,bubbles:!0,detail:t});this.dispatchEvent(n)}};Fs=new WeakMap,zs.getSlotTemplateHTML=function(e){return`
    <style>
      :host {
        min-width: 5ch;
        padding: var(--media-button-padding, var(--media-control-padding, 10px 5px));
      }
    </style>
    <slot name="icon">${e.mediaplaybackrate?Rs(+e.mediaplaybackrate):1}x</slot>
  `},zs.getTooltipContentHTML=function(){return C(`Playback rate`)},M.customElements.get(`media-playback-rate-button`)||M.customElements.define(`media-playback-rate-button`,zs);var Bs=zs,Vs=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="m6 21 15-9L6 3v18Z"/>
</svg>`,Hs=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M6 20h4V4H6v16Zm8-16v16h4V4h-4Z"/>
</svg>`,Us=e=>{let t=e.mediaPaused?C(`play`):C(`pause`);e.setAttribute(`aria-label`,t)},Ws=class extends K{static get observedAttributes(){return[...super.observedAttributes,k.MEDIA_PAUSED,k.MEDIA_ENDED]}connectedCallback(){super.connectedCallback(),Us(this)}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),(e===k.MEDIA_PAUSED||e===k.MEDIA_LANG)&&Us(this)}get mediaPaused(){return I(this,k.MEDIA_PAUSED)}set mediaPaused(e){L(this,k.MEDIA_PAUSED,e)}handleClick(){let e=this.mediaPaused?D.MEDIA_PLAY_REQUEST:D.MEDIA_PAUSE_REQUEST;this.dispatchEvent(new M.CustomEvent(e,{composed:!0,bubbles:!0}))}};Ws.getSlotTemplateHTML=function(e){return`
    <style>
      :host([${k.MEDIA_PAUSED}]) slot[name=pause],
      :host(:not([${k.MEDIA_PAUSED}])) slot[name=play] {
        display: none !important;
      }

      :host([${k.MEDIA_PAUSED}]) slot[name=tooltip-pause],
      :host(:not([${k.MEDIA_PAUSED}])) slot[name=tooltip-play] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="play">${Vs}</slot>
      <slot name="pause">${Hs}</slot>
    </slot>
  `},Ws.getTooltipContentHTML=function(){return`
    <slot name="tooltip-play">${C(`Play`)}</slot>
    <slot name="tooltip-pause">${C(`Pause`)}</slot>
  `},M.customElements.get(`media-play-button`)||M.customElements.define(`media-play-button`,Ws);var Gs=Ws,Ks={PLACEHOLDER_SRC:`placeholdersrc`,SRC:`src`},qs=e=>{e.style.removeProperty(`background-image`)},Js=(e,t)=>{e.style[`background-image`]=`url('${t}')`},Ys=class extends M.HTMLElement{static get observedAttributes(){return[Ks.PLACEHOLDER_SRC,Ks.SRC]}constructor(){if(super(),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=jt(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}this.image=this.shadowRoot.querySelector(`#image`)}attributeChangedCallback(e,t,n){e===Ks.SRC&&(n==null?this.image.removeAttribute(Ks.SRC):this.image.setAttribute(Ks.SRC,n)),e===Ks.PLACEHOLDER_SRC&&(n==null?qs(this.image):Js(this.image,n))}get placeholderSrc(){return R(this,Ks.PLACEHOLDER_SRC)}set placeholderSrc(e){z(this,Ks.SRC,e)}get src(){return R(this,Ks.SRC)}set src(e){z(this,Ks.SRC,e)}};Ys.shadowRootOptions={mode:`open`},Ys.getTemplateHTML=function(e){return`
    <style>
      :host {
        pointer-events: none;
        display: var(--media-poster-image-display, inline-block);
        box-sizing: border-box;
      }

      img {
        max-width: 100%;
        max-height: 100%;
        min-width: 100%;
        min-height: 100%;
        background-repeat: no-repeat;
        background-position: var(--media-poster-image-background-position, var(--media-object-position, center));
        background-size: var(--media-poster-image-background-size, var(--media-object-fit, contain));
        object-fit: var(--media-object-fit, contain);
        object-position: var(--media-object-position, center);
      }
    </style>

    <img part="poster img" aria-hidden="true" id="image"/>
  `},M.customElements.get(`media-poster-image`)||M.customElements.define(`media-poster-image`,Ys);var Xs=Ys,Zs=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},Qs=(e,t,n)=>(Zs(e,t,`read from private field`),n?n.call(e):t.get(e)),$s=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},ec=(e,t,n,r)=>(Zs(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),tc,nc=class extends To{constructor(){super(),$s(this,tc,void 0),ec(this,tc,this.shadowRoot.querySelector(`slot`))}static get observedAttributes(){return[...super.observedAttributes,k.MEDIA_PREVIEW_CHAPTER,k.MEDIA_LANG]}attributeChangedCallback(e,t,n){if(super.attributeChangedCallback(e,t,n),(e===k.MEDIA_PREVIEW_CHAPTER||e===k.MEDIA_LANG)&&n!==t&&n!=null){if(Qs(this,tc).textContent=n,n!==``){let e=C(`chapter: {chapterName}`,{chapterName:n});this.setAttribute(`aria-valuetext`,e)}else this.removeAttribute(`aria-valuetext`)}}get mediaPreviewChapter(){return R(this,k.MEDIA_PREVIEW_CHAPTER)}set mediaPreviewChapter(e){z(this,k.MEDIA_PREVIEW_CHAPTER,e)}};tc=new WeakMap,M.customElements.get(`media-preview-chapter-display`)||M.customElements.define(`media-preview-chapter-display`,nc);var rc=nc,ic=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},ac=(e,t,n)=>(ic(e,t,`read from private field`),n?n.call(e):t.get(e)),oc=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},sc=(e,t,n,r)=>(ic(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),cc,lc=class extends M.HTMLElement{constructor(){if(super(),oc(this,cc,void 0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=jt(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[O.MEDIA_CONTROLLER,k.MEDIA_PREVIEW_IMAGE,k.MEDIA_PREVIEW_COORDS]}connectedCallback(){var e,t;let n=this.getAttribute(O.MEDIA_CONTROLLER);n&&(sc(this,cc,this.getRootNode()?.getElementById(n)),(t=(e=ac(this,cc))?.associateElement)==null||t.call(e,this))}disconnectedCallback(){var e,t;(t=(e=ac(this,cc))?.unassociateElement)==null||t.call(e,this),sc(this,cc,null)}attributeChangedCallback(e,t,n){var r,i,a,o;[k.MEDIA_PREVIEW_IMAGE,k.MEDIA_PREVIEW_COORDS].includes(e)&&this.update(),e===O.MEDIA_CONTROLLER&&(t&&((i=(r=ac(this,cc))?.unassociateElement)==null||i.call(r,this),sc(this,cc,null)),n&&this.isConnected&&(sc(this,cc,this.getRootNode()?.getElementById(n)),(o=(a=ac(this,cc))?.associateElement)==null||o.call(a,this)))}get mediaPreviewImage(){return R(this,k.MEDIA_PREVIEW_IMAGE)}set mediaPreviewImage(e){z(this,k.MEDIA_PREVIEW_IMAGE,e)}get mediaPreviewCoords(){let e=this.getAttribute(k.MEDIA_PREVIEW_COORDS);if(e)return e.split(/\s+/).map(e=>+e)}set mediaPreviewCoords(e){e?this.setAttribute(k.MEDIA_PREVIEW_COORDS,e.join(` `)):this.removeAttribute(k.MEDIA_PREVIEW_COORDS)}update(){let e=this.mediaPreviewCoords,t=this.mediaPreviewImage;if(!(e&&t))return;let[n,r,i,a]=e,o=t.split(`#`)[0],s=getComputedStyle(this),{maxWidth:c,maxHeight:l,minWidth:u,minHeight:d}=s,f=s.getPropertyValue(`--media-preview-thumbnail-object-fit`).trim()||`contain`,p,m;if(f===`fill`){let e=parseInt(c)/i,t=parseInt(l)/a,n=parseInt(u)/i,r=parseInt(d)/a;p=e<1?e:Math.max(e,n),m=t<1?t:Math.max(t,r)}else{let e=Math.min(parseInt(c)/i,parseInt(l)/a),t=Math.max(parseInt(u)/i,parseInt(d)/a),n=e<1?e:t>1?t:1;p=n,m=n}let{style:h}=N(this.shadowRoot,`:host`),g=N(this.shadowRoot,`img`).style,_=this.shadowRoot.querySelector(`img`),ee=Math.min(p,m)<1?`min`:`max`;h.setProperty(`${ee}-width`,`initial`,`important`),h.setProperty(`${ee}-height`,`initial`,`important`),h.width=`${i*p}px`,h.height=`${a*m}px`;let v=()=>{g.width=`${this.imgWidth*p}px`,g.height=`${this.imgHeight*m}px`,g.display=`block`};_.src!==o&&(_.onload=()=>{this.imgWidth=_.naturalWidth,this.imgHeight=_.naturalHeight,v(),_.onload=null},_.src=o,v()),v(),g.transform=`translate(-${n*p}px, -${r*m}px)`}};cc=new WeakMap,lc.shadowRootOptions={mode:`open`},lc.getTemplateHTML=function(e){return`
    <style>
      :host {
        box-sizing: border-box;
        display: var(--media-control-display, var(--media-preview-thumbnail-display, inline-block));
        overflow: hidden;
      }

      img {
        display: none;
        position: relative;
      }
    </style>
    <img crossorigin loading="eager" decoding="async">
  `},M.customElements.get(`media-preview-thumbnail`)||M.customElements.define(`media-preview-thumbnail`,lc);var uc=lc,dc=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},fc=(e,t,n)=>(dc(e,t,`read from private field`),n?n.call(e):t.get(e)),pc=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},mc=(e,t,n,r)=>(dc(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),hc,gc=class extends To{constructor(){super(),pc(this,hc,void 0),mc(this,hc,this.shadowRoot.querySelector(`slot`)),fc(this,hc).textContent=gt(0)}static get observedAttributes(){return[...super.observedAttributes,k.MEDIA_PREVIEW_TIME]}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),e===k.MEDIA_PREVIEW_TIME&&n!=null&&(fc(this,hc).textContent=gt(parseFloat(n)))}get mediaPreviewTime(){return P(this,k.MEDIA_PREVIEW_TIME)}set mediaPreviewTime(e){F(this,k.MEDIA_PREVIEW_TIME,e)}};hc=new WeakMap,M.customElements.get(`media-preview-time-display`)||M.customElements.define(`media-preview-time-display`,gc);var _c=gc,vc={SEEK_OFFSET:`seekoffset`},yc=30,bc=e=>`
  <svg aria-hidden="true" viewBox="0 0 20 24">
    <defs>
      <style>.text{font-size:8px;font-family:Arial-BoldMT, Arial;font-weight:700;}</style>
    </defs>
    <text class="text value" transform="translate(2.18 19.87)">${e}</text>
    <path d="M10 6V3L4.37 7 10 10.94V8a5.54 5.54 0 0 1 1.9 10.48v2.12A7.5 7.5 0 0 0 10 6Z"/>
  </svg>`,xc=(e,t)=>{e.setAttribute(`aria-label`,C(`seek back {seekOffset} seconds`,{seekOffset:t}))},Sc=0,Cc=class extends K{static get observedAttributes(){return[...super.observedAttributes,k.MEDIA_CURRENT_TIME,vc.SEEK_OFFSET]}connectedCallback(){super.connectedCallback(),this.seekOffset=P(this,vc.SEEK_OFFSET,yc)}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),xc(this,this.seekOffset),e===vc.SEEK_OFFSET&&(this.seekOffset=P(this,vc.SEEK_OFFSET,yc))}get seekOffset(){return P(this,vc.SEEK_OFFSET,yc)}set seekOffset(e){F(this,vc.SEEK_OFFSET,e),this.setAttribute(`aria-label`,C(`seek back {seekOffset} seconds`,{seekOffset:this.seekOffset})),Pt(It(this,`icon`),this.seekOffset)}get mediaCurrentTime(){return P(this,k.MEDIA_CURRENT_TIME,Sc)}set mediaCurrentTime(e){F(this,k.MEDIA_CURRENT_TIME,e)}handleClick(){let e=Math.max(this.mediaCurrentTime-this.seekOffset,0),t=new M.CustomEvent(D.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:e});this.dispatchEvent(t)}};Cc.getSlotTemplateHTML=function(e,t){return`
    <slot name="icon">${bc(t.seekOffset)}</slot>
  `},Cc.getTooltipContentHTML=function(){return C(`Seek backward`)},M.customElements.get(`media-seek-backward-button`)||M.customElements.define(`media-seek-backward-button`,Cc);var wc=Cc,Tc={SEEK_OFFSET:`seekoffset`},Ec=30,Dc=e=>`
  <svg aria-hidden="true" viewBox="0 0 20 24">
    <defs>
      <style>.text{font-size:8px;font-family:Arial-BoldMT, Arial;font-weight:700;}</style>
    </defs>
    <text class="text value" transform="translate(8.9 19.87)">${e}</text>
    <path d="M10 6V3l5.61 4L10 10.94V8a5.54 5.54 0 0 0-1.9 10.48v2.12A7.5 7.5 0 0 1 10 6Z"/>
  </svg>`,Oc=(e,t)=>{e.setAttribute(`aria-label`,C(`seek forward {seekOffset} seconds`,{seekOffset:t}))},kc=0,Ac=class extends K{static get observedAttributes(){return[...super.observedAttributes,k.MEDIA_CURRENT_TIME,Tc.SEEK_OFFSET]}connectedCallback(){super.connectedCallback(),this.seekOffset=P(this,Tc.SEEK_OFFSET,Ec)}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),Oc(this,this.seekOffset),e===Tc.SEEK_OFFSET&&(this.seekOffset=P(this,Tc.SEEK_OFFSET,Ec))}get seekOffset(){return P(this,Tc.SEEK_OFFSET,Ec)}set seekOffset(e){F(this,Tc.SEEK_OFFSET,e),this.setAttribute(`aria-label`,C(`seek forward {seekOffset} seconds`,{seekOffset:this.seekOffset})),Pt(It(this,`icon`),this.seekOffset)}get mediaCurrentTime(){return P(this,k.MEDIA_CURRENT_TIME,kc)}set mediaCurrentTime(e){F(this,k.MEDIA_CURRENT_TIME,e)}handleClick(){let e=this.mediaCurrentTime+this.seekOffset,t=new M.CustomEvent(D.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:e});this.dispatchEvent(t)}};Ac.getSlotTemplateHTML=function(e,t){return`
    <slot name="icon">${Dc(t.seekOffset)}</slot>
  `},Ac.getTooltipContentHTML=function(){return C(`Seek forward`)},M.customElements.get(`media-seek-forward-button`)||M.customElements.define(`media-seek-forward-button`,Ac);var jc=Ac,Mc=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},Nc=(e,t,n)=>(Mc(e,t,`read from private field`),n?n.call(e):t.get(e)),Pc=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},Fc=(e,t,n,r)=>(Mc(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),Ic=(e,t,n)=>(Mc(e,t,`access private method`),n),Lc,Rc,zc,Bc,Vc,Hc,Uc,Wc,Gc,Kc,qc,Jc={REMAINING:`remaining`,SHOW_DURATION:`showduration`,NO_TOGGLE:`notoggle`},Yc=[...Object.values(Jc),k.MEDIA_CURRENT_TIME,k.MEDIA_DURATION,k.MEDIA_SEEKABLE],Xc=[`Enter`,` `],Zc=`&nbsp;/&nbsp;`,Qc=(e,{timesSep:t=Zc}={})=>{let n=e.mediaCurrentTime??0,[,r]=e.mediaSeekable??[],i=0;Number.isFinite(e.mediaDuration)?i=e.mediaDuration:Number.isFinite(r)&&(i=r);let a=e.remaining?gt(0-(i-n)):gt(n);return e.showDuration?`${a}${t}${gt(i)}`:a},$c=e=>{let t=e.mediaCurrentTime,[,n]=e.mediaSeekable??[],r=null;if(Number.isFinite(e.mediaDuration)?r=e.mediaDuration:Number.isFinite(n)&&(r=n),t==null||r===null){e.setAttribute(`aria-description`,C(`video not loaded, unknown time.`));return}let i=e.remaining?ht(0-(r-t)):ht(t);if(!e.showDuration){e.setAttribute(`aria-description`,i);return}let a=C(`{currentTime} of {totalTime}`,{currentTime:i,totalTime:ht(r)});e.setAttribute(`aria-description`,a)},el=e=>{e.setAttribute(`aria-label`,C(`playback time`))},tl=class extends To{constructor(){super(),Pc(this,Bc),Pc(this,Hc),Pc(this,Wc),Pc(this,Kc),Pc(this,Lc,void 0),Pc(this,Rc,null),Pc(this,zc,e=>{let{metaKey:t,altKey:n,key:r}=e;t||n||!Xc.includes(r)?this.removeEventListener(`keyup`,Nc(this,Rc)):this.addEventListener(`keyup`,Nc(this,Rc))}),Fc(this,Lc,this.shadowRoot.querySelector(`slot`)),Nc(this,Lc).innerHTML=`${Qc(this)}`}static get observedAttributes(){return[...super.observedAttributes,...Yc,`disabled`]}connectedCallback(){let{style:e}=N(this.shadowRoot,`:host(:hover:not([notoggle]))`);e.setProperty(`cursor`,`var(--media-cursor, pointer)`),e.setProperty(`background`,`var(--media-control-hover-background, rgba(50 50 70 / .7))`),this.setAttribute(`aria-label`,C(`playback time`)),Ic(this,Wc,Gc).call(this),super.connectedCallback()}toggleTimeDisplay(){this.noToggle||(this.hasAttribute(`remaining`)?this.removeAttribute(`remaining`):this.setAttribute(`remaining`,``))}disconnectedCallback(){this.disable(),Ic(this,Hc,Uc).call(this),super.disconnectedCallback()}attributeChangedCallback(e,t,n){el(this),Yc.includes(e)?this.update():e===`disabled`&&n!==t?n==null?Ic(this,Wc,Gc).call(this):Ic(this,Kc,qc).call(this):e===Jc.NO_TOGGLE&&n!==t&&(this.noToggle?Ic(this,Kc,qc).call(this):Ic(this,Wc,Gc).call(this)),super.attributeChangedCallback(e,t,n)}enable(){this.noToggle||(this.tabIndex=0)}disable(){this.tabIndex=-1}get remaining(){return I(this,Jc.REMAINING)}set remaining(e){L(this,Jc.REMAINING,e)}get showDuration(){return I(this,Jc.SHOW_DURATION)}set showDuration(e){L(this,Jc.SHOW_DURATION,e)}get noToggle(){return I(this,Jc.NO_TOGGLE)}set noToggle(e){L(this,Jc.NO_TOGGLE,e)}get mediaDuration(){return P(this,k.MEDIA_DURATION)}set mediaDuration(e){F(this,k.MEDIA_DURATION,e)}get mediaCurrentTime(){return P(this,k.MEDIA_CURRENT_TIME)}set mediaCurrentTime(e){F(this,k.MEDIA_CURRENT_TIME,e)}get mediaSeekable(){let e=this.getAttribute(k.MEDIA_SEEKABLE);if(e)return e.split(`:`).map(e=>+e)}set mediaSeekable(e){e==null?this.removeAttribute(k.MEDIA_SEEKABLE):this.setAttribute(k.MEDIA_SEEKABLE,e.join(`:`))}update(){let e=Qc(this);$c(this),e!==Nc(this,Lc).innerHTML&&(Nc(this,Lc).innerHTML=e)}};Lc=new WeakMap,Rc=new WeakMap,zc=new WeakMap,Bc=new WeakSet,Vc=function(){Nc(this,Rc)||(Fc(this,Rc,e=>{let{key:t}=e;Xc.includes(t)?this.toggleTimeDisplay():this.removeEventListener(`keyup`,Nc(this,Rc))}),this.addEventListener(`keydown`,Nc(this,zc)),this.addEventListener(`click`,this.toggleTimeDisplay))},Hc=new WeakSet,Uc=function(){Nc(this,Rc)&&(this.removeEventListener(`keyup`,Nc(this,Rc)),this.removeEventListener(`keydown`,Nc(this,zc)),this.removeEventListener(`click`,this.toggleTimeDisplay),Fc(this,Rc,null))},Wc=new WeakSet,Gc=function(){!this.noToggle&&!this.hasAttribute(`disabled`)&&(this.setAttribute(`role`,`button`),this.enable(),Ic(this,Bc,Vc).call(this))},Kc=new WeakSet,qc=function(){this.removeAttribute(`role`),this.disable(),Ic(this,Hc,Uc).call(this)},tl.getSlotTemplateHTML=function(e,t){return`
    <slot>${Qc(t)}</slot>
  `},M.customElements.get(`media-time-display`)||M.customElements.define(`media-time-display`,tl);var nl=tl,rl=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},il=(e,t,n)=>(rl(e,t,`read from private field`),n?n.call(e):t.get(e)),al=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},ol=(e,t,n,r)=>(rl(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),sl=(e,t,n,r)=>({set _(r){ol(e,t,r,n)},get _(){return il(e,t,r)}}),cl,ll,ul,dl,fl,pl,ml,hl,gl,_l,vl=class{constructor(e,t,n){al(this,cl,void 0),al(this,ll,void 0),al(this,ul,void 0),al(this,dl,void 0),al(this,fl,void 0),al(this,pl,void 0),al(this,ml,void 0),al(this,hl,void 0),al(this,gl,0),al(this,_l,(e=performance.now())=>{ol(this,gl,requestAnimationFrame(il(this,_l))),ol(this,dl,performance.now()-il(this,ul));let t=1e3/this.fps;if(il(this,dl)>t){ol(this,ul,e-il(this,dl)%t);let n=1e3/((e-il(this,ll))/++sl(this,fl)._),r=(e-il(this,pl))/1e3/this.duration,i=il(this,ml)+r*this.playbackRate;i-il(this,cl).valueAsNumber>0?ol(this,hl,this.playbackRate/this.duration/n):(ol(this,hl,.995*il(this,hl)),i=il(this,cl).valueAsNumber+il(this,hl)),this.callback(i)}}),ol(this,cl,e),this.callback=t,this.fps=n}start(){il(this,gl)===0&&(ol(this,ul,performance.now()),ol(this,ll,il(this,ul)),ol(this,fl,0),il(this,_l).call(this))}stop(){il(this,gl)!==0&&(cancelAnimationFrame(il(this,gl)),ol(this,gl,0))}update({start:e,duration:t,playbackRate:n}){let r=e-il(this,cl).valueAsNumber,i=Math.abs(t-this.duration);(r>0||r<-.5/t||i>=.5)&&this.callback(e),ol(this,ml,e),ol(this,pl,performance.now()),this.duration=t,this.playbackRate=n}};cl=new WeakMap,ll=new WeakMap,ul=new WeakMap,dl=new WeakMap,fl=new WeakMap,pl=new WeakMap,ml=new WeakMap,hl=new WeakMap,gl=new WeakMap,_l=new WeakMap;var yl=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},J=(e,t,n)=>(yl(e,t,`read from private field`),n?n.call(e):t.get(e)),bl=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},xl=(e,t,n,r)=>(yl(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),Sl=(e,t,n)=>(yl(e,t,`access private method`),n),Cl,wl,Tl,El,Dl,Ol,kl,Al,jl,Ml,Nl,Pl,Fl,Il,Ll,Rl,zl,Bl,Vl,Hl,Ul,Wl,Gl,Kl,ql,Jl,Yl=e=>{let t=e.range,n=ht(+Zl(e)),r=ht(+e.mediaSeekableEnd),i=n&&r?C(`{currentTime} of {totalTime}`,{currentTime:n,totalTime:r}):C(`video not loaded, unknown time.`);t.setAttribute(`aria-valuetext`,i)},Xl=(e,t=e.mediaCurrentTime)=>{let n=Number.isFinite(e.mediaSeekableStart)?e.mediaSeekableStart:0,r=Number.isFinite(e.mediaDuration)?e.mediaDuration:e.mediaSeekableEnd;if(Number.isNaN(r))return 0;let i=(t-n)/(r-n);return Math.max(0,Math.min(i,1))},Zl=(e,t=e.range.valueAsNumber)=>{let n=Number.isFinite(e.mediaSeekableStart)?e.mediaSeekableStart:0,r=Number.isFinite(e.mediaDuration)?e.mediaDuration:e.mediaSeekableEnd;return Number.isNaN(r)?0:t*(r-n)+n},Ql=class extends uo{constructor(){super(),bl(this,Pl),bl(this,Ll),bl(this,zl),bl(this,Vl),bl(this,Ul),bl(this,Gl),bl(this,ql),bl(this,Cl,null),bl(this,wl,void 0),bl(this,Tl,void 0),bl(this,El,void 0),bl(this,Dl,void 0),bl(this,Ol,void 0),bl(this,kl,void 0),bl(this,Al,void 0),bl(this,jl,void 0),bl(this,Ml,void 0),bl(this,Nl,()=>{Sl(this,Pl,Fl).call(this)?J(this,wl).start():J(this,wl).stop()}),bl(this,Il,e=>{this.dragging||(lt(e)&&(this.range.valueAsNumber=e),J(this,Ml)||this.updateBar())}),this.shadowRoot.querySelector(`#track`).insertAdjacentHTML(`afterbegin`,`<div id="buffered" part="buffered"></div>`),xl(this,Tl,this.shadowRoot.querySelectorAll(`[part~="box"]`)),xl(this,Dl,this.shadowRoot.querySelector(`[part~="preview-box"]`)),xl(this,Ol,this.shadowRoot.querySelector(`[part~="current-box"]`));let e=getComputedStyle(this);xl(this,kl,parseInt(e.getPropertyValue(`--media-box-padding-left`))),xl(this,Al,parseInt(e.getPropertyValue(`--media-box-padding-right`))),xl(this,wl,new vl(this.range,J(this,Il),60))}static get observedAttributes(){return[...super.observedAttributes,k.MEDIA_PAUSED,k.MEDIA_DURATION,k.MEDIA_SEEKABLE,k.MEDIA_CURRENT_TIME,k.MEDIA_PREVIEW_IMAGE,k.MEDIA_PREVIEW_TIME,k.MEDIA_PREVIEW_CHAPTER,k.MEDIA_BUFFERED,k.MEDIA_PLAYBACK_RATE,k.MEDIA_LOADING,k.MEDIA_ENDED]}connectedCallback(){var e;super.connectedCallback(),this.range.setAttribute(`aria-label`,C(`seek`)),J(this,Nl).call(this),xl(this,Cl,this.getRootNode()),(e=J(this,Cl))==null||e.addEventListener(`transitionstart`,this)}disconnectedCallback(){var e;super.disconnectedCallback(),J(this,wl).stop(),(e=J(this,Cl))==null||e.removeEventListener(`transitionstart`,this),xl(this,Cl,null)}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),t!=n&&(e===k.MEDIA_CURRENT_TIME||e===k.MEDIA_PAUSED||e===k.MEDIA_ENDED||e===k.MEDIA_LOADING||e===k.MEDIA_DURATION||e===k.MEDIA_SEEKABLE?(J(this,wl).update({start:Xl(this),duration:this.mediaSeekableEnd-this.mediaSeekableStart,playbackRate:this.mediaPlaybackRate}),J(this,Nl).call(this),Yl(this)):e===k.MEDIA_BUFFERED&&this.updateBufferedBar(),(e===k.MEDIA_DURATION||e===k.MEDIA_SEEKABLE)&&(this.mediaChaptersCues=J(this,jl),this.updateBar()))}get mediaChaptersCues(){return J(this,jl)}set mediaChaptersCues(e){xl(this,jl,e),this.updateSegments(J(this,jl)?.map(e=>({start:Xl(this,e.startTime),end:Xl(this,e.endTime)})))}get mediaPaused(){return I(this,k.MEDIA_PAUSED)}set mediaPaused(e){L(this,k.MEDIA_PAUSED,e)}get mediaLoading(){return I(this,k.MEDIA_LOADING)}set mediaLoading(e){L(this,k.MEDIA_LOADING,e)}get mediaDuration(){return P(this,k.MEDIA_DURATION)}set mediaDuration(e){F(this,k.MEDIA_DURATION,e)}get mediaCurrentTime(){return P(this,k.MEDIA_CURRENT_TIME)}set mediaCurrentTime(e){F(this,k.MEDIA_CURRENT_TIME,e)}get mediaPlaybackRate(){return P(this,k.MEDIA_PLAYBACK_RATE,1)}set mediaPlaybackRate(e){F(this,k.MEDIA_PLAYBACK_RATE,e)}get mediaBuffered(){let e=this.getAttribute(k.MEDIA_BUFFERED);return e?e.split(` `).map(e=>e.split(`:`).map(e=>+e)):[]}set mediaBuffered(e){if(!e){this.removeAttribute(k.MEDIA_BUFFERED);return}let t=e.map(e=>e.join(`:`)).join(` `);this.setAttribute(k.MEDIA_BUFFERED,t)}get mediaSeekable(){let e=this.getAttribute(k.MEDIA_SEEKABLE);if(e)return e.split(`:`).map(e=>+e)}set mediaSeekable(e){e==null?this.removeAttribute(k.MEDIA_SEEKABLE):this.setAttribute(k.MEDIA_SEEKABLE,e.join(`:`))}get mediaSeekableEnd(){let[,e=this.mediaDuration]=this.mediaSeekable??[];return e}get mediaSeekableStart(){let[e=0]=this.mediaSeekable??[];return e}get mediaPreviewImage(){return R(this,k.MEDIA_PREVIEW_IMAGE)}set mediaPreviewImage(e){z(this,k.MEDIA_PREVIEW_IMAGE,e)}get mediaPreviewTime(){return P(this,k.MEDIA_PREVIEW_TIME)}set mediaPreviewTime(e){F(this,k.MEDIA_PREVIEW_TIME,e)}get mediaEnded(){return I(this,k.MEDIA_ENDED)}set mediaEnded(e){L(this,k.MEDIA_ENDED,e)}updateBar(){super.updateBar(),this.updateBufferedBar(),this.updateCurrentBox()}updateBufferedBar(){let e=this.mediaBuffered;if(!e.length)return;let t;if(this.mediaEnded)t=1;else{let n=this.mediaCurrentTime,[,r=this.mediaSeekableStart]=e.find(([e,t])=>e<=n&&n<=t)??[];t=Xl(this,r)}let{style:n}=N(this.shadowRoot,`#buffered`);n.setProperty(`width`,`${t*100}%`)}updateCurrentBox(){if(!this.shadowRoot.querySelector(`slot[name="current"]`).assignedElements().length)return;let e=N(this.shadowRoot,`#current-rail`),t=N(this.shadowRoot,`[part~="current-box"]`),n=Sl(this,Ll,Rl).call(this,J(this,Ol)),r=Sl(this,zl,Bl).call(this,n,this.range.valueAsNumber),i=Sl(this,Vl,Hl).call(this,n,this.range.valueAsNumber);e.style.transform=`translateX(${r})`,e.style.setProperty(`--_range-width`,`${n.range.width}`),t.style.setProperty(`--_box-shift`,`${i}`),t.style.setProperty(`--_box-width`,`${n.box.width}px`),t.style.setProperty(`visibility`,`initial`)}handleEvent(e){switch(super.handleEvent(e),e.type){case`input`:Sl(this,ql,Jl).call(this);break;case`pointermove`:Sl(this,Ul,Wl).call(this,e);break;case`pointerup`:J(this,Ml)&&xl(this,Ml,!1);break;case`pointerdown`:xl(this,Ml,!0);break;case`pointerleave`:Sl(this,Gl,Kl).call(this,null);break;case`transitionstart`:Lt(e.target,this)&&setTimeout(()=>J(this,Nl).call(this),0)}}};Cl=new WeakMap,wl=new WeakMap,Tl=new WeakMap,El=new WeakMap,Dl=new WeakMap,Ol=new WeakMap,kl=new WeakMap,Al=new WeakMap,jl=new WeakMap,Ml=new WeakMap,Nl=new WeakMap,Pl=new WeakSet,Fl=function(){return this.isConnected&&!this.mediaPaused&&!this.mediaLoading&&!this.mediaEnded&&this.mediaSeekableEnd>0&&Vt(this)},Il=new WeakMap,Ll=new WeakSet,Rl=function(e){let t=((this.getAttribute(`bounds`)?Rt(this,`#${this.getAttribute(`bounds`)}`):this.parentElement)??this).getBoundingClientRect(),n=this.range.getBoundingClientRect(),r=e.offsetWidth;return{box:{width:r,min:-(n.left-t.left-r/2),max:t.right-n.left-r/2},bounds:t,range:n}},zl=new WeakSet,Bl=function(e,t){let n=`${t*100}%`,{width:r,min:i,max:a}=e.box;if(!r)return n;if(Number.isNaN(i)||(n=`max(calc(1 / var(--_range-width) * 100 * ${i}% + var(--media-box-padding-left)), ${n})`),!Number.isNaN(a)){let e=`calc(1 / var(--_range-width) * 100 * ${a}% - var(--media-box-padding-right))`;n=`min(${n}, ${e})`}return n},Vl=new WeakSet,Hl=function(e,t){let{width:n,min:r,max:i}=e.box,a=t*e.range.width;if(a<r+J(this,kl)){let t=e.range.left-e.bounds.left-J(this,kl);return`${a-n/2+t}px`}if(a>i-J(this,Al)){let t=e.bounds.right-e.range.right-J(this,Al);return`${a+n/2-t-e.range.width}px`}return 0},Ul=new WeakSet,Wl=function(e){let t=[...J(this,Tl)].some(t=>e.composedPath().includes(t));if(!this.dragging&&(t||!e.composedPath().includes(this))){Sl(this,Gl,Kl).call(this,null);return}let n=this.mediaSeekableEnd;if(!n)return;let r=N(this.shadowRoot,`#preview-rail`),i=N(this.shadowRoot,`[part~="preview-box"]`),a=Sl(this,Ll,Rl).call(this,J(this,Dl)),o=(e.clientX-a.range.left)/a.range.width;o=Math.max(0,Math.min(1,o));let s=Sl(this,zl,Bl).call(this,a,o),c=Sl(this,Vl,Hl).call(this,a,o);r.style.transform=`translateX(${s})`,r.style.setProperty(`--_range-width`,`${a.range.width}`),i.style.setProperty(`--_box-shift`,`${c}`),i.style.setProperty(`--_box-width`,`${a.box.width}px`);let l=Math.round(J(this,El))-Math.round(o*n);Math.abs(l)<1&&o>.01&&o<.99||(xl(this,El,o*n),Sl(this,Gl,Kl).call(this,J(this,El)))},Gl=new WeakSet,Kl=function(e){this.dispatchEvent(new M.CustomEvent(D.MEDIA_PREVIEW_REQUEST,{composed:!0,bubbles:!0,detail:e}))},ql=new WeakSet,Jl=function(){J(this,wl).stop();let e=Zl(this);this.dispatchEvent(new M.CustomEvent(D.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:e}))},Ql.shadowRootOptions={mode:`open`},Ql.getContainerTemplateHTML=function(e){return`
    <style>
      :host {
        --media-box-border-radius: 4px;
        --media-box-padding-left: 10px;
        --media-box-padding-right: 10px;
        --media-preview-border-radius: var(--media-box-border-radius);
        --media-box-arrow-offset: var(--media-box-border-radius);
        --_control-background: var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7)));
        --_preview-background: var(--media-preview-background, var(--_control-background));

        
        contain: layout;
      }

      #buffered {
        background: var(--media-time-range-buffered-color, rgb(255 255 255 / .4));
        position: absolute;
        height: 100%;
        will-change: width;
      }

      #preview-rail,
      #current-rail {
        width: 100%;
        position: absolute;
        left: 0;
        bottom: 100%;
        pointer-events: none;
        will-change: transform;
      }

      [part~="box"] {
        width: min-content;
        
        position: absolute;
        bottom: 100%;
        flex-direction: column;
        align-items: center;
        transform: translateX(-50%);
      }

      [part~="current-box"] {
        display: var(--media-current-box-display, var(--media-box-display, flex));
        margin: var(--media-current-box-margin, var(--media-box-margin, 0 0 5px));
        visibility: hidden;
      }

      [part~="preview-box"] {
        display: var(--media-preview-box-display, var(--media-box-display, flex));
        margin: var(--media-preview-box-margin, var(--media-box-margin, 0 0 5px));
        transition-property: var(--media-preview-transition-property, visibility, opacity);
        transition-duration: var(--media-preview-transition-duration-out, .25s);
        transition-delay: var(--media-preview-transition-delay-out, 0s);
        visibility: hidden;
        opacity: 0;
      }

      :host(:is([${k.MEDIA_PREVIEW_IMAGE}], [${k.MEDIA_PREVIEW_TIME}])[dragging]) [part~="preview-box"] {
        transition-duration: var(--media-preview-transition-duration-in, .5s);
        transition-delay: var(--media-preview-transition-delay-in, .25s);
        visibility: visible;
        opacity: 1;
      }

      @media (hover: hover) {
        :host(:is([${k.MEDIA_PREVIEW_IMAGE}], [${k.MEDIA_PREVIEW_TIME}]):hover) [part~="preview-box"] {
          transition-duration: var(--media-preview-transition-duration-in, .5s);
          transition-delay: var(--media-preview-transition-delay-in, .25s);
          visibility: visible;
          opacity: 1;
        }
      }

      media-preview-thumbnail,
      ::slotted(media-preview-thumbnail) {
        visibility: hidden;
        
        transition: visibility 0s .25s;
        transition-delay: calc(var(--media-preview-transition-delay-out, 0s) + var(--media-preview-transition-duration-out, .25s));
        background: var(--media-preview-thumbnail-background, var(--_preview-background));
        box-shadow: var(--media-preview-thumbnail-box-shadow, 0 0 4px rgb(0 0 0 / .2));
        max-width: var(--media-preview-thumbnail-max-width, 180px);
        max-height: var(--media-preview-thumbnail-max-height, 160px);
        min-width: var(--media-preview-thumbnail-min-width, 120px);
        min-height: var(--media-preview-thumbnail-min-height, 80px);
        border: var(--media-preview-thumbnail-border);
        border-radius: var(--media-preview-thumbnail-border-radius,
          var(--media-preview-border-radius) var(--media-preview-border-radius) 0 0);
      }

      :host([${k.MEDIA_PREVIEW_IMAGE}][dragging]) media-preview-thumbnail,
      :host([${k.MEDIA_PREVIEW_IMAGE}][dragging]) ::slotted(media-preview-thumbnail) {
        transition-delay: var(--media-preview-transition-delay-in, .25s);
        visibility: visible;
      }

      @media (hover: hover) {
        :host([${k.MEDIA_PREVIEW_IMAGE}]:hover) media-preview-thumbnail,
        :host([${k.MEDIA_PREVIEW_IMAGE}]:hover) ::slotted(media-preview-thumbnail) {
          transition-delay: var(--media-preview-transition-delay-in, .25s);
          visibility: visible;
        }

        :host([${k.MEDIA_PREVIEW_TIME}]:hover) {
          --media-time-range-hover-display: block;
        }
      }

      media-preview-chapter-display,
      ::slotted(media-preview-chapter-display) {
        font-size: var(--media-font-size, 13px);
        line-height: 17px;
        min-width: 0;
        visibility: hidden;
        
        transition: min-width 0s, border-radius 0s, margin 0s, padding 0s, visibility 0s;
        transition-delay: calc(var(--media-preview-transition-delay-out, 0s) + var(--media-preview-transition-duration-out, .25s));
        background: var(--media-preview-chapter-background, var(--_preview-background));
        border-radius: var(--media-preview-chapter-border-radius,
          var(--media-preview-border-radius) var(--media-preview-border-radius)
          var(--media-preview-border-radius) var(--media-preview-border-radius));
        padding: var(--media-preview-chapter-padding, 3.5px 9px);
        margin: var(--media-preview-chapter-margin, 0 0 5px);
        text-shadow: var(--media-preview-chapter-text-shadow, 0 0 4px rgb(0 0 0 / .75));
      }

      :host([${k.MEDIA_PREVIEW_IMAGE}]) media-preview-chapter-display,
      :host([${k.MEDIA_PREVIEW_IMAGE}]) ::slotted(media-preview-chapter-display) {
        transition-delay: var(--media-preview-transition-delay-in, .25s);
        border-radius: var(--media-preview-chapter-border-radius, 0);
        padding: var(--media-preview-chapter-padding, 3.5px 9px 0);
        margin: var(--media-preview-chapter-margin, 0);
        min-width: 100%;
      }

      media-preview-chapter-display[${k.MEDIA_PREVIEW_CHAPTER}],
      ::slotted(media-preview-chapter-display[${k.MEDIA_PREVIEW_CHAPTER}]) {
        visibility: visible;
      }

      media-preview-chapter-display:not([aria-valuetext]),
      ::slotted(media-preview-chapter-display:not([aria-valuetext])) {
        display: none;
      }

      media-preview-time-display,
      ::slotted(media-preview-time-display),
      media-time-display,
      ::slotted(media-time-display) {
        font-size: var(--media-font-size, 13px);
        line-height: 17px;
        min-width: 0;
        
        transition: min-width 0s, border-radius 0s;
        transition-delay: calc(var(--media-preview-transition-delay-out, 0s) + var(--media-preview-transition-duration-out, .25s));
        background: var(--media-preview-time-background, var(--_preview-background));
        border-radius: var(--media-preview-time-border-radius,
          var(--media-preview-border-radius) var(--media-preview-border-radius)
          var(--media-preview-border-radius) var(--media-preview-border-radius));
        padding: var(--media-preview-time-padding, 3.5px 9px);
        margin: var(--media-preview-time-margin, 0);
        text-shadow: var(--media-preview-time-text-shadow, 0 0 4px rgb(0 0 0 / .75));
        transform: translateX(min(
          max(calc(50% - var(--_box-width) / 2),
          calc(var(--_box-shift, 0))),
          calc(var(--_box-width) / 2 - 50%)
        ));
      }

      :host([${k.MEDIA_PREVIEW_IMAGE}]) media-preview-time-display,
      :host([${k.MEDIA_PREVIEW_IMAGE}]) ::slotted(media-preview-time-display) {
        transition-delay: var(--media-preview-transition-delay-in, .25s);
        border-radius: var(--media-preview-time-border-radius,
          0 0 var(--media-preview-border-radius) var(--media-preview-border-radius));
        min-width: 100%;
      }

      :host([${k.MEDIA_PREVIEW_TIME}]:hover) {
        --media-time-range-hover-display: block;
      }

      [part~="arrow"],
      ::slotted([part~="arrow"]) {
        display: var(--media-box-arrow-display, inline-block);
        transform: translateX(min(
          max(calc(50% - var(--_box-width) / 2 + var(--media-box-arrow-offset)),
          calc(var(--_box-shift, 0))),
          calc(var(--_box-width) / 2 - 50% - var(--media-box-arrow-offset))
        ));
        
        border-color: transparent;
        border-top-color: var(--media-box-arrow-background, var(--_control-background));
        border-width: var(--media-box-arrow-border-width,
          var(--media-box-arrow-height, 5px) var(--media-box-arrow-width, 6px) 0);
        border-style: solid;
        justify-content: center;
        height: 0;
      }
    </style>
    <div id="preview-rail">
      <slot name="preview" part="box preview-box">
        <media-preview-thumbnail>
          <template shadowrootmode="${uc.shadowRootOptions.mode}">
            ${uc.getTemplateHTML({})}
          </template>
        </media-preview-thumbnail>
        <media-preview-chapter-display></media-preview-chapter-display>
        <media-preview-time-display></media-preview-time-display>
        <slot name="preview-arrow"><div part="arrow"></div></slot>
      </slot>
    </div>
    <div id="current-rail">
      <slot name="current" part="box current-box">
        
      </slot>
    </div>
  `},M.customElements.get(`media-time-range`)||M.customElements.define(`media-time-range`,Ql);var $l=Ql,eu=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},tu=(e,t,n)=>(eu(e,t,`read from private field`),n?n.call(e):t.get(e)),nu=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},ru,iu=1,au=e=>e.mediaMuted?0:e.mediaVolume,ou=e=>`${Math.round(e*100)}%`,su=class extends uo{constructor(){super(...arguments),nu(this,ru,()=>{let e=this.range.value,t=new M.CustomEvent(D.MEDIA_VOLUME_REQUEST,{composed:!0,bubbles:!0,detail:e});this.dispatchEvent(t)})}static get observedAttributes(){return[...super.observedAttributes,k.MEDIA_VOLUME,k.MEDIA_MUTED,k.MEDIA_VOLUME_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),this.range.setAttribute(`aria-label`,C(`volume`)),this.range.addEventListener(`input`,tu(this,ru))}disconnectedCallback(){this.range.removeEventListener(`input`,tu(this,ru)),super.disconnectedCallback()}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),(e===k.MEDIA_VOLUME||e===k.MEDIA_MUTED)&&(this.range.valueAsNumber=au(this),this.range.setAttribute(`aria-valuetext`,ou(this.range.valueAsNumber)),this.updateBar())}get mediaVolume(){return P(this,k.MEDIA_VOLUME,iu)}set mediaVolume(e){F(this,k.MEDIA_VOLUME,e)}get mediaMuted(){return I(this,k.MEDIA_MUTED)}set mediaMuted(e){L(this,k.MEDIA_MUTED,e)}get mediaVolumeUnavailable(){return R(this,k.MEDIA_VOLUME_UNAVAILABLE)}set mediaVolumeUnavailable(e){z(this,k.MEDIA_VOLUME_UNAVAILABLE,e)}};ru=new WeakMap,M.customElements.get(`media-volume-range`)||M.customElements.define(`media-volume-range`,su);var cu=su,lu=class extends K{constructor(){super(...arguments),this.container=null}static get observedAttributes(){return[...super.observedAttributes,k.MEDIA_LOOP]}connectedCallback(){super.connectedCallback(),this.setAttribute(`role`,`switch`),this.container=this.shadowRoot?.querySelector(`#icon`)||null,this.container&&(this.container.textContent=C(`Loop`))}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),e===k.MEDIA_LOOP&&this.container&&this.setAttribute(`aria-checked`,this.mediaLoop?`true`:`false`)}get mediaLoop(){return I(this,k.MEDIA_LOOP)}set mediaLoop(e){L(this,k.MEDIA_LOOP,e)}handleClick(){let e=!this.mediaLoop,t=new M.CustomEvent(D.MEDIA_LOOP_REQUEST,{composed:!0,bubbles:!0,detail:e});this.dispatchEvent(t)}};lu.getSlotTemplateHTML=function(e){return`
      <style>
        :host {
          min-width: 4ch;
          padding: var(--media-button-padding, var(--media-control-padding, 10px 5px));
          width: 100%;
          display: grid;
          grid-template-columns: 1fr auto;
          gap: 1rem;
          font-weight: var(--media-button-font-weight, normal);
        }

        #checked-indicator {
          display: none;
        }

        :host([${k.MEDIA_LOOP}]) #checked-indicator {
          display: block;
        }
      </style>
      
      <span id="icon">
     </span>

      <div id="checked-indicator">
        <svg aria-hidden="true" viewBox="0 1 24 24" part="checked-indicator indicator">
          <path d="m10 15.17 9.193-9.191 1.414 1.414-10.606 10.606-6.364-6.364 1.414-1.414 4.95 4.95Z"/>
        </svg>
      </div>
    `},lu.getTooltipContentHTML=function(){return C(`Loop`)},M.customElements.get(`media-loop-button`)||M.customElements.define(`media-loop-button`,lu);var uu=lu;function Y(e){if(typeof e==`boolean`)return e?``:void 0;if(typeof e!=`function`){if(Array.isArray(e)&&e.every(e=>typeof e==`string`||typeof e==`number`||typeof e==`boolean`))return e.join(` `);if(!(typeof e==`object`&&e))return e}}E({tagName:`media-gesture-receiver`,elementClass:Qt,react:b.default,toAttributeValue:Y,defaultProps:{suppressHydrationWarning:!0}}),E({tagName:`media-container`,elementClass:jn,react:b.default,toAttributeValue:Y,defaultProps:{suppressHydrationWarning:!0}}),E({tagName:`media-chrome-dialog`,elementClass:er,react:b.default,toAttributeValue:Y,defaultProps:{suppressHydrationWarning:!0}}),E({tagName:`media-keyboard-shortcuts-dialog`,elementClass:fr,react:b.default,toAttributeValue:Y,defaultProps:{suppressHydrationWarning:!0}});var du=E({tagName:`media-controller`,elementClass:ea,react:b.default,toAttributeValue:Y,defaultProps:{suppressHydrationWarning:!0}});E({tagName:`media-tooltip`,elementClass:ra,react:b.default,toAttributeValue:Y,defaultProps:{suppressHydrationWarning:!0}}),E({tagName:`media-chrome-button`,elementClass:va,react:b.default,toAttributeValue:Y,defaultProps:{suppressHydrationWarning:!0}}),E({tagName:`media-airplay-button`,elementClass:Sa,react:b.default,toAttributeValue:Y,defaultProps:{suppressHydrationWarning:!0}}),E({tagName:`media-captions-button`,elementClass:ka,react:b.default,toAttributeValue:Y,defaultProps:{suppressHydrationWarning:!0}}),E({tagName:`media-cast-button`,elementClass:Pa,react:b.default,toAttributeValue:Y,defaultProps:{suppressHydrationWarning:!0}}),E({tagName:`media-chrome-range`,elementClass:fo,react:b.default,toAttributeValue:Y,defaultProps:{suppressHydrationWarning:!0}});var fu=E({tagName:`media-control-bar`,elementClass:yo,react:b.default,toAttributeValue:Y,defaultProps:{suppressHydrationWarning:!0}});E({tagName:`media-text-display`,elementClass:Eo,react:b.default,toAttributeValue:Y,defaultProps:{suppressHydrationWarning:!0}}),E({tagName:`media-duration-display`,elementClass:No,react:b.default,toAttributeValue:Y,defaultProps:{suppressHydrationWarning:!0}}),E({tagName:`media-error-dialog`,elementClass:Ko,react:b.default,toAttributeValue:Y,defaultProps:{suppressHydrationWarning:!0}});var pu=E({tagName:`media-fullscreen-button`,elementClass:ns,react:b.default,toAttributeValue:Y,defaultProps:{suppressHydrationWarning:!0}});E({tagName:`media-live-button`,elementClass:us,react:b.default,toAttributeValue:Y,defaultProps:{suppressHydrationWarning:!0}});var mu=E({tagName:`media-loading-indicator`,elementClass:xs,react:b.default,toAttributeValue:Y,defaultProps:{suppressHydrationWarning:!0}}),hu=E({tagName:`media-mute-button`,elementClass:Ds,react:b.default,toAttributeValue:Y,defaultProps:{suppressHydrationWarning:!0}});E({tagName:`media-pip-button`,elementClass:js,react:b.default,toAttributeValue:Y,defaultProps:{suppressHydrationWarning:!0}}),E({tagName:`media-playback-rate-button`,elementClass:Bs,react:b.default,toAttributeValue:Y,defaultProps:{suppressHydrationWarning:!0}});var gu=E({tagName:`media-play-button`,elementClass:Gs,react:b.default,toAttributeValue:Y,defaultProps:{suppressHydrationWarning:!0}});E({tagName:`media-poster-image`,elementClass:Xs,react:b.default,toAttributeValue:Y,defaultProps:{suppressHydrationWarning:!0}}),E({tagName:`media-preview-chapter-display`,elementClass:rc,react:b.default,toAttributeValue:Y,defaultProps:{suppressHydrationWarning:!0}}),E({tagName:`media-preview-thumbnail`,elementClass:uc,react:b.default,toAttributeValue:Y,defaultProps:{suppressHydrationWarning:!0}}),E({tagName:`media-preview-time-display`,elementClass:_c,react:b.default,toAttributeValue:Y,defaultProps:{suppressHydrationWarning:!0}}),E({tagName:`media-seek-backward-button`,elementClass:wc,react:b.default,toAttributeValue:Y,defaultProps:{suppressHydrationWarning:!0}}),E({tagName:`media-seek-forward-button`,elementClass:jc,react:b.default,toAttributeValue:Y,defaultProps:{suppressHydrationWarning:!0}});var _u=E({tagName:`media-time-display`,elementClass:nl,react:b.default,toAttributeValue:Y,defaultProps:{suppressHydrationWarning:!0}}),vu=E({tagName:`media-time-range`,elementClass:$l,react:b.default,toAttributeValue:Y,defaultProps:{suppressHydrationWarning:!0}});E({tagName:`media-volume-range`,elementClass:cu,react:b.default,toAttributeValue:Y,defaultProps:{suppressHydrationWarning:!0}}),E({tagName:`media-loop-button`,elementClass:uu,react:b.default,toAttributeValue:Y,defaultProps:{suppressHydrationWarning:!0}});function yu({anchor:e,floating:t,placement:n}){let{x:r,y:i}=Su(bu({anchor:e,floating:t}),n);return{x:r,y:i}}function bu({anchor:e,floating:t}){return{anchor:xu(e,t.offsetParent),floating:{x:0,y:0,width:t.offsetWidth,height:t.offsetHeight}}}function xu(e,t){let n=e.getBoundingClientRect(),r=t?.getBoundingClientRect()??{x:0,y:0};return{x:n.x-r.x,y:n.y-r.y,width:n.width,height:n.height}}function Su({anchor:e,floating:t},n){let r=wu(n)===`x`?`y`:`x`,i=r===`y`?`height`:`width`,a=Cu(n),o=e.x+e.width/2-t.width/2,s=e.y+e.height/2-t.height/2,c=e[i]/2-t[i]/2,l;switch(a){case`top`:l={x:o,y:e.y-t.height};break;case`bottom`:l={x:o,y:e.y+e.height};break;case`right`:l={x:e.x+e.width,y:s};break;case`left`:l={x:e.x-t.width,y:s};break;default:l={x:e.x,y:e.y}}switch(n.split(`-`)[1]){case`start`:l[r]-=c;break;case`end`:l[r]+=c}return l}function Cu(e){return e.split(`-`)[0]}function wu(e){return[`top`,`bottom`].includes(Cu(e))?`y`:`x`}var Tu=class extends Event{constructor({action:e=`auto`,relatedTarget:t,...n}){super(`invoke`,n),this.action=e,this.relatedTarget=t}},Eu=class extends Event{constructor({newState:e,oldState:t,...n}){super(`toggle`,n),this.newState=e,this.oldState=t}},Du=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},X=(e,t,n)=>(Du(e,t,`read from private field`),n?n.call(e):t.get(e)),Z=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},Ou=(e,t,n,r)=>(Du(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),Q=(e,t,n)=>(Du(e,t,`access private method`),n),ku,Au,ju,Mu,Nu,Pu,Fu,Iu,Lu,Ru,zu,Bu,Vu,Hu,Uu,Wu,Gu,Ku,qu,Ju,Yu,Xu,Zu,Qu,$u,ed,td,nd,rd,id,ad,od,sd,cd,ld,ud,dd,fd,pd,md,hd,gd,_d,vd,yd,bd,xd,Sd,Cd,wd,Td;function Ed({type:e,text:t,value:n,checked:r}){let i=Tt.createElement(`media-chrome-menu-item`);i.type=e??``,i.part.add(`menu-item`),e&&i.part.add(e),i.value=n,i.checked=r;let a=Tt.createElement(`span`);return a.textContent=t,i.append(a),i}function Dd(e,t){let n=e.querySelector(`:scope > [slot="${t}"]`);if(n?.nodeName==`SLOT`&&(n=n.assignedElements({flatten:!0})[0]),n)return n=n.cloneNode(!0),n;let r=e.shadowRoot.querySelector(`[name="${t}"] > svg`);return r?r.cloneNode(!0):``}var Od={STYLE:`style`,HIDDEN:`hidden`,DISABLED:`disabled`,ANCHOR:`anchor`},kd=class extends M.HTMLElement{constructor(){if(super(),Z(this,Lu),Z(this,zu),Z(this,Hu),Z(this,Wu),Z(this,Ku),Z(this,Ju),Z(this,Xu),Z(this,Qu),Z(this,nd),Z(this,id),Z(this,od),Z(this,cd),Z(this,ud),Z(this,fd),Z(this,md),Z(this,gd),Z(this,vd),Z(this,bd),Z(this,Sd),Z(this,wd),Z(this,ku,null),Z(this,Au,null),Z(this,ju,null),Z(this,Mu,new Set),Z(this,Nu,void 0),Z(this,Pu,!1),Z(this,Fu,null),Z(this,Iu,null),Z(this,Vu,()=>{let e=X(this,Mu),t=new Set(this.items);for(let n of e)t.has(n)||this.dispatchEvent(new CustomEvent(`removemenuitem`,{detail:n}));for(let n of t)e.has(n)||this.dispatchEvent(new CustomEvent(`addmenuitem`,{detail:n}));Ou(this,Mu,t)}),Z(this,ed,()=>{Q(this,nd,rd).call(this),Q(this,id,ad).call(this,!1)}),Z(this,td,()=>{Q(this,nd,rd).call(this)}),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=jt(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}this.container=this.shadowRoot.querySelector(`#container`),this.defaultSlot=this.shadowRoot.querySelector(`slot:not([name])`),Ou(this,Nu,new MutationObserver(X(this,Vu)))}static get observedAttributes(){return[Od.DISABLED,Od.HIDDEN,Od.STYLE,Od.ANCHOR,O.MEDIA_CONTROLLER]}static formatMenuItemText(e,t){return e}enable(){this.addEventListener(`click`,this),this.addEventListener(`focusout`,this),this.addEventListener(`keydown`,this),this.addEventListener(`invoke`,this),this.addEventListener(`toggle`,this)}disable(){this.removeEventListener(`click`,this),this.removeEventListener(`focusout`,this),this.removeEventListener(`keyup`,this),this.removeEventListener(`invoke`,this),this.removeEventListener(`toggle`,this)}handleEvent(e){switch(e.type){case`slotchange`:Q(this,Lu,Ru).call(this,e);break;case`invoke`:Q(this,Wu,Gu).call(this,e);break;case`click`:Q(this,od,sd).call(this,e);break;case`toggle`:Q(this,ud,dd).call(this,e);break;case`focusout`:Q(this,md,hd).call(this,e);break;case`keydown`:Q(this,gd,_d).call(this,e)}}connectedCallback(){var e,t;X(this,Nu).observe(this.defaultSlot,{childList:!0}),Ou(this,Fu,Wt(this.shadowRoot,`:host`)),Q(this,Hu,Uu).call(this),this.hasAttribute(`disabled`)||this.enable(),this.role||=`menu`,Ou(this,ku,Nt(this)),(t=(e=X(this,ku))?.associateElement)==null||t.call(e,this),this.hidden||Q(this,Xu,Zu).call(this),Q(this,zu,Bu).call(this),this.shadowRoot.addEventListener(`slotchange`,this)}disconnectedCallback(){var e,t;X(this,Nu).disconnect(),Q(this,Qu,$u).call(this),this.disable(),(t=(e=X(this,ku))?.unassociateElement)==null||t.call(e,this),Ou(this,ku,null),Ou(this,Au,null),Ou(this,ju,null),this.shadowRoot.removeEventListener(`slotchange`,this)}attributeChangedCallback(e,t,n){var r,i,a,o;e===Od.HIDDEN&&n!==t?(X(this,Pu)||Ou(this,Pu,!0),this.hidden?Q(this,Ju,Yu).call(this):Q(this,Ku,qu).call(this),this.dispatchEvent(new Eu({oldState:this.hidden?`open`:`closed`,newState:this.hidden?`closed`:`open`,bubbles:!0}))):e===O.MEDIA_CONTROLLER?(t&&((i=(r=X(this,ku))?.unassociateElement)==null||i.call(r,this),Ou(this,ku,null)),n&&this.isConnected&&(Ou(this,ku,Nt(this)),(o=(a=X(this,ku))?.associateElement)==null||o.call(a,this))):e===Od.DISABLED&&n!==t?n==null?this.enable():this.disable():e===Od.STYLE&&n!==t&&Q(this,Hu,Uu).call(this)}formatMenuItemText(e,t){return this.constructor.formatMenuItemText(e,t)}get anchor(){return this.getAttribute(`anchor`)}set anchor(e){this.setAttribute(`anchor`,`${e}`)}get anchorElement(){return this.anchor?Bt(this)?.querySelector(`#${this.anchor}`):null}get items(){return this.defaultSlot.assignedElements({flatten:!0}).filter(Ad)}get radioGroupItems(){return this.items.filter(e=>e.role===`menuitemradio`)}get checkedItems(){return this.items.filter(e=>e.checked)}get value(){return this.checkedItems[0]?.value??``}set value(e){let t=this.items.find(t=>t.value===e);t&&Q(this,wd,Td).call(this,t)}focus(){Ou(this,Au,zt()),this.items.length?(Q(this,Sd,Cd).call(this,this.items[0]),this.items[0].focus()):this.querySelector(`[autofocus], [tabindex]:not([tabindex="-1"]), [role="menu"]`)?.focus()}handleSelect(e){var t;let n=Q(this,vd,yd).call(this,e);n&&(Q(this,wd,Td).call(this,n,n.type===`checkbox`),X(this,ju)&&!this.hidden&&((t=X(this,Au))==null||t.focus(),this.hidden=!0))}get keysUsed(){return[`Enter`,`Escape`,`Tab`,` `,`ArrowDown`,`ArrowUp`,`Home`,`End`]}handleMove(e){let{key:t}=e,n=this.items,r=Q(this,vd,yd).call(this,e)??Q(this,bd,xd).call(this)??n[0],i=n.indexOf(r),a=Math.max(0,i);t===`ArrowDown`?a++:t===`ArrowUp`?a--:e.key===`Home`?a=0:e.key===`End`&&(a=n.length-1),a<0&&(a=n.length-1),a>n.length-1&&(a=0),Q(this,Sd,Cd).call(this,n[a]),n[a].focus()}};ku=new WeakMap,Au=new WeakMap,ju=new WeakMap,Mu=new WeakMap,Nu=new WeakMap,Pu=new WeakMap,Fu=new WeakMap,Iu=new WeakMap,Lu=new WeakSet,Ru=function(e){let t=e.target;for(let e of t.assignedNodes({flatten:!0}))e.nodeType===3&&e.textContent.trim()===``&&e.remove();[`header`,`title`].includes(t.name)&&Q(this,zu,Bu).call(this),t.name||X(this,Vu).call(this)},zu=new WeakSet,Bu=function(){let e=this.shadowRoot.querySelector(`slot[name="header"]`);e.hidden=this.shadowRoot.querySelector(`slot[name="title"]`).assignedNodes().length===0&&e.assignedNodes().length===0},Vu=new WeakMap,Hu=new WeakSet,Uu=function(){let e=this.shadowRoot.querySelector(`#layout-row`),t=getComputedStyle(this).getPropertyValue(`--media-menu-layout`)?.trim();e.setAttribute(`media`,t===`row`?``:`width:0`)},Wu=new WeakSet,Gu=function(e){Ou(this,ju,e.relatedTarget),Lt(this,e.relatedTarget)||(this.hidden=!this.hidden)},Ku=new WeakSet,qu=function(){var e;(e=X(this,ju))==null||e.setAttribute(`aria-expanded`,`true`),this.addEventListener(`transitionend`,()=>this.focus(),{once:!0}),Q(this,Xu,Zu).call(this)},Ju=new WeakSet,Yu=function(){var e;(e=X(this,ju))==null||e.setAttribute(`aria-expanded`,`false`),Q(this,Qu,$u).call(this)},Xu=new WeakSet,Zu=function(){Q(this,Qu,$u).call(this),Ou(this,Iu,jd(this)),kt(X(this,Iu),X(this,ed)),kt(this,X(this,td))},Qu=new WeakSet,$u=function(){X(this,Iu)&&(At(X(this,Iu),X(this,ed)),Ou(this,Iu,null)),At(this,X(this,td))},ed=new WeakMap,td=new WeakMap,nd=new WeakSet,rd=function(e){if(this.hasAttribute(`mediacontroller`)&&!this.anchor||this.hidden||!this.anchorElement)return;let{x:t,y:n}=yu({anchor:this.anchorElement,floating:this,placement:`top-start`});e??=this.offsetWidth;let r=jd(this).getBoundingClientRect(),i=r.width-t-e,a=r.height-n-this.offsetHeight,{style:o}=X(this,Fu);o.setProperty(`position`,`absolute`),o.setProperty(`right`,`${Math.max(0,i)}px`),o.setProperty(`--_menu-bottom`,`${a}px`);let s=getComputedStyle(this),c=o.getPropertyValue(`--_menu-bottom`)===s.bottom?a:parseFloat(s.bottom),l=r.height-c-parseFloat(s.marginBottom);this.style.setProperty(`--_menu-max-height`,`${l}px`)},id=new WeakSet,ad=function(e){let t=this.querySelector(`[role="menuitem"][aria-haspopup][aria-expanded="true"]`),n=t?.querySelector(`[role="menu"]`),{style:r}=X(this,Fu);if(e||r.setProperty(`--media-menu-transition-in`,`none`),n){let e=n.offsetHeight,r=Math.max(n.offsetWidth,t.offsetWidth);this.style.setProperty(`min-width`,`${r}px`),this.style.setProperty(`min-height`,`${e}px`),Q(this,nd,rd).call(this,r)}else this.style.removeProperty(`min-width`),this.style.removeProperty(`min-height`),Q(this,nd,rd).call(this);r.removeProperty(`--media-menu-transition-in`)},od=new WeakSet,sd=function(e){var t;if(e.stopPropagation(),e.composedPath().includes(X(this,cd,ld))){(t=X(this,Au))==null||t.focus(),this.hidden=!0;return}let n=Q(this,vd,yd).call(this,e);n&&!n.hasAttribute(`disabled`)&&(Q(this,Sd,Cd).call(this,n),this.handleSelect(e))},cd=new WeakSet,ld=function(){return this.shadowRoot.querySelector(`slot[name="header"]`).assignedElements({flatten:!0})?.find(e=>e.matches(`button[part~="back"]`))},ud=new WeakSet,dd=function(e){if(e.target===this)return;Q(this,fd,pd).call(this);let t=Array.from(this.querySelectorAll(`[role="menuitem"][aria-haspopup]`));for(let n of t)n.invokeTargetElement!=e.target&&e.newState==`open`&&n.getAttribute(`aria-expanded`)==`true`&&!n.invokeTargetElement.hidden&&n.invokeTargetElement.dispatchEvent(new Tu({relatedTarget:n}));for(let e of t)e.setAttribute(`aria-expanded`,`${!e.submenuElement.hidden}`);Q(this,id,ad).call(this,!0)},fd=new WeakSet,pd=function(){let e=this.querySelector(`[role="menuitem"] > [role="menu"]:not([hidden])`);this.container.classList.toggle(`has-expanded`,!!e)},md=new WeakSet,hd=function(e){var t;Lt(this,e.relatedTarget)||(X(this,Pu)&&((t=X(this,Au))==null||t.focus()),X(this,ju)&&X(this,ju)!==e.relatedTarget&&!this.hidden&&(this.hidden=!0))},gd=new WeakSet,_d=function(e){var t,n,r,i,a;let{key:o,ctrlKey:s,altKey:c,metaKey:l}=e;if(!(s||c||l)&&this.keysUsed.includes(o)){if(e.preventDefault(),e.stopPropagation(),o===`Tab`){if(X(this,Pu)){this.hidden=!0;return}e.shiftKey?(n=(t=this.previousElementSibling)?.focus)==null||n.call(t):(i=(r=this.nextElementSibling)?.focus)==null||i.call(r),this.blur()}else o===`Escape`?((a=X(this,Au))==null||a.focus(),X(this,Pu)&&(this.hidden=!0)):o===`Enter`||o===` `?this.handleSelect(e):this.handleMove(e)}},vd=new WeakSet,yd=function(e){return e.composedPath().find(e=>[`menuitemradio`,`menuitemcheckbox`].includes(e.role))},bd=new WeakSet,xd=function(){return this.items.find(e=>e.tabIndex===0)},Sd=new WeakSet,Cd=function(e){for(let t of this.items)t.tabIndex=t===e?0:-1},wd=new WeakSet,Td=function(e,t){let n=[...this.checkedItems];e.type===`radio`&&this.radioGroupItems.forEach(e=>e.checked=!1),e.checked=!t||!e.checked,this.checkedItems.some((e,t)=>e!=n[t])&&this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))},kd.shadowRootOptions={mode:`open`},kd.getTemplateHTML=function(e){return`
    <style>
      :host {
        font: var(--media-font,
          var(--media-font-weight, normal)
          var(--media-font-size, 14px) /
          var(--media-text-content-height, var(--media-control-height, 24px))
          var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        --_menu-bg: rgb(20 20 30 / .8);
        background: var(--media-menu-background, var(--media-control-background, var(--media-secondary-color, var(--_menu-bg))));
        border-radius: var(--media-menu-border-radius);
        border: var(--media-menu-border, none);
        display: var(--media-menu-display, inline-flex) !important;
        
        transition: var(--media-menu-transition-in,
          visibility 0s,
          opacity .2s ease-out,
          transform .15s ease-out,
          left .2s ease-in-out,
          min-width .2s ease-in-out,
          min-height .2s ease-in-out
        ) !important;
        
        visibility: var(--media-menu-visibility, visible);
        opacity: var(--media-menu-opacity, 1);
        max-height: var(--media-menu-max-height, var(--_menu-max-height, 300px));
        transform: var(--media-menu-transform-in, translateY(0) scale(1));
        flex-direction: column;
        
        min-height: 0;
        position: relative;
        bottom: var(--_menu-bottom);
        box-sizing: border-box;
      } 

      @-moz-document url-prefix() {
        :host{
          --_menu-bg: rgb(20 20 30);
        }
      }

      :host([hidden]) {
        transition: var(--media-menu-transition-out,
          visibility .15s ease-in,
          opacity .15s ease-in,
          transform .15s ease-in
        ) !important;
        visibility: var(--media-menu-hidden-visibility, hidden);
        opacity: var(--media-menu-hidden-opacity, 0);
        max-height: var(--media-menu-hidden-max-height,
          var(--media-menu-max-height, var(--_menu-max-height, 300px)));
        transform: var(--media-menu-transform-out, translateY(2px) scale(.99));
        pointer-events: none;
      }

      :host([slot="submenu"]) {
        background: none;
        width: 100%;
        min-height: 100%;
        position: absolute;
        bottom: 0;
        right: -100%;
      }

      #container {
        display: flex;
        flex-direction: column;
        min-height: 0;
        transition: transform .2s ease-out;
        transform: translate(0, 0);
      }

      #container.has-expanded {
        transition: transform .2s ease-in;
        transform: translate(-100%, 0);
      }

      button {
        background: none;
        color: inherit;
        border: none;
        padding: 0;
        font: inherit;
        outline: inherit;
        display: inline-flex;
        align-items: center;
      }

      slot[name="header"][hidden] {
        display: none;
      }

      slot[name="header"] > *,
      slot[name="header"]::slotted(*) {
        padding: .4em .7em;
        border-bottom: 1px solid rgb(255 255 255 / .25);
        cursor: var(--media-cursor, default);
      }

      slot[name="header"] > button[part~="back"],
      slot[name="header"]::slotted(button[part~="back"]) {
        cursor: var(--media-cursor, pointer);
      }

      svg[part~="back"] {
        height: var(--media-menu-icon-height, var(--media-control-height, 24px));
        fill: var(--media-icon-color, var(--media-primary-color, rgb(238 238 238)));
        display: block;
        margin-right: .5ch;
      }

      slot:not([name]) {
        gap: var(--media-menu-gap);
        flex-direction: var(--media-menu-flex-direction, column);
        overflow: var(--media-menu-overflow, hidden auto);
        display: flex;
        min-height: 0;
      }

      :host([role="menu"]) slot:not([name]) {
        padding-block: .4em;
      }

      slot:not([name])::slotted([role="menu"]) {
        background: none;
      }

      media-chrome-menu-item > span {
        margin-right: .5ch;
        max-width: var(--media-menu-item-max-width);
        text-overflow: ellipsis;
        overflow: hidden;
      }
    </style>
    <style id="layout-row" media="width:0">

      slot[name="header"] > *,
      slot[name="header"]::slotted(*) {
        padding: .4em .5em;
      }

      slot:not([name]) {
        gap: var(--media-menu-gap, .25em);
        flex-direction: var(--media-menu-flex-direction, row);
        padding-inline: .5em;
      }

      media-chrome-menu-item {
        padding: .3em .5em;
      }

      media-chrome-menu-item[aria-checked="true"] {
        background: var(--media-menu-item-checked-background, rgb(255 255 255 / .2));
      }

      
      media-chrome-menu-item::part(checked-indicator) {
        display: var(--media-menu-item-checked-indicator-display, none);
      }
    </style>
    <div id="container" part="container">
      <slot name="header" hidden>
        <button part="back button" aria-label="Back to previous menu">
          <slot name="back-icon">
            <svg aria-hidden="true" viewBox="0 0 20 24" part="back indicator">
              <path d="m11.88 17.585.742-.669-4.2-4.665 4.2-4.666-.743-.669-4.803 5.335 4.803 5.334Z"/>
            </svg>
          </slot>
          <slot name="title"></slot>
        </button>
      </slot>
      <slot></slot>
    </div>
    <slot name="checked-indicator" hidden></slot>
  `};function Ad(e){return[`menuitem`,`menuitemradio`,`menuitemcheckbox`].includes(e?.role)}function jd(e){return(e.getAttribute(`bounds`)?Rt(e,`#${e.getAttribute(`bounds`)}`):Mt(e)||e.parentElement)??e}M.customElements.get(`media-chrome-menu`)||M.customElements.define(`media-chrome-menu`,kd);var Md=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},Nd=(e,t,n)=>(Md(e,t,`read from private field`),n?n.call(e):t.get(e)),Pd=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},Fd=(e,t,n,r)=>(Md(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),Id=(e,t,n)=>(Md(e,t,`access private method`),n),Ld,Rd,zd,Bd,Vd,Hd,Ud,Wd,Gd,Kd,qd,Jd,Yd,Xd={TYPE:`type`,VALUE:`value`,CHECKED:`checked`,DISABLED:`disabled`},Zd=class extends M.HTMLElement{constructor(){if(super(),Pd(this,zd),Pd(this,Vd),Pd(this,Ud),Pd(this,Jd),Pd(this,Ld,!1),Pd(this,Rd,void 0),Pd(this,Gd,()=>{this.submenuElement.items&&this.setAttribute(`submenusize`,`${this.submenuElement.items.length}`);let e=this.shadowRoot.querySelector(`slot[name="description"]`),t=this.submenuElement.checkedItems?.[0],n=t?.dataset.description??t?.text,r=Tt.createElement(`span`);r.textContent=n??``,e.replaceChildren(r)}),Pd(this,Kd,e=>{let{key:t}=e;this.keysUsed.includes(t)?this.handleClick(e):this.removeEventListener(`keyup`,Nd(this,Kd))}),Pd(this,qd,e=>{let{metaKey:t,altKey:n,key:r}=e;t||n||!this.keysUsed.includes(r)?this.removeEventListener(`keyup`,Nd(this,Kd)):this.addEventListener(`keyup`,Nd(this,Kd),{once:!0})}),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=jt(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[Xd.TYPE,Xd.DISABLED,Xd.CHECKED,Xd.VALUE]}enable(){this.hasAttribute(`tabindex`)||this.setAttribute(`tabindex`,`-1`),Qd(this)&&!this.hasAttribute(`aria-checked`)&&this.setAttribute(`aria-checked`,`false`),this.addEventListener(`click`,this),this.addEventListener(`keydown`,this)}disable(){this.removeAttribute(`tabindex`),this.removeEventListener(`click`,this),this.removeEventListener(`keydown`,this),this.removeEventListener(`keyup`,this)}handleEvent(e){switch(e.type){case`slotchange`:Id(this,zd,Bd).call(this,e);break;case`click`:this.handleClick(e);break;case`keydown`:Nd(this,qd).call(this,e);break;case`keyup`:Nd(this,Kd).call(this,e)}}attributeChangedCallback(e,t,n){e===Xd.CHECKED&&Qd(this)&&!Nd(this,Ld)?this.setAttribute(`aria-checked`,n==null?`false`:`true`):e===Xd.TYPE&&n!==t?this.role=`menuitem`+n:e===Xd.DISABLED&&n!==t&&(n==null?this.enable():this.disable())}connectedCallback(){this.hasAttribute(Xd.DISABLED)||this.enable(),this.role=`menuitem`+this.type,Fd(this,Rd,$d(this,this.parentNode)),Id(this,Jd,Yd).call(this),this.submenuElement&&Id(this,Vd,Hd).call(this),this.shadowRoot.addEventListener(`slotchange`,this)}disconnectedCallback(){this.disable(),Id(this,Jd,Yd).call(this),Fd(this,Rd,null),this.shadowRoot.removeEventListener(`slotchange`,this)}get invokeTarget(){return this.getAttribute(`invoketarget`)}set invokeTarget(e){this.setAttribute(`invoketarget`,`${e}`)}get invokeTargetElement(){return this.invokeTarget?Bt(this)?.querySelector(`#${this.invokeTarget}`):this.submenuElement}get submenuElement(){return this.shadowRoot.querySelector(`slot[name="submenu"]`).assignedElements({flatten:!0})[0]}get type(){return this.getAttribute(Xd.TYPE)??``}set type(e){this.setAttribute(Xd.TYPE,`${e}`)}get value(){return this.getAttribute(Xd.VALUE)??this.text}set value(e){this.setAttribute(Xd.VALUE,e)}get text(){return(this.textContent??``).trim()}get checked(){if(Qd(this))return this.getAttribute(`aria-checked`)===`true`}set checked(e){Qd(this)&&(Fd(this,Ld,!0),this.setAttribute(`aria-checked`,e?`true`:`false`),e?this.part.add(`checked`):this.part.remove(`checked`))}handleClick(e){Qd(this)||this.invokeTargetElement&&Lt(this,e.target)&&this.invokeTargetElement.dispatchEvent(new Tu({relatedTarget:this}))}get keysUsed(){return[`Enter`,` `]}};Ld=new WeakMap,Rd=new WeakMap,zd=new WeakSet,Bd=function(e){let t=e.target;if(!t?.name)for(let e of t.assignedNodes({flatten:!0}))e instanceof Text&&e.textContent.trim()===``&&e.remove();t.name===`submenu`&&(this.submenuElement?Id(this,Vd,Hd).call(this):Id(this,Ud,Wd).call(this))},Vd=new WeakSet,Hd=async function(){this.setAttribute(`aria-haspopup`,`menu`),this.setAttribute(`aria-expanded`,`${!this.submenuElement.hidden}`),this.submenuElement.addEventListener(`change`,Nd(this,Gd)),this.submenuElement.addEventListener(`addmenuitem`,Nd(this,Gd)),this.submenuElement.addEventListener(`removemenuitem`,Nd(this,Gd)),Nd(this,Gd).call(this)},Ud=new WeakSet,Wd=function(){this.removeAttribute(`aria-haspopup`),this.removeAttribute(`aria-expanded`),this.submenuElement.removeEventListener(`change`,Nd(this,Gd)),this.submenuElement.removeEventListener(`addmenuitem`,Nd(this,Gd)),this.submenuElement.removeEventListener(`removemenuitem`,Nd(this,Gd)),Nd(this,Gd).call(this)},Gd=new WeakMap,Kd=new WeakMap,qd=new WeakMap,Jd=new WeakSet,Yd=function(){let e=Nd(this,Rd)?.radioGroupItems;if(!e)return;let t=e.filter(e=>e.getAttribute(`aria-checked`)===`true`).pop();t||=e[0];for(let t of e)t.setAttribute(`aria-checked`,`false`);t?.setAttribute(`aria-checked`,`true`)},Zd.shadowRootOptions={mode:`open`},Zd.getTemplateHTML=function(e){return`
    <style>
      :host {
        transition: var(--media-menu-item-transition,
          background .15s linear,
          opacity .2s ease-in-out
        );
        outline: var(--media-menu-item-outline, 0);
        outline-offset: var(--media-menu-item-outline-offset, -1px);
        cursor: var(--media-cursor, pointer);
        display: flex;
        align-items: center;
        align-self: stretch;
        justify-self: stretch;
        white-space: nowrap;
        white-space-collapse: collapse;
        text-wrap: nowrap;
        padding: .4em .8em .4em 1em;
      }

      :host(:focus-visible) {
        box-shadow: var(--media-menu-item-focus-shadow, inset 0 0 0 2px rgb(27 127 204 / .9));
        outline: var(--media-menu-item-hover-outline, 0);
        outline-offset: var(--media-menu-item-hover-outline-offset,  var(--media-menu-item-outline-offset, -1px));
      }

      :host(:hover) {
        cursor: var(--media-cursor, pointer);
        background: var(--media-menu-item-hover-background, rgb(92 92 102 / .5));
        outline: var(--media-menu-item-hover-outline);
        outline-offset: var(--media-menu-item-hover-outline-offset,  var(--media-menu-item-outline-offset, -1px));
      }

      :host([aria-checked="true"]) {
        background: var(--media-menu-item-checked-background);
      }

      :host([hidden]) {
        display: none;
      }

      :host([disabled]) {
        pointer-events: none;
        color: rgba(255, 255, 255, .3);
      }

      slot:not([name]) {
        width: 100%;
      }

      slot:not([name="submenu"]) {
        display: inline-flex;
        align-items: center;
        transition: inherit;
        opacity: var(--media-menu-item-opacity, 1);
      }

      slot[name="description"] {
        justify-content: end;
      }

      slot[name="description"] > span {
        display: inline-block;
        margin-inline: 1em .2em;
        max-width: var(--media-menu-item-description-max-width, 100px);
        text-overflow: ellipsis;
        overflow: hidden;
        font-size: .8em;
        font-weight: 400;
        text-align: right;
        position: relative;
        top: .04em;
      }

      slot[name="checked-indicator"] {
        display: none;
      }

      :host(:is([role="menuitemradio"],[role="menuitemcheckbox"])) slot[name="checked-indicator"] {
        display: var(--media-menu-item-checked-indicator-display, inline-block);
      }

      
      svg, img, ::slotted(svg), ::slotted(img) {
        height: var(--media-menu-item-icon-height, var(--media-control-height, 24px));
        fill: var(--media-icon-color, var(--media-primary-color, rgb(238 238 238)));
        display: block;
      }

      
      [part~="indicator"],
      ::slotted([part~="indicator"]) {
        fill: var(--media-menu-item-indicator-fill,
          var(--media-icon-color, var(--media-primary-color, rgb(238 238 238))));
        height: var(--media-menu-item-indicator-height, 1.25em);
        margin-right: .5ch;
      }

      [part~="checked-indicator"] {
        visibility: hidden;
      }

      :host([aria-checked="true"]) [part~="checked-indicator"] {
        visibility: visible;
      }
    </style>
    <slot name="checked-indicator">
      <svg aria-hidden="true" viewBox="0 1 24 24" part="checked-indicator indicator">
        <path d="m10 15.17 9.193-9.191 1.414 1.414-10.606 10.606-6.364-6.364 1.414-1.414 4.95 4.95Z"/>
      </svg>
    </slot>
    <slot name="prefix"></slot>
    <slot></slot>
    <slot name="description"></slot>
    <slot name="suffix">
      ${this.getSuffixSlotInnerHTML(e)}
    </slot>
    <slot name="submenu"></slot>
  `},Zd.getSuffixSlotInnerHTML=function(e){return``};function Qd(e){return e.type===`radio`||e.type===`checkbox`}function $d(e,t){if(!e)return null;let{host:n}=e.getRootNode();return!t&&n?$d(e,n):t?.items?t:$d(t,t?.parentNode)}M.customElements.get(`media-chrome-menu-item`)||M.customElements.define(`media-chrome-menu-item`,Zd);var ef=class extends kd{get anchorElement(){return this.anchor===`auto`?Mt(this).querySelector(`media-settings-menu-button`):super.anchorElement}};ef.getTemplateHTML=function(e){return`
    ${kd.getTemplateHTML(e)}
    <style>
      :host {
        --_menu-bg: rgb(20 20 30 / .8);
        background: var(--media-settings-menu-background,
            var(--media-menu-background,
              var(--media-control-background,
                var(--media-secondary-color, var(--_menu-bg)))));
        min-width: var(--media-settings-menu-min-width, 170px);
        border-radius: 2px 2px 0 0;
        overflow: hidden;
      }

      @-moz-document url-prefix() {
        :host{
          --_menu-bg: rgb(20 20 30);
        }
      }

      :host([role="menu"]) {
        
        justify-content: end;
      }

      slot:not([name]) {
        justify-content: var(--media-settings-menu-justify-content);
        flex-direction: var(--media-settings-menu-flex-direction, column);
        overflow: visible;
      }

      #container.has-expanded {
        --media-settings-menu-item-opacity: 0;
      }
    </style>
  `},M.customElements.get(`media-settings-menu`)||M.customElements.define(`media-settings-menu`,ef);var tf=class extends Zd{};tf.shadowRootOptions={mode:`open`},tf.getTemplateHTML=function(e){return`
    ${Zd.getTemplateHTML.call(this,e)}
    <style>
      slot:not([name="submenu"]) {
        opacity: var(--media-settings-menu-item-opacity, var(--media-menu-item-opacity));
      }

      :host([aria-expanded="true"]:hover) {
        background: transparent;
      }
    </style>
  `},tf.getSuffixSlotInnerHTML=function(e){return`
    <svg aria-hidden="true" viewBox="0 0 20 24">
      <path d="m8.12 17.585-.742-.669 4.2-4.665-4.2-4.666.743-.669 4.803 5.335-4.803 5.334Z"/>
    </svg>
  `},M.customElements.get(`media-settings-menu-item`)||M.customElements.define(`media-settings-menu-item`,tf);var nf=class extends K{connectedCallback(){super.connectedCallback(),this.invokeTargetElement&&this.setAttribute(`aria-haspopup`,`menu`)}get invokeTarget(){return this.getAttribute(`invoketarget`)}set invokeTarget(e){this.setAttribute(`invoketarget`,`${e}`)}get invokeTargetElement(){return this.invokeTarget?Bt(this)?.querySelector(`#${this.invokeTarget}`):null}handleClick(){var e;(e=this.invokeTargetElement)==null||e.dispatchEvent(new Tu({relatedTarget:this}))}};M.customElements.get(`media-chrome-menu-button`)||M.customElements.define(`media-chrome-menu-button`,nf);var rf=class extends nf{static get observedAttributes(){return[...super.observedAttributes,`target`]}connectedCallback(){super.connectedCallback(),this.setAttribute(`aria-label`,C(`settings`))}get invokeTargetElement(){return this.invokeTarget==null?Mt(this).querySelector(`media-settings-menu`):super.invokeTargetElement}};rf.getSlotTemplateHTML=function(){return`
    <style>
      :host([aria-expanded="true"]) slot[name=tooltip] {
        display: none;
      }
    </style>
    <slot name="icon">
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <path d="M4.5 14.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Zm7.5 0a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Zm7.5 0a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"/>
      </svg>
    </slot>
  `},rf.getTooltipContentHTML=function(){return C(`Settings`)},M.customElements.get(`media-settings-menu-button`)||M.customElements.define(`media-settings-menu-button`,rf);var af=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},of=(e,t,n)=>(af(e,t,`read from private field`),n?n.call(e):t.get(e)),sf=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},cf=(e,t,n,r)=>(af(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),lf=(e,t,n)=>(af(e,t,`access private method`),n),uf,df,ff,pf,mf,hf;function gf(e){return e.label?e.label:e.language?e.language:e.kind?e.kind:C(`Audio`)}var _f=class extends kd{constructor(){super(...arguments),sf(this,ff),sf(this,mf),sf(this,uf,[]),sf(this,df,void 0)}static get observedAttributes(){return[...super.observedAttributes,k.MEDIA_AUDIO_TRACK_LIST,k.MEDIA_AUDIO_TRACK_ENABLED,k.MEDIA_AUDIO_TRACK_UNAVAILABLE]}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),e===k.MEDIA_AUDIO_TRACK_ENABLED&&t!==n?this.value=n:e===k.MEDIA_AUDIO_TRACK_LIST&&t!==n&&(cf(this,uf,ot(n??``)),lf(this,ff,pf).call(this))}connectedCallback(){super.connectedCallback(),this.addEventListener(`change`,lf(this,mf,hf))}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener(`change`,lf(this,mf,hf))}get anchorElement(){return this.anchor===`auto`?Mt(this)?.querySelector(`media-audio-track-menu-button`):super.anchorElement}get mediaAudioTrackList(){return of(this,uf)}set mediaAudioTrackList(e){cf(this,uf,e),lf(this,ff,pf).call(this)}get mediaAudioTrackEnabled(){return R(this,k.MEDIA_AUDIO_TRACK_ENABLED)??``}set mediaAudioTrackEnabled(e){z(this,k.MEDIA_AUDIO_TRACK_ENABLED,e)}};uf=new WeakMap,df=new WeakMap,ff=new WeakSet,pf=function(){if(of(this,df)===JSON.stringify(this.mediaAudioTrackList))return;cf(this,df,JSON.stringify(this.mediaAudioTrackList));let e=this.mediaAudioTrackList;this.defaultSlot.textContent=``,e.sort((e,t)=>e.id.localeCompare(t.id,void 0,{numeric:!0}));for(let t of e){let e=Ed({type:`radio`,text:this.formatMenuItemText(gf(t),t),value:`${t.id}`,checked:t.enabled});e.prepend(Dd(this,`checked-indicator`)),this.defaultSlot.append(e)}},mf=new WeakSet,hf=function(){if(this.value==null)return;let e=new M.CustomEvent(D.MEDIA_AUDIO_TRACK_REQUEST,{composed:!0,bubbles:!0,detail:this.value});this.dispatchEvent(e)},M.customElements.get(`media-audio-track-menu`)||M.customElements.define(`media-audio-track-menu`,_f);var vf=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M11 17H9.5V7H11v10Zm-3-3H6.5v-4H8v4Zm6-5h-1.5v6H14V9Zm3 7h-1.5V8H17v8Z"/>
  <path d="M22 12c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2s10 4.477 10 10Zm-2 0a8 8 0 1 0-16 0 8 8 0 0 0 16 0Z"/>
</svg>`,yf=e=>{let t=C(`Audio`);e.setAttribute(`aria-label`,t)},bf=class extends nf{static get observedAttributes(){return[...super.observedAttributes,k.MEDIA_AUDIO_TRACK_ENABLED,k.MEDIA_AUDIO_TRACK_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),yf(this)}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),e===k.MEDIA_LANG&&yf(this)}get invokeTargetElement(){return this.invokeTarget==null?Mt(this)?.querySelector(`media-audio-track-menu`):super.invokeTargetElement}get mediaAudioTrackEnabled(){return R(this,k.MEDIA_AUDIO_TRACK_ENABLED)??``}set mediaAudioTrackEnabled(e){z(this,k.MEDIA_AUDIO_TRACK_ENABLED,e)}};bf.getSlotTemplateHTML=function(){return`
    <style>
      :host([aria-expanded="true"]) slot[name=tooltip] {
        display: none;
      }
    </style>
    <slot name="icon">${vf}</slot>
  `},bf.getTooltipContentHTML=function(){return C(`Audio`)},M.customElements.get(`media-audio-track-menu-button`)||M.customElements.define(`media-audio-track-menu-button`,bf);var xf=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},Sf=(e,t,n)=>(xf(e,t,`read from private field`),n?n.call(e):t.get(e)),Cf=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},wf=(e,t,n,r)=>(xf(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),Tf=(e,t,n)=>(xf(e,t,`access private method`),n),Ef,Df,Of,kf,Af,jf=`
  <svg aria-hidden="true" viewBox="0 0 26 24" part="captions-indicator indicator">
    <path d="M22.83 5.68a2.58 2.58 0 0 0-2.3-2.5c-3.62-.24-11.44-.24-15.06 0a2.58 2.58 0 0 0-2.3 2.5c-.23 4.21-.23 8.43 0 12.64a2.58 2.58 0 0 0 2.3 2.5c3.62.24 11.44.24 15.06 0a2.58 2.58 0 0 0 2.3-2.5c.23-4.21.23-8.43 0-12.64Zm-11.39 9.45a3.07 3.07 0 0 1-1.91.57 3.06 3.06 0 0 1-2.34-1 3.75 3.75 0 0 1-.92-2.67 3.92 3.92 0 0 1 .92-2.77 3.18 3.18 0 0 1 2.43-1 2.94 2.94 0 0 1 2.13.78c.364.359.62.813.74 1.31l-1.43.35a1.49 1.49 0 0 0-1.51-1.17 1.61 1.61 0 0 0-1.29.58 2.79 2.79 0 0 0-.5 1.89 3 3 0 0 0 .49 1.93 1.61 1.61 0 0 0 1.27.58 1.48 1.48 0 0 0 1-.37 2.1 2.1 0 0 0 .59-1.14l1.4.44a3.23 3.23 0 0 1-1.07 1.69Zm7.22 0a3.07 3.07 0 0 1-1.91.57 3.06 3.06 0 0 1-2.34-1 3.75 3.75 0 0 1-.92-2.67 3.88 3.88 0 0 1 .93-2.77 3.14 3.14 0 0 1 2.42-1 3 3 0 0 1 2.16.82 2.8 2.8 0 0 1 .73 1.31l-1.43.35a1.49 1.49 0 0 0-1.51-1.21 1.61 1.61 0 0 0-1.29.58A2.79 2.79 0 0 0 15 12a3 3 0 0 0 .49 1.93 1.61 1.61 0 0 0 1.27.58 1.44 1.44 0 0 0 1-.37 2.1 2.1 0 0 0 .6-1.15l1.4.44a3.17 3.17 0 0 1-1.1 1.7Z"/>
  </svg>`;function Mf(e){return e.label?e.label:e.language?e.language:C(`Captions`)}var Nf=class extends kd{constructor(){super(...arguments),Cf(this,Df),Cf(this,kf),Cf(this,Ef,void 0)}static get observedAttributes(){return[...super.observedAttributes,k.MEDIA_SUBTITLES_LIST,k.MEDIA_SUBTITLES_SHOWING]}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),e===k.MEDIA_SUBTITLES_LIST&&t!==n?Tf(this,Df,Of).call(this):e===k.MEDIA_SUBTITLES_SHOWING&&t!==n&&(this.value=n||``,Tf(this,Df,Of).call(this))}connectedCallback(){super.connectedCallback(),this.addEventListener(`change`,Tf(this,kf,Af))}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener(`change`,Tf(this,kf,Af))}get anchorElement(){return this.anchor===`auto`?Mt(this).querySelector(`media-captions-menu-button`):super.anchorElement}get mediaSubtitlesList(){return Pf(this,k.MEDIA_SUBTITLES_LIST)}set mediaSubtitlesList(e){Ff(this,k.MEDIA_SUBTITLES_LIST,e)}get mediaSubtitlesShowing(){return Pf(this,k.MEDIA_SUBTITLES_SHOWING)}set mediaSubtitlesShowing(e){Ff(this,k.MEDIA_SUBTITLES_SHOWING,e)}};Ef=new WeakMap,Df=new WeakSet,Of=function(){let e=Sf(this,Ef)!==JSON.stringify(this.mediaSubtitlesList),t=this.value!==this.getAttribute(k.MEDIA_SUBTITLES_SHOWING);if(!e&&!t)return;wf(this,Ef,JSON.stringify(this.mediaSubtitlesList)),this.defaultSlot.textContent=``;let n=!this.value,r=Ed({type:`radio`,text:this.formatMenuItemText(C(`Off`)),value:`off`,checked:n});r.prepend(Dd(this,`checked-indicator`)),this.defaultSlot.append(r);let i=this.mediaSubtitlesList;for(let e of i){let t=Ed({type:`radio`,text:this.formatMenuItemText(Mf(e),e),value:Or(e),checked:this.value==Or(e)});t.prepend(Dd(this,`checked-indicator`)),(e.kind??`subs`)===`captions`&&t.append(Dd(this,`captions-indicator`)),this.defaultSlot.append(t)}},kf=new WeakSet,Af=function(){let e=this.mediaSubtitlesShowing,t=this.getAttribute(k.MEDIA_SUBTITLES_SHOWING),n=this.value!==t;if(e?.length&&n&&this.dispatchEvent(new M.CustomEvent(D.MEDIA_DISABLE_SUBTITLES_REQUEST,{composed:!0,bubbles:!0,detail:e})),!this.value||!n)return;let r=new M.CustomEvent(D.MEDIA_SHOW_SUBTITLES_REQUEST,{composed:!0,bubbles:!0,detail:this.value});this.dispatchEvent(r)},Nf.getTemplateHTML=function(e){return`
    ${kd.getTemplateHTML(e)}
    <slot name="captions-indicator" hidden>${jf}</slot>
  `};var Pf=(e,t)=>{let n=e.getAttribute(t);return n?Er(n):[]},Ff=(e,t,n)=>{if(!n?.length){e.removeAttribute(t);return}let r=kr(n);e.getAttribute(t)!==r&&e.setAttribute(t,r)};M.customElements.get(`media-captions-menu`)||M.customElements.define(`media-captions-menu`,Nf);var If=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M22.83 5.68a2.58 2.58 0 0 0-2.3-2.5c-3.62-.24-11.44-.24-15.06 0a2.58 2.58 0 0 0-2.3 2.5c-.23 4.21-.23 8.43 0 12.64a2.58 2.58 0 0 0 2.3 2.5c3.62.24 11.44.24 15.06 0a2.58 2.58 0 0 0 2.3-2.5c.23-4.21.23-8.43 0-12.64Zm-11.39 9.45a3.07 3.07 0 0 1-1.91.57 3.06 3.06 0 0 1-2.34-1 3.75 3.75 0 0 1-.92-2.67 3.92 3.92 0 0 1 .92-2.77 3.18 3.18 0 0 1 2.43-1 2.94 2.94 0 0 1 2.13.78c.364.359.62.813.74 1.31l-1.43.35a1.49 1.49 0 0 0-1.51-1.17 1.61 1.61 0 0 0-1.29.58 2.79 2.79 0 0 0-.5 1.89 3 3 0 0 0 .49 1.93 1.61 1.61 0 0 0 1.27.58 1.48 1.48 0 0 0 1-.37 2.1 2.1 0 0 0 .59-1.14l1.4.44a3.23 3.23 0 0 1-1.07 1.69Zm7.22 0a3.07 3.07 0 0 1-1.91.57 3.06 3.06 0 0 1-2.34-1 3.75 3.75 0 0 1-.92-2.67 3.88 3.88 0 0 1 .93-2.77 3.14 3.14 0 0 1 2.42-1 3 3 0 0 1 2.16.82 2.8 2.8 0 0 1 .73 1.31l-1.43.35a1.49 1.49 0 0 0-1.51-1.21 1.61 1.61 0 0 0-1.29.58A2.79 2.79 0 0 0 15 12a3 3 0 0 0 .49 1.93 1.61 1.61 0 0 0 1.27.58 1.44 1.44 0 0 0 1-.37 2.1 2.1 0 0 0 .6-1.15l1.4.44a3.17 3.17 0 0 1-1.1 1.7Z"/>
</svg>`,Lf=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M17.73 14.09a1.4 1.4 0 0 1-1 .37 1.579 1.579 0 0 1-1.27-.58A3 3 0 0 1 15 12a2.8 2.8 0 0 1 .5-1.85 1.63 1.63 0 0 1 1.29-.57 1.47 1.47 0 0 1 1.51 1.2l1.43-.34A2.89 2.89 0 0 0 19 9.07a3 3 0 0 0-2.14-.78 3.14 3.14 0 0 0-2.42 1 3.91 3.91 0 0 0-.93 2.78 3.74 3.74 0 0 0 .92 2.66 3.07 3.07 0 0 0 2.34 1 3.07 3.07 0 0 0 1.91-.57 3.17 3.17 0 0 0 1.07-1.74l-1.4-.45c-.083.43-.3.822-.62 1.12Zm-7.22 0a1.43 1.43 0 0 1-1 .37 1.58 1.58 0 0 1-1.27-.58A3 3 0 0 1 7.76 12a2.8 2.8 0 0 1 .5-1.85 1.63 1.63 0 0 1 1.29-.57 1.47 1.47 0 0 1 1.51 1.2l1.43-.34a2.81 2.81 0 0 0-.74-1.32 2.94 2.94 0 0 0-2.13-.78 3.18 3.18 0 0 0-2.43 1 4 4 0 0 0-.92 2.78 3.74 3.74 0 0 0 .92 2.66 3.07 3.07 0 0 0 2.34 1 3.07 3.07 0 0 0 1.91-.57 3.23 3.23 0 0 0 1.07-1.74l-1.4-.45a2.06 2.06 0 0 1-.6 1.07Zm12.32-8.41a2.59 2.59 0 0 0-2.3-2.51C18.72 3.05 15.86 3 13 3c-2.86 0-5.72.05-7.53.17a2.59 2.59 0 0 0-2.3 2.51c-.23 4.207-.23 8.423 0 12.63a2.57 2.57 0 0 0 2.3 2.5c1.81.13 4.67.19 7.53.19 2.86 0 5.72-.06 7.53-.19a2.57 2.57 0 0 0 2.3-2.5c.23-4.207.23-8.423 0-12.63Zm-1.49 12.53a1.11 1.11 0 0 1-.91 1.11c-1.67.11-4.45.18-7.43.18-2.98 0-5.76-.07-7.43-.18a1.11 1.11 0 0 1-.91-1.11c-.21-4.14-.21-8.29 0-12.43a1.11 1.11 0 0 1 .91-1.11C7.24 4.56 10 4.49 13 4.49s5.76.07 7.43.18a1.11 1.11 0 0 1 .91 1.11c.21 4.14.21 8.29 0 12.43Z"/>
</svg>`,Rf=e=>{e.setAttribute(`data-captions-enabled`,Pr(e).toString())},zf=e=>{e.setAttribute(`aria-label`,C(`closed captions`))},Bf=class extends nf{static get observedAttributes(){return[...super.observedAttributes,k.MEDIA_SUBTITLES_LIST,k.MEDIA_SUBTITLES_SHOWING,k.MEDIA_LANG]}connectedCallback(){super.connectedCallback(),zf(this),Rf(this)}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),e===k.MEDIA_SUBTITLES_SHOWING?Rf(this):e===k.MEDIA_LANG&&zf(this)}get invokeTargetElement(){return this.invokeTarget==null?Mt(this)?.querySelector(`media-captions-menu`):super.invokeTargetElement}get mediaSubtitlesList(){return Vf(this,k.MEDIA_SUBTITLES_LIST)}set mediaSubtitlesList(e){Hf(this,k.MEDIA_SUBTITLES_LIST,e)}get mediaSubtitlesShowing(){return Vf(this,k.MEDIA_SUBTITLES_SHOWING)}set mediaSubtitlesShowing(e){Hf(this,k.MEDIA_SUBTITLES_SHOWING,e)}};Bf.getSlotTemplateHTML=function(){return`
    <style>
      :host([data-captions-enabled="true"]) slot[name=off] {
        display: none !important;
      }

      
      :host(:not([data-captions-enabled="true"])) slot[name=on] {
        display: none !important;
      }

      :host([aria-expanded="true"]) slot[name=tooltip] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="on">${If}</slot>
      <slot name="off">${Lf}</slot>
    </slot>
  `},Bf.getTooltipContentHTML=function(){return C(`Captions`)};var Vf=(e,t)=>{let n=e.getAttribute(t);return n?Er(n):[]},Hf=(e,t,n)=>{if(!n?.length){e.removeAttribute(t);return}let r=kr(n);e.getAttribute(t)!==r&&e.setAttribute(t,r)};M.customElements.get(`media-captions-menu-button`)||M.customElements.define(`media-captions-menu-button`,Bf);var Uf=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},Wf=(e,t,n)=>(Uf(e,t,`read from private field`),n?n.call(e):t.get(e)),Gf=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},Kf=(e,t,n)=>(Uf(e,t,`access private method`),n),qf,Jf,Yf,Xf,Zf,Qf={RATES:`rates`},$f=class extends kd{constructor(){super(),Gf(this,Jf),Gf(this,Xf),Gf(this,qf,new Cr(this,Qf.RATES,{defaultValue:Ls})),Kf(this,Jf,Yf).call(this)}static get observedAttributes(){return[...super.observedAttributes,k.MEDIA_PLAYBACK_RATE,Qf.RATES]}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),e===k.MEDIA_PLAYBACK_RATE&&t!=n?(this.value=n,Kf(this,Jf,Yf).call(this)):e===Qf.RATES&&t!=n&&(Wf(this,qf).value=n,Kf(this,Jf,Yf).call(this))}connectedCallback(){super.connectedCallback(),this.addEventListener(`change`,Kf(this,Xf,Zf))}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener(`change`,Kf(this,Xf,Zf))}get anchorElement(){return this.anchor===`auto`?Mt(this).querySelector(`media-playback-rate-menu-button`):super.anchorElement}get rates(){return Wf(this,qf)}set rates(e){e?Array.isArray(e)?Wf(this,qf).value=e.join(` `):typeof e==`string`&&(Wf(this,qf).value=e):Wf(this,qf).value=``,Kf(this,Jf,Yf).call(this)}get mediaPlaybackRate(){return P(this,k.MEDIA_PLAYBACK_RATE,1)}set mediaPlaybackRate(e){F(this,k.MEDIA_PLAYBACK_RATE,e)}};qf=new WeakMap,Jf=new WeakSet,Yf=function(){this.defaultSlot.textContent=``;let e=Rs(this.mediaPlaybackRate),t=new Set(Array.from(Wf(this,qf)).map(e=>Rs(Number(e))));e>0&&!t.has(e)&&t.add(e);let n=Array.from(t).sort((e,t)=>e-t);for(let t of n){let n=Ed({type:`radio`,text:this.formatMenuItemText(`${t}x`,t),value:t.toString(),checked:e===t});n.prepend(Dd(this,`checked-indicator`)),this.defaultSlot.append(n)}},Xf=new WeakSet,Zf=function(){if(!this.value)return;let e=new M.CustomEvent(D.MEDIA_PLAYBACK_RATE_REQUEST,{composed:!0,bubbles:!0,detail:this.value});this.dispatchEvent(e)},M.customElements.get(`media-playback-rate-menu`)||M.customElements.define(`media-playback-rate-menu`,$f);var ep=class extends nf{static get observedAttributes(){return[...super.observedAttributes,k.MEDIA_PLAYBACK_RATE]}constructor(){super(),this.container=this.shadowRoot.querySelector(`slot[name="icon"]`),this.container.innerHTML=`${Rs(this.mediaPlaybackRate??1)}x`}attributeChangedCallback(e,t,n){if(super.attributeChangedCallback(e,t,n),e===k.MEDIA_PLAYBACK_RATE){let e=n?+n:NaN,t=Rs(Number.isNaN(e)?1:e);this.container.innerHTML=`${t}x`,this.setAttribute(`aria-label`,C(`Playback rate {playbackRate}`,{playbackRate:t}))}}get invokeTargetElement(){return this.invokeTarget==null?Mt(this).querySelector(`media-playback-rate-menu`):super.invokeTargetElement}get mediaPlaybackRate(){return P(this,k.MEDIA_PLAYBACK_RATE,1)}set mediaPlaybackRate(e){F(this,k.MEDIA_PLAYBACK_RATE,e)}};ep.getSlotTemplateHTML=function(e){return`
    <style>
      :host {
        min-width: 5ch;
        padding: var(--media-button-padding, var(--media-control-padding, 10px 5px));
      }

      :host([aria-expanded="true"]) slot {
        display: block;
      }

      :host([aria-expanded="true"]) slot[name=tooltip] {
        display: none;
      }
    </style>
    <slot name="icon">${e.mediaplaybackrate?Rs(+e.mediaplaybackrate):1}x</slot>
  `},ep.getTooltipContentHTML=function(){return C(`Playback rate`)},M.customElements.get(`media-playback-rate-menu-button`)||M.customElements.define(`media-playback-rate-menu-button`,ep);var tp=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},np=(e,t,n)=>(tp(e,t,`read from private field`),n?n.call(e):t.get(e)),rp=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},ip=(e,t,n,r)=>(tp(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),ap=(e,t,n)=>(tp(e,t,`access private method`),n),op,sp,cp,lp,up,dp,fp=class extends kd{constructor(){super(...arguments),rp(this,cp),rp(this,up),rp(this,op,[]),rp(this,sp,{})}static get observedAttributes(){return[...super.observedAttributes,k.MEDIA_RENDITION_LIST,k.MEDIA_RENDITION_SELECTED,k.MEDIA_RENDITION_UNAVAILABLE,k.MEDIA_HEIGHT,k.MEDIA_WIDTH]}static formatMenuItemText(e,t){return super.formatMenuItemText(e,t)}static formatRendition(e,{showBitrate:t=!1}={}){let n=`${Math.min(e.width,e.height)}p`;if(t&&e.bitrate){let t=e.bitrate/1e6;return`${n} (${t.toFixed(+(t<1))} Mbps)`}return this.formatMenuItemText(n,e)}static compareRendition(e,t){return t.height===e.height?(t.bitrate??0)-(e.bitrate??0):t.height-e.height}attributeChangedCallback(e,t,n){if(super.attributeChangedCallback(e,t,n),t!==n)switch(e){case k.MEDIA_RENDITION_SELECTED:this.value=n??`auto`,ap(this,cp,lp).call(this);break;case k.MEDIA_RENDITION_LIST:ip(this,op,rt(n)),ap(this,cp,lp).call(this);break;case k.MEDIA_HEIGHT:case k.MEDIA_WIDTH:ap(this,cp,lp).call(this)}}connectedCallback(){super.connectedCallback(),this.addEventListener(`change`,ap(this,up,dp))}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener(`change`,ap(this,up,dp))}get anchorElement(){return this.anchor===`auto`?Mt(this).querySelector(`media-rendition-menu-button`):super.anchorElement}get mediaRenditionList(){return np(this,op)}set mediaRenditionList(e){ip(this,op,e),ap(this,cp,lp).call(this)}get mediaRenditionSelected(){return R(this,k.MEDIA_RENDITION_SELECTED)}set mediaRenditionSelected(e){z(this,k.MEDIA_RENDITION_SELECTED,e)}get mediaHeight(){return P(this,k.MEDIA_HEIGHT)}set mediaHeight(e){F(this,k.MEDIA_HEIGHT,e)}get mediaWidth(){return P(this,k.MEDIA_WIDTH)}set mediaWidth(e){F(this,k.MEDIA_WIDTH,e)}compareRendition(e,t){return this.constructor.compareRendition(e,t)}formatMenuItemText(e,t){return this.constructor.formatMenuItemText(e,t)}formatRendition(e,t){return this.constructor.formatRendition(e,t)}showRenditionBitrate(e){return this.mediaRenditionList.some(t=>t!==e&&t.height===e.height&&t.bitrate!==e.bitrate)}};op=new WeakMap,sp=new WeakMap,cp=new WeakSet,lp=function(){let e=!this.mediaRenditionSelected;if(np(this,sp).mediaRenditionList===JSON.stringify(this.mediaRenditionList)&&np(this,sp).mediaHeight===this.mediaHeight&&np(this,sp).mediaWidth===this.mediaWidth&&np(this,sp).isAuto===e)return;np(this,sp).mediaRenditionList=JSON.stringify(this.mediaRenditionList),np(this,sp).mediaHeight=this.mediaHeight,np(this,sp).mediaWidth=this.mediaWidth,np(this,sp).isAuto=e;let t=this.mediaRenditionList.sort(this.compareRendition.bind(this)),n=t.find(e=>e.id===this.mediaRenditionSelected);for(let e of t)e.selected=e===n;this.defaultSlot.textContent=``;for(let n of t){let t=Ed({type:`radio`,text:this.formatRendition(n,{showBitrate:this.showRenditionBitrate(n)}),value:`${n.id}`,checked:n.selected&&!e});t.prepend(Dd(this,`checked-indicator`)),this.defaultSlot.append(t)}let r=n&&this.showRenditionBitrate(n),i;e&&(n?i=this.formatMenuItemText(`${C(`Auto`)} \u2022 ${this.formatRendition(n,{showBitrate:r})}`,n):this.mediaHeight>0&&this.mediaWidth>0&&(i=this.formatMenuItemText(`${C(`Auto`)} (${Math.min(this.mediaWidth,this.mediaHeight)}p)`))),i||=this.formatMenuItemText(C(`Auto`));let a=Ed({type:`radio`,text:i,value:`auto`,checked:e});a.dataset.description=i,a.prepend(Dd(this,`checked-indicator`)),this.defaultSlot.append(a)},up=new WeakSet,dp=function(){if(this.value==null)return;let e=new M.CustomEvent(D.MEDIA_RENDITION_REQUEST,{composed:!0,bubbles:!0,detail:this.value});this.dispatchEvent(e)},M.customElements.get(`media-rendition-menu`)||M.customElements.define(`media-rendition-menu`,fp);var pp=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M13.5 2.5h2v6h-2v-2h-11v-2h11v-2Zm4 2h4v2h-4v-2Zm-12 4h2v6h-2v-2h-3v-2h3v-2Zm4 2h12v2h-12v-2Zm1 4h2v6h-2v-2h-8v-2h8v-2Zm4 2h7v2h-7v-2Z" />
</svg>`,mp=class extends nf{static get observedAttributes(){return[...super.observedAttributes,k.MEDIA_RENDITION_SELECTED,k.MEDIA_RENDITION_UNAVAILABLE,k.MEDIA_HEIGHT]}connectedCallback(){super.connectedCallback(),this.setAttribute(`aria-label`,C(`quality`))}get invokeTargetElement(){return this.invokeTarget==null?Mt(this).querySelector(`media-rendition-menu`):super.invokeTargetElement}get mediaRenditionSelected(){return R(this,k.MEDIA_RENDITION_SELECTED)}set mediaRenditionSelected(e){z(this,k.MEDIA_RENDITION_SELECTED,e)}get mediaHeight(){return P(this,k.MEDIA_HEIGHT)}set mediaHeight(e){F(this,k.MEDIA_HEIGHT,e)}};mp.getSlotTemplateHTML=function(){return`
    <style>
      :host([aria-expanded="true"]) slot[name=tooltip] {
        display: none;
      }
    </style>
    <slot name="icon">${pp}</slot>
  `},mp.getTooltipContentHTML=function(){return C(`Quality`)},M.customElements.get(`media-rendition-menu-button`)||M.customElements.define(`media-rendition-menu-button`,mp);var hp=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},gp=(e,t,n)=>(hp(e,t,`read from private field`),n?n.call(e):t.get(e)),_p=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},vp=(e,t,n,r)=>(hp(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),yp=(e,t,n)=>(hp(e,t,`access private method`),n),bp,xp,Sp,Cp,wp,Tp,Ep,Dp,Op,kp,Ap,jp,Mp,Np,Pp,Fp=class extends kd{constructor(){super(),_p(this,xp),_p(this,Cp),_p(this,Tp),_p(this,Dp),_p(this,Ap),_p(this,bp,!1),_p(this,kp,e=>{let t=e.target,n=t?.nodeName===`VIDEO`,r=yp(this,Dp,Op).call(this,t);(n||r)&&(gp(this,bp)?yp(this,Cp,wp).call(this):yp(this,Ap,jp).call(this,e))}),_p(this,Mp,e=>{let t=e.target,n=this.contains(t),r=e.button===2,i=t?.nodeName===`VIDEO`,a=yp(this,Dp,Op).call(this,t);n||r&&(i||a)||yp(this,Cp,wp).call(this)}),_p(this,Np,e=>{e.key===`Escape`&&yp(this,Cp,wp).call(this)}),_p(this,Pp,e=>{let t=e.target;if(t.matches?.call(t,`button[invoke="copy"]`)){let e=t.closest(`media-context-menu-item`)?.querySelector(`input[slot="copy"]`);e&&navigator.clipboard.writeText(e.value)}yp(this,Cp,wp).call(this)}),this.setAttribute(`noautohide`,``),yp(this,xp,Sp).call(this)}connectedCallback(){super.connectedCallback(),Mt(this).addEventListener(`contextmenu`,gp(this,kp)),this.addEventListener(`click`,gp(this,Pp))}disconnectedCallback(){super.disconnectedCallback(),Mt(this).removeEventListener(`contextmenu`,gp(this,kp)),this.removeEventListener(`click`,gp(this,Pp)),document.removeEventListener(`mousedown`,gp(this,Mp)),document.removeEventListener(`keydown`,gp(this,Np))}};bp=new WeakMap,xp=new WeakSet,Sp=function(){this.hidden=!gp(this,bp)},Cp=new WeakSet,wp=function(){vp(this,bp,!1),yp(this,xp,Sp).call(this)},Tp=new WeakSet,Ep=function(){document.querySelectorAll(`media-context-menu`).forEach(e=>{var t;e!==this&&yp(t=e,Cp,wp).call(t)})},Dp=new WeakSet,Op=function(e){return e?e.hasAttribute(`slot`)&&e.getAttribute(`slot`)===`media`?!0:e.nodeName.includes(`-`)&&e.tagName.includes(`-`)?e.hasAttribute(`src`)||e.hasAttribute(`poster`)||e.hasAttribute(`preload`)||e.hasAttribute(`playsinline`):!1:!1},kp=new WeakMap,Ap=new WeakSet,jp=function(e){e.preventDefault(),yp(this,Tp,Ep).call(this),vp(this,bp,!0),this.style.position=`fixed`,this.style.left=`${e.clientX}px`,this.style.top=`${e.clientY}px`,yp(this,xp,Sp).call(this),document.addEventListener(`mousedown`,gp(this,Mp),{once:!0}),document.addEventListener(`keydown`,gp(this,Np),{once:!0})},Mp=new WeakMap,Np=new WeakMap,Pp=new WeakMap,Fp.getTemplateHTML=function(e){return`
      ${kd.getTemplateHTML(e)}
      <style>
        :host {
          --_menu-bg: rgb(20 20 30 / .8);
          background: var(--media-settings-menu-background,
            var(--media-menu-background,
              var(--media-control-background,
                var(--media-secondary-color, var(--_menu-bg)))));
          min-width: var(--media-settings-menu-min-width, 170px);
          border-radius: 2px;
          overflow: hidden;
        }
      </style>
    `},M.customElements.get(`media-context-menu`)||M.customElements.define(`media-context-menu`,Fp);var Ip=class extends Zd{};Ip.shadowRootOptions={mode:`open`},Ip.getTemplateHTML=function(e){return`
    ${Zd.getTemplateHTML.call(this,e)}
    <style>
        ::slotted(*) {
            color: var(--media-text-color, white);
            text-decoration: none;
            border: none;
            background: none;
            cursor: pointer;
            padding: 0;
            min-height: var(--media-control-height, 24px);
        }
    </style>
  `},M.customElements.get(`media-context-menu-item`)||M.customElements.define(`media-context-menu-item`,Ip);function Lp(e){if(typeof e==`boolean`)return e?``:void 0;if(typeof e!=`function`){if(Array.isArray(e)&&e.every(e=>typeof e==`string`||typeof e==`number`||typeof e==`boolean`))return e.join(` `);if(!(typeof e==`object`&&e))return e}}var Rp=E({tagName:`media-chrome-menu`,elementClass:kd,react:b.default,toAttributeValue:Lp,defaultProps:{suppressHydrationWarning:!0}}),zp=E({tagName:`media-chrome-menu-item`,elementClass:Zd,react:b.default,toAttributeValue:Lp,defaultProps:{suppressHydrationWarning:!0}});E({tagName:`media-settings-menu`,elementClass:ef,react:b.default,toAttributeValue:Lp,defaultProps:{suppressHydrationWarning:!0}}),E({tagName:`media-settings-menu-item`,elementClass:tf,react:b.default,toAttributeValue:Lp,defaultProps:{suppressHydrationWarning:!0}}),E({tagName:`media-chrome-menu-button`,elementClass:nf,react:b.default,toAttributeValue:Lp,defaultProps:{suppressHydrationWarning:!0}}),E({tagName:`media-settings-menu-button`,elementClass:rf,react:b.default,toAttributeValue:Lp,defaultProps:{suppressHydrationWarning:!0}}),E({tagName:`media-audio-track-menu`,elementClass:_f,react:b.default,toAttributeValue:Lp,defaultProps:{suppressHydrationWarning:!0}}),E({tagName:`media-audio-track-menu-button`,elementClass:bf,react:b.default,toAttributeValue:Lp,defaultProps:{suppressHydrationWarning:!0}});var Bp=E({tagName:`media-captions-menu`,elementClass:Nf,react:b.default,toAttributeValue:Lp,defaultProps:{suppressHydrationWarning:!0}}),Vp=E({tagName:`media-captions-menu-button`,elementClass:Bf,react:b.default,toAttributeValue:Lp,defaultProps:{suppressHydrationWarning:!0}});E({tagName:`media-playback-rate-menu`,elementClass:$f,react:b.default,toAttributeValue:Lp,defaultProps:{suppressHydrationWarning:!0}});var Hp=E({tagName:`media-playback-rate-menu-button`,elementClass:ep,react:b.default,toAttributeValue:Lp,defaultProps:{suppressHydrationWarning:!0}});E({tagName:`media-rendition-menu`,elementClass:fp,react:b.default,toAttributeValue:Lp,defaultProps:{suppressHydrationWarning:!0}}),E({tagName:`media-rendition-menu-button`,elementClass:mp,react:b.default,toAttributeValue:Lp,defaultProps:{suppressHydrationWarning:!0}}),E({tagName:`media-context-menu`,elementClass:Fp,react:b.default,toAttributeValue:Lp,defaultProps:{suppressHydrationWarning:!0}}),E({tagName:`media-context-menu-item`,elementClass:Ip,react:b.default,toAttributeValue:Lp,defaultProps:{suppressHydrationWarning:!0}});var $={controller:`_controller_dncyy_5`,dim:`_dim_dncyy_55`,scrim:`_scrim_dncyy_64`,barSpacer:`_barSpacer_dncyy_111`,volumeIndicatorLayer:`_volumeIndicatorLayer_dncyy_117`,speedBadgeLayer:`_speedBadgeLayer_dncyy_134`,contextMenu:`_contextMenu_dncyy_135`,contextMenuBackdrop:`_contextMenuBackdrop_dncyy_136`,volumeIndicator:`_volumeIndicator_dncyy_117`,gestureIndicator:`_gestureIndicator_dncyy_159`,speedBadge:`_speedBadge_dncyy_134`,speedBadgeArrows:`_speedBadgeArrows_dncyy_196`,speedBadgeArrow:`_speedBadgeArrow_dncyy_196`,sheetBackdrop:`_sheetBackdrop_dncyy_228`,rateSheet:`_rateSheet_dncyy_238`,rateSheetIn:`_rateSheetIn_dncyy_587`,rateSheetTitle:`_rateSheetTitle_dncyy_270`,rateSheetItem:`_rateSheetItem_dncyy_277`,volumeIndicatorBar:`_volumeIndicatorBar_dncyy_298`,volumeIndicatorFill:`_volumeIndicatorFill_dncyy_306`,centerPlayLayer:`_centerPlayLayer_dncyy_324`,centerPlay:`_centerPlay_dncyy_324`,centerPlayIcon:`_centerPlayIcon_dncyy_375`,centerPauseIcon:`_centerPauseIcon_dncyy_376`,popupHost:`_popupHost_dncyy_429`,volumePanel:`_volumePanel_dncyy_435`,contextMenuItem:`_contextMenuItem_dncyy_544`},Up=`application/vnd.apple.mpegurl`,Wp=5,Gp=.05,Kp=900,qp=400,Jp=2,Yp=[2,1.5,1.25,1,.75,.5],Xp=160,Zp=`amane-playback-rate-menu`,Qp=200,$p=96,em=`noarrowleft noarrowright noarrowup noarrowdown`,tm=`amane-playback-volume`;function nm(){try{let e=window.localStorage.getItem(tm);if(e==null)return 1;let t=Number(e);return Number.isFinite(t)&&t>=0&&t<=1?t:1}catch{return 1}}function rm(e){try{window.localStorage.setItem(tm,String(e))}catch{}}function im(e){let t=Math.round(e.delta),n=`${t>=0?`+`:`-`}${Math.abs(t)}`,r=`${de(e.target)} (${n})`;return e.total==null?r:`${r} / ${de(e.total)}`}function am(e){let t=new URL(window.location.href);return Math.floor(e)<=0?t.searchParams.delete(`t`):t.searchParams.set(`t`,String(Math.floor(e))),t.toString()}Ve(p.resolvedLanguage??p.language);function om(e,t){return{details:e.details,status:e.response?.code??null,target:e.frag?.url??e.url??t}}function sm(){return typeof document>`u`?!1:document.createElement(`video`).canPlayType(Up)!==``}function cm({tracks:e}){return e.map((e,t)=>(0,x.jsx)(`track`,{kind:`subtitles`,src:e.href,label:e.label,srcLang:e.language??void 0,default:t===0},e.id))}function lm(e,t,n){let r=le(n);(0,b.useEffect)(()=>{let n=e.current;if(n==null)return;let i=e=>{let i=t.current,a=e.composedPath()[0];i==null||a!==i&&a!==n||(e.preventDefault(),r.current(um(n,e)))};return n.addEventListener(`contextmenu`,i),()=>n.removeEventListener(`contextmenu`,i)},[e,r,t])}function um(e,t){let n=e.getBoundingClientRect(),r=Math.min(t.clientX-n.left,Math.max(n.width-Qp,0)),i=t.clientY-n.top,a=i>n.height-$p;return{left:Math.max(r,0),top:a?i:Math.min(i,Math.max(n.height-$p,0)),upward:a}}function dm({anchor:e,seekable:t,readSeconds:n,onComment:i,longPressReleaseAt:o,onClose:s}){let{t:c}=r(`metadata`),l=(0,b.useRef)(null);(0,b.useEffect)(()=>{let e=e=>{let t=e.target;if(t instanceof Node&&l.current?.contains(t))return;let n=o.current;o.current=null,n!=null&&performance.now()-n<=bm?(e.preventDefault(),e.stopPropagation()):s(!1)},t=e=>{e.key===`Escape`&&s(!1)};return document.addEventListener(`click`,e,!0),document.addEventListener(`click`,e),document.addEventListener(`keydown`,t),()=>{document.removeEventListener(`click`,e,!0),document.removeEventListener(`click`,e),document.removeEventListener(`keydown`,t)}},[s,o]);let u=async e=>{let t=await ue(e);a.show({message:c(t?`detail.playbackCopied`:`detail.playbackCopyFailed`),color:t?`blue`:`red`}),s(!0)};return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(`div`,{className:$.contextMenuBackdrop,"aria-hidden":`true`,onClick:()=>s(!1),onContextMenu:e=>e.preventDefault()}),(0,x.jsxs)(`div`,{ref:l,className:$.contextMenu,role:`menu`,"data-upward":e.upward?`true`:void 0,style:{left:e.left,top:e.top},onContextMenu:e=>e.preventDefault(),children:[(0,x.jsxs)(`button`,{type:`button`,role:`menuitem`,className:$.contextMenuItem,disabled:!t,onClick:()=>void u(de(n())),children:[(0,x.jsx)(m,{size:16,"aria-hidden":!0}),c(`detail.playbackCopyTimestamp`)]}),(0,x.jsxs)(`button`,{type:`button`,role:`menuitem`,className:$.contextMenuItem,disabled:!t,onClick:()=>void u(am(n())),children:[(0,x.jsx)(Ne,{size:16,"aria-hidden":!0}),c(`detail.playbackCopyLink`)]}),i==null?null:(0,x.jsxs)(`button`,{type:`button`,role:`menuitem`,className:$.contextMenuItem,disabled:!t,onClick:()=>{i(n()),s(!0)},children:[(0,x.jsx)(Pe,{size:16,"aria-hidden":!0}),c(`detail.playbackCommentTimestamp`)]})]})]})}function fm(e,t,n,r,i){let a=(0,b.useRef)(null),o=(0,b.useRef)(null),s=(0,b.useRef)(null),c=(0,b.useCallback)(()=>{a.current!=null&&(window.clearTimeout(a.current),a.current=null);let e=t.current;e!=null&&o.current!=null&&(e.playbackRate=o.current,o.current=null),s.current=null,i(!1)},[i,t]);return(0,b.useEffect)(()=>{let t=e.current;if(t!=null)return window.addEventListener(`blur`,c),document.addEventListener(`visibilitychange`,c),t.addEventListener(`blur`,c),()=>{window.removeEventListener(`blur`,c),document.removeEventListener(`visibilitychange`,c),t.removeEventListener(`blur`,c),c()}},[e,c]),{onKeyDown:(0,b.useCallback)(e=>{if(e.key===`ArrowUp`||e.key===`ArrowDown`){e.preventDefault(),r(e.key===`ArrowUp`?Gp:-.05);return}if(!n||e.key!==`ArrowLeft`&&e.key!==`ArrowRight`||(e.preventDefault(),e.repeat||s.current!=null))return;let c=e.key;s.current=c,a.current=window.setTimeout(()=>{if(a.current=null,s.current!==`ArrowRight`)return;let e=t.current;e!=null&&(o.current=e.playbackRate,e.playbackRate=Math.max(e.playbackRate,Jp),i(!0))},qp)},[i,r,n,t]),onKeyUp:(0,b.useCallback)(e=>{if(e.key!==`ArrowLeft`&&e.key!==`ArrowRight`||s.current!==e.key)return;let n=t.current,r=a.current!=null;if(c(),!r||n==null)return;let i=e.key===`ArrowRight`?Wp:-5;n.currentTime=Math.max(n.currentTime+i,0)},[c,t])}}var pm=`gesturesdisabled`,mm=`userinactive`,hm=`mediapaused`,gm=`data-amane-reveal`,_m=`data-amane-pointer`,vm=`data-amane-gesture`,ym=250,bm=400,xm=300,Sm=10,Cm=120,wm=90,Tm=220,Em=.2;function Dm(e){e!=null&&(e.paused?e.play().catch(()=>void 0):e.pause())}function Om(e){(0,b.useEffect)(()=>{let t=e.current;if(t==null)return;let n=window.scrollY,r=null,i=null,a=()=>{document.fullscreenElement??(n=window.scrollY)},o=()=>{let e=document.fullscreenElement;if(e!=null){r=e===t?n:null;return}if(r==null)return;let a=r;r=null,window.scrollTo({top:a,behavior:`instant`}),i=window.requestAnimationFrame(()=>{i=null,window.scrollTo({top:a,behavior:`instant`})})};return window.addEventListener(`scroll`,a,!0),window.addEventListener(`pointerdown`,a,!0),window.addEventListener(`keydown`,a,!0),document.addEventListener(`fullscreenchange`,o),()=>{window.removeEventListener(`scroll`,a,!0),window.removeEventListener(`pointerdown`,a,!0),window.removeEventListener(`keydown`,a,!0),document.removeEventListener(`fullscreenchange`,o),i!=null&&window.cancelAnimationFrame(i)}},[e])}function km(e){(0,b.useEffect)(()=>{let t=e.current;if(t==null)return;let n=()=>{let e=screen.orientation;e!=null&&typeof e.lock==`function`&&(document.fullscreenElement===t?e.lock(`landscape`).catch(()=>void 0):typeof e.unlock==`function`&&e.unlock())};return document.addEventListener(`fullscreenchange`,n),()=>document.removeEventListener(`fullscreenchange`,n)},[e])}function Am(e,t,n){(0,b.useEffect)(()=>{let r=e.current;if(!n||r==null)return;let i=()=>{let e=t.current;e==null||e.mediaIsFullscreen||document.fullscreenElement!=null||e.handleClick(new Event(`click`))};return r.addEventListener(`play`,i),()=>r.removeEventListener(`play`,i)},[n,t,e])}function jm(e,t,n){(0,b.useEffect)(()=>{let r=e.current;if(!n||r==null)return;let i=()=>{let e=t.current;e!=null&&e.mediaIsFullscreen&&e.handleClick(new Event(`click`))};return r.addEventListener(`ended`,i),()=>r.removeEventListener(`ended`,i)},[n,t,e])}function Mm(e,t){(0,b.useEffect)(()=>{let n=e.current;t&&n!=null&&n.play().catch(()=>void 0)},[t,e])}function Nm(e){e.current?.focus({preventScroll:!0})}function Pm(e,t,n,r,i,a,o,s,c){(0,b.useEffect)(()=>{let l=e.current;if(l==null)return;let u=null,d=0,f=0,p=0,m=0,h=1,g=`idle`,_=`volume`,ee=0,v=null,te=0,y=`mouse`,ne=!1,re=()=>{v!=null&&(window.clearTimeout(v),v=null)},ie=()=>l.hasAttribute(pm),ae=e=>e.composedPath().some(e=>e instanceof Element&&e.localName===`media-time-range`),oe=e=>{if(y=e.pointerType,l.removeAttribute(vm),e.pointerType!==`touch`||l.hasAttribute(pm)||ae(e))return;let n=t.current;n!=null&&(ne=n.paused,!ne&&l.hasAttribute(mm)&&l.setAttribute(vm,``),u=e.pointerId,d=e.clientX,f=e.clientY,p=n.currentTime,m=0,g=`idle`,re(),v=window.setTimeout(()=>{if(v=null,ie())return;let e=t.current;e!=null&&(e.paused?(g=`menu`,s(d,f)):(g=`speed`,ne||l.setAttribute(vm,``),h=e.playbackRate,e.playbackRate=Jp,r(!0)))},xm))},se=e=>{if(e.pointerId!==u||g===`speed`||g===`menu`)return;if(ie()){re(),l.removeAttribute(vm),u=null,g=`idle`;return}let r=e.clientX-d,s=e.clientY-f;if(g===`idle`){if(Math.hypot(r,s)<Sm)return;if(re(),ne||l.setAttribute(vm,``),Math.abs(s)>Math.abs(r)){let t=l.getBoundingClientRect();_=e.clientX<t.left+t.width/2?`brightness`:`volume`,ee=o(_),g=`level`}else if(n)g=`seek`;else{u=null;return}}if(g===`level`){let e=-s/Tm;a(_,Math.min(Math.max(ee+e,0),1));return}let c=r/Math.max(l.clientWidth,1)*Cm;m=Math.min(Math.max(c,-90),wm);let h=t.current,v=h!=null&&Number.isFinite(h.duration)&&h.duration>0?h.duration:null,te=Math.max(p+m,0);i({target:v==null?te:Math.min(te,v),total:v,delta:m})},ce=e=>{if(e.pointerId!==u)return;re();let n=t.current,a=g;if(g=`idle`,u=null,a!==`idle`&&!ne?l.setAttribute(vm,``):l.removeAttribute(vm),e.type===`pointercancel`){a===`speed`&&n!=null&&(n.playbackRate=h),te=0,r(!1),i(null);return}if(ie()){a===`speed`&&n!=null&&(n.playbackRate=h),r(!1),i(null);return}if(a===`level`)return;if(n==null){r(!1),i(null);return}if(a===`speed`){n.playbackRate=h,r(!1);return}if(a===`seek`){let e=Number.isFinite(n.duration)?n.duration:1/0;n.currentTime=Math.min(Math.max(p+m,0),e),i(null);return}if(a===`menu`){te=0,c();return}let o=e.timeStamp;o-te<ym?(te=0,Dm(n)):te=o},le=e=>{y===`touch`&&(e.preventDefault(),e.stopPropagation())};return l.addEventListener(`pointerdown`,oe,!0),l.addEventListener(`pointermove`,se,!0),l.addEventListener(`pointerup`,ce,!0),l.addEventListener(`pointercancel`,ce,!0),l.addEventListener(`contextmenu`,le,!0),()=>{re(),l.removeAttribute(vm),l.removeEventListener(`pointerdown`,oe,!0),l.removeEventListener(`pointermove`,se,!0),l.removeEventListener(`pointerup`,ce,!0),l.removeEventListener(`pointercancel`,ce,!0),l.removeEventListener(`contextmenu`,le,!0)}},[e,a,c,s,i,r,o,n,t])}function Fm(e,t,n){let r=(0,b.useRef)(()=>void 0);return(0,b.useEffect)(()=>{let i=e.current;if(i==null)return;let a=`mouse`,o=null,s=!1,c=e=>{a=e.pointerType,s=i.hasAttribute(mm)&&!i.hasAttribute(hm),i.toggleAttribute(gm,s)},l=e=>{let r=s;if(s=!1,i.removeAttribute(gm),r){e.stopPropagation();return}let c=t.current,l=e.composedPath()[0];c==null||l!==c&&l!==i||a===`touch`||i.hasAttribute(pm)||(e.stopPropagation(),o==null?o=window.setTimeout(()=>{o=null,Dm(t.current)},ym):(window.clearTimeout(o),o=null,n.current?.handleClick(e)))};r.current=()=>{o!=null&&(window.clearTimeout(o),o=null)};let u=()=>{i.removeAttribute(gm)};return i.addEventListener(`pointerdown`,c,!0),i.addEventListener(`click`,l,!0),i.addEventListener(`pointercancel`,u,!0),()=>{r.current=()=>void 0,i.removeEventListener(`pointerdown`,c,!0),i.removeEventListener(`click`,l,!0),i.removeEventListener(`pointercancel`,u,!0),u(),o!=null&&window.clearTimeout(o)}},[e,n,t]),r}var Im=400;function Lm(e,t){let n=(0,b.useRef)(!1),r=(0,b.useRef)(null),i=(0,b.useRef)(null),a=(0,b.useCallback)(()=>{i.current!=null&&(document.removeEventListener(`click`,i.current,!0),i.current=null),r.current!=null&&(window.clearTimeout(r.current),r.current=null),e.current?.removeAttribute(pm)},[e]),o=(0,b.useCallback)(()=>{if(!n.current)return;n.current=!1,t();let e=()=>{window.setTimeout(a,0)};i.current=e,document.addEventListener(`click`,e,!0),r.current=window.setTimeout(a,Im)},[t,a]);return(0,b.useEffect)(()=>(document.addEventListener(`pointerup`,o,!0),document.addEventListener(`pointercancel`,o,!0),()=>{document.removeEventListener(`pointerup`,o,!0),document.removeEventListener(`pointercancel`,o,!0),a()}),[o,a]),{onDragStart:(0,b.useCallback)(()=>{n.current=!0,e.current?.setAttribute(pm,``)},[e])}}function Rm({href:e,kind:t,seekable:n,tracks:i=[],seek:a,autoPlay:o=!1,onComment:s,onFailed:l,parts:pSw=null}){let{t:u}=r(`metadata`),d=(0,b.useRef)(null),[_pOpen,setPOpen]=(0,b.useState)(!1),f=le(l),p=t===`video`||sm(),m=(0,b.useRef)(null),h=(0,b.useRef)(null),g=(0,b.useRef)(null),_=(0,b.useRef)(null),ee=(0,b.useRef)(null),[v,re]=(0,b.useState)(1),ie=te(`(pointer: coarse)`,void 0,{getInitialValueInEffect:!1}),[ae,oe]=(0,b.useState)(!1),se=ie&&ae;(0,b.useEffect)(()=>{let e=m.current;if(e==null)return;let t=e.querySelectorAll(`media-control-bar, media-time-range, .${$.scrim}, .${$.centerPlayLayer}`);for(let e of t)e.toggleAttribute(`noautohide`,se)},[m,se]);let[ue,de]=(0,b.useState)(null),fe=Fm(m,d,h),pe=(0,b.useRef)(null),[me,he]=(0,b.useState)(!1),[ge,_e]=(0,b.useState)(null),ve=(0,b.useCallback)(e=>{fe.current(),de(e)},[fe]);lm(m,d,ve);let ye=(0,b.useCallback)(()=>d.current?.currentTime??0,[d]),be=(0,b.useCallback)(()=>{pe.current=performance.now()},[]),xe=(0,b.useCallback)((e,t)=>{let n=m.current;n!=null&&ve(um(n,new MouseEvent(`contextmenu`,{clientX:e,clientY:t})))},[m,ve]),Se=(0,b.useCallback)(e=>{fe.current(),de(null),e&&Nm(m)},[fe,m]),Ce=(0,b.useCallback)(()=>{ee.current!=null&&(window.clearTimeout(ee.current),ee.current=null)},[]),we=(0,b.useCallback)(()=>{let e=_.current;e!=null&&!e.hidden&&(g.current?.handleClick(),Nm(m))},[]),Te=(0,b.useCallback)(e=>{if(e.pointerType!==`mouse`)return;Ce(),oe(!1);let t=d.current;t!=null&&re(t.playbackRate);let n=_.current;n!=null&&n.hidden&&g.current?.handleClick()},[Ce,d]),Ee=(0,b.useCallback)(()=>{let e=d.current;e!=null&&re(e.playbackRate),oe(!0)},[d]),De=(0,b.useCallback)(()=>oe(!1),[]),Oe=(0,b.useCallback)(e=>{ie&&(e.preventDefault(),e.stopPropagation(),Ee())},[ie,Ee]),ke=(0,b.useCallback)(()=>{Ce(),ee.current=window.setTimeout(()=>{ee.current=null,we()},Xp)},[Ce,we]);(0,b.useEffect)(()=>Ce,[Ce]);let Ae=(0,b.useRef)(0),je=(0,b.useRef)(null),Ne=(0,b.useCallback)(()=>{let e=d.current,t=je.current;e!=null&&t!=null&&e.readyState!==HTMLMediaElement.HAVE_NOTHING&&(je.current=null,e.currentTime=Math.max(t,0),e.play().catch(()=>void 0))},[d]);(0,b.useEffect)(()=>{let e=d.current;if(e!=null)return e.addEventListener(`loadedmetadata`,Ne),e.addEventListener(`canplay`,Ne),()=>{e.removeEventListener(`loadedmetadata`,Ne),e.removeEventListener(`canplay`,Ne)}},[Ne,d]);let Pe=a?.request??null,ze=a?.onHandled;(0,b.useEffect)(()=>{Pe!=null&&Pe.nonce!==Ae.current&&(Ae.current=Pe.nonce,je.current=Pe.seconds,Ne(),ze?.())},[Ne,ze,Pe]);let[Be,Ve]=(0,b.useState)(null),He=(0,b.useRef)(null),Ue=(0,b.useCallback)((e,t)=>{Ve({kind:e,level:t}),He.current!=null&&window.clearTimeout(He.current),He.current=window.setTimeout(()=>{He.current=null,Ve(null)},Kp)},[]);(0,b.useEffect)(()=>()=>{He.current!=null&&window.clearTimeout(He.current)},[]);let[S]=(0,b.useState)(ne),[C,w]=(0,b.useState)(()=>S==null?nm():S.volume()),[T,We]=(0,b.useState)(!1),[Ge,E]=(0,b.useState)(1),Ke=(0,b.useRef)(C),D=(0,b.useRef)(Ge),O=(0,b.useRef)(T);(0,b.useEffect)(()=>{Ke.current=C,D.current=Ge,O.current=T},[Ge,T,C]);let qe=(0,b.useRef)(C===0?1:C),Je=(0,b.useRef)(null),k=(0,b.useRef)(null),Ye=(0,b.useCallback)(e=>{let t=d.current;t!=null&&(t.volume=e),e>0&&(qe.current=e),w(e)},[d]),Xe=(0,b.useCallback)(e=>{if(S!=null){let t=S.volumeStep,n=t>0?Math.min(Math.round(e/t)*t,1):e,r=Je.current;if(r!=null&&Math.abs(n-r)<(t>0?t:.001)/2)return;Je.current=n,S.setVolume(n);let i=d.current;i!=null&&n>0&&i.volume===0&&(i.volume=1),We(n===0),w(n),Ue(`volume`,n)}else Ye(e),Ue(`volume`,e),rm(e)},[Ye,Ue,S,d]);(0,b.useEffect)(()=>{let e=d.current;e!=null&&(e.volume=S==null?nm():1)},[S]),(0,b.useEffect)(()=>{if(S==null)return;let e=()=>S.clearBrightness();return window.addEventListener(`pagehide`,e),()=>{window.removeEventListener(`pagehide`,e),e()}},[S]);let A=(0,b.useCallback)(e=>S==null?e===`volume`?Ke.current:D.current:e===`volume`?O.current?0:S.volume():S.brightness(),[S]),Ze=(0,b.useCallback)(e=>{let t=A(`volume`),n=Math.min(Math.max(Math.round((t+e)*100)/100,0),1);n!==t&&Xe(n)},[A,Xe]),Qe=(0,b.useCallback)(()=>{if(S!=null){let e=d.current;if(e==null)return;let t=T?S.volume():0;e.volume=+!!T,Je.current=t,We(!T),w(t),Ue(`volume`,t)}else Xe(C===0?qe.current:0)},[T,Xe,Ue,S,d,C]);(0,b.useEffect)(()=>{let e=m.current;if(e==null)return;let t=e=>{e.stopImmediatePropagation(),Qe()};return e.addEventListener(`mediamuterequest`,t,!0),e.addEventListener(`mediaunmuterequest`,t,!0),()=>{e.removeEventListener(`mediamuterequest`,t,!0),e.removeEventListener(`mediaunmuterequest`,t,!0)}},[Qe]);let{onKeyDown:$e,onKeyUp:et}=fm(m,d,n,Ze,he);Pm(m,d,n,he,_e,(0,b.useCallback)((e,t)=>{if(e===`volume`){Xe(t);return}if(S!=null){let e=k.current;if(e!=null&&Math.round(e*255)===Math.round(t*255))return;k.current=t,S.setBrightness(t),Ue(`brightness`,t);return}let n=Math.max(t,Em);E(n),Ue(`brightness`,n)},[Xe,Ue,S]),A,xe,be),(0,b.useEffect)(()=>{let e=m.current;if(e==null)return;let t=()=>e.setAttribute(_m,``),n=()=>e.removeAttribute(_m);return e.addEventListener(`pointerdown`,t,!0),e.addEventListener(`keydown`,n,!0),()=>{e.removeEventListener(`pointerdown`,t,!0),e.removeEventListener(`keydown`,n,!0)}},[m]),Om(m),km(m),Am(d,h,ie),jm(d,h,ie),Mm(d,o);let tt=(0,b.useCallback)(e=>{let t=d.current;t!=null&&(t.playbackRate=e),re(e)},[d]),[nt,rt]=(0,b.useState)(!1),[it,j]=(0,b.useState)(!1),at=Lm(m,(0,b.useCallback)(()=>j(!1),[])).onDragStart,ot=(0,b.useCallback)(()=>{j(!0),at()},[at]),st=(0,b.useCallback)(()=>rt(!0),[]),ct=(0,b.useCallback)(e=>{let t=e.target;t instanceof HTMLElement&&!t.matches(`:focus-visible`)||st()},[st]),lt=(0,b.useCallback)(e=>{let t=e.relatedTarget;t instanceof Node&&e.currentTarget.contains(t)||rt(!1)},[]);return(0,b.useEffect)(()=>{if(o&&p&&d.current){let v=d.current;v.load();v.play().catch(()=>void 0)}},[e,o,p]),(0,b.useEffect)(()=>{if(p)return;let t=d.current;if(t==null)return;let n=!1,r;return c(()=>import(`./hls-Bex0U6oX.js`).then(i=>{if(n||d.current==null)return;let a=i.default;if(!a.isSupported()){f.current(null);return}let o=new a({xhrSetup(e){e.withCredentials=!0}});n?o.destroy():(o.loadSource(e),o.attachMedia(t),o.on(a.Events.ERROR,(t,n)=>{n.fatal&&f.current(om(n,e))}),r=()=>{o.destroy()})}),[]),()=>{n=!0,r?.()}},[e,p,f]),(0,x.jsx)(x.Fragment,{children:(0,x.jsxs)(du,{ref:m,className:$.controller,hotkeys:em,noVolumePref:!0,noMutedPref:!0,onKeyDown:$e,onKeyUp:et,children:[(0,x.jsx)(`video`,{slot:`media`,ref:d,src:p?e:void 0,playsInline:!0,preload:`metadata`,onError:()=>f.current(null),children:(0,x.jsx)(cm,{tracks:i})}),(0,x.jsx)(mu,{slot:`centered-chrome`}),(0,x.jsx)(`div`,{className:$.dim,style:{opacity:1-Ge},"aria-hidden":`true`}),(0,x.jsx)(`div`,{className:$.scrim,"aria-hidden":`true`}),ie?(0,x.jsx)(`div`,{className:$.centerPlayLayer,children:(0,x.jsxs)(`button`,{type:`button`,className:$.centerPlay,tabIndex:-1,"aria-label":u(`detail.playbackToggle`),onClick:()=>Dm(d.current),children:[(0,x.jsx)(`span`,{className:$.centerPlayIcon,children:(0,x.jsx)(Re,{size:40})}),(0,x.jsx)(`span`,{className:$.centerPauseIcon,children:(0,x.jsx)(Le,{size:40})})]})}):null,(0,x.jsxs)(fu,{children:[(0,x.jsx)(gu,{}),(0,x.jsx)(_u,{showDuration:!0}),(0,x.jsx)(`div`,{className:$.barSpacer,"aria-hidden":`true`}),pSw&&pSw.items&&pSw.items.length>1?(0,x.jsxs)(`div`,{className:$.popupHost,style:{position:`relative`,display:`inline-flex`,alignItems:`center`,marginRight:8},children:[_pOpen?(0,x.jsx)(`div`,{onClick:ev=>ev.stopPropagation(),style:{position:`absolute`,bottom:`calc(100% + 12px)`,left:`50%`,transform:`translateX(-50%)`,display:`flex`,flexDirection:`column`,gap:4,padding:6,borderRadius:10,background:`rgba(18,18,20,0.94)`,border:`1px solid rgba(255,255,255,0.22)`,boxShadow:`0 8px 24px rgba(0,0,0,0.6)`,backdropFilter:`blur(6px)`,maxHeight:240,overflowY:`auto`,zIndex:20},children:pSw.items.map((it,idx)=>(0,x.jsx)(`button`,{type:`button`,onClick:ev=>{ev.stopPropagation(),setPOpen(!1),pSw.onSelect(idx)},style:{width:`100%`,minWidth:61,height:31,padding:`0 12px`,border:`none`,borderRadius:7,background:idx===pSw.index?`var(--mantine-primary-color-filled,#228be6)`:`rgba(255,255,255,0.06)`,color:`#fff`,fontSize:14,fontWeight:idx===pSw.index?700:500,cursor:`pointer`,display:`inline-flex`,alignItems:`center`,justifyContent:`center`,whiteSpace:`nowrap`},children:it.label},it.key??idx))}):null,(0,x.jsx)(`button`,{type:`button`,onClick:ev=>{ev.stopPropagation(),setPOpen(v=>!v)},style:{minWidth:61,height:31,padding:`0 12px`,borderRadius:7,border:`1px solid rgba(255,255,255,0.32)`,background:`rgba(255,255,255,0.12)`,color:`#fff`,fontSize:14,fontWeight:600,lineHeight:`29px`,cursor:`pointer`,whiteSpace:`nowrap`,display:`inline-flex`,alignItems:`center`,justifyContent:`center`},children:pSw.items[pSw.index]?.label??`P1`})]}):null,(0,x.jsxs)(`div`,{className:$.popupHost,"data-open":nt||it?`true`:void 0,onPointerEnter:st,onPointerLeave:()=>rt(!1),onFocus:ct,onBlur:lt,children:[(0,x.jsx)(hu,{}),ie?null:(0,x.jsx)(`div`,{className:$.volumePanel,onPointerDown:ot,children:(0,x.jsx)(Me,{orientation:`vertical`,size:`sm`,w:16,h:96,thumbSize:14,min:0,max:1,step:.05,value:C,onChange:Xe,label:e=>`${Math.round(e*100)}%`,"aria-label":u(`detail.playbackVolume`),color:`brand`,styles:{track:{backgroundColor:`rgb(255 255 255 / 0.32)`}}})})]}),(0,x.jsxs)(`div`,{className:$.popupHost,onClickCapture:Oe,onPointerEnter:Te,onPointerLeave:ke,children:[(0,x.jsx)(Hp,{ref:g,invokeTarget:Zp}),ie?null:(0,x.jsx)(Rp,{id:Zp,ref:_,hidden:!0,children:Yp.map(e=>(0,x.jsx)(zp,{value:String(e),type:`radio`,checked:e===v,onClick:()=>tt(e),children:`${e}x`},e))})]}),i.length>0?(0,x.jsx)(Vp,{}):null,(0,x.jsx)(pu,{ref:h}),i.length>0?(0,x.jsx)(Bp,{hidden:!0}):null]}),n?(0,x.jsx)(vu,{onPointerDown:at}):null,se?(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(`button`,{type:`button`,className:$.sheetBackdrop,onClick:De,"aria-label":u(`detail.playbackClose`)}),(0,x.jsxs)(`div`,{className:$.rateSheet,role:`menu`,"aria-label":u(`detail.playbackRate`),children:[(0,x.jsx)(`div`,{className:$.rateSheetTitle,children:u(`detail.playbackRate`)}),Yp.map(e=>(0,x.jsx)(`button`,{type:`button`,role:`menuitemradio`,"aria-checked":e===v,className:$.rateSheetItem,"data-active":e===v?`true`:void 0,onClick:()=>{tt(e),De()},children:`${e}x`},e))]})]}):null,ue==null?null:(0,x.jsx)(dm,{anchor:ue,seekable:n,readSeconds:ye,onComment:s??null,longPressReleaseAt:pe,onClose:Se}),Be==null?null:(0,x.jsx)(`div`,{className:$.volumeIndicatorLayer,children:(0,x.jsxs)(`div`,{className:$.volumeIndicator,role:`status`,"aria-live":`polite`,children:[Be.kind===`volume`?Be.level===0?(0,x.jsx)(Fe,{size:16}):(0,x.jsx)(Ie,{size:16}):(0,x.jsx)(y,{size:16}),(0,x.jsx)(`div`,{className:$.volumeIndicatorBar,children:(0,x.jsx)(`div`,{className:$.volumeIndicatorFill,style:{width:`${Math.round(Be.level*100)}%`}})}),(0,x.jsx)(`span`,{children:Be.kind===`volume`&&Be.level===0?u(`detail.playbackMuted`):`${Math.round(Be.level*100)}%`})]})}),me?(0,x.jsx)(`div`,{className:$.speedBadgeLayer,children:(0,x.jsxs)(`div`,{className:$.speedBadge,role:`status`,"aria-live":`polite`,children:[`${Jp}×`,(0,x.jsxs)(`span`,{className:$.speedBadgeArrows,"aria-hidden":`true`,children:[(0,x.jsx)(ce,{className:$.speedBadgeArrow,size:16,stroke:2.5}),(0,x.jsx)(ce,{className:$.speedBadgeArrow,size:16,stroke:2.5})]})]})}):null,ge==null?null:(0,x.jsx)(`div`,{className:$.volumeIndicatorLayer,children:(0,x.jsx)(`div`,{className:`${$.volumeIndicator} ${$.gestureIndicator}`,role:`status`,"aria-live":`polite`,children:im(ge)})})]})})}export{Rm as PlaybackPlayer};