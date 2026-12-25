const edition={"offline":false,"quotes":"assets/passages.json","graph":"assets/book-graph.js","terrain":"assets/terrain.webp","detail":"assets/sinai-israel.webp"}
const groups=['第一阶梯 · 旧人倒下','第二阶梯 · 新旧交替','第三阶梯 · 新人起来'],stages=['#af6239','#407973','#744351'],group=n=>Math.floor((n-1)/14)

const stops=[[370,281],[415,330],[457,327],[484,383],[509,452],[534,535],[551,563],[587,584],[622,581],[636,613],[663,656],[715,701],[823,601],[806,620],[779,306],...Array(16).fill(null),[882,510],[790,315],[945,371],[930,337],[960,313],[1010,277],[1005,252],[1003,154],[1011,130],[992,109],[988,92],[943,91]]
const legs=[
[1,[[370,281],[375,307],[415,330]]],[2,[[415,330],[457,327]]],[3,[[457,327],[460,356],[484,383]]],[4,[[484,383],[501,404],[509,452]]],
[5,[[509,452],[519,490],[534,535]]],[6,[[534,535],[551,563]]],[7,[[551,563],[587,584]]],[8,[[587,584],[622,581]]],[9,[[622,581],[636,613]]],[10,[[636,613],[663,656]]],[11,[[663,656],[687,675],[715,701]]],
[12,[[715,701],[761,662],[794,686],[808,657],[823,601]]],[13,[[823,601],[806,620]]],[14,[[806,620],[830,554],[851,514],[821,467],[824,402],[785,357],[779,306]]],
[15,[[779,306],[822,274],[901,258],[937,282],[909,331],[868,381],[854,440],[829,386],[802,372],[779,306]]],
[31,[[779,306],[807,347],[848,403],[860,472],[882,510]]],
[32,[[882,510],[841,476],[804,435],[798,374],[764,339],[790,315]]],
[33,[[790,315],[851,254],[923,263],[945,371]]],
[34,[[945,371],[930,337]]],[35,[[930,337],[960,313]]],[36,[[960,313],[983,304],[1010,277]]],[37,[[1010,277],[1005,252]]],[38,[[1005,252],[1038,213],[1037,177],[1003,154]]],[39,[[1003,154],[1011,130]]],[40,[[1011,130],[992,109]]],[41,[[992,109],[988,92]]],[42,[[988,92],[943,91]]]]
const roads=[[[250,386],[400,324],[450,240],[531,255],[654,244],[736,216],[800,155],[837,80],[863,0]],[[290,399],[415,330],[510,327],[610,342],[695,324],[790,315],[847,223]],[[882,510],[921,444],[967,381],[991,326],[1000,267],[1003,154],[1015,88],[1024,0]]]
const offsets={0:[-13,-16],1:[-17,22],2:[15,-14],3:[-18,15],4:[20,0],5:[-22,2],6:[-18,18],7:[-20,30],8:[10,-21],9:[16,-5],10:[-16,20],11:[-20,23],12:[28,-8],13:[-16,-11],14:[-21,-20],31:[27,9],32:[-24,18],33:[20,7],34:[-16,7],35:[24,17],36:[24,9],37:[22,-12],38:[43,14],39:[23,0],40:[-20,32],41:[34,-15],42:[-22,-19]}
const principal=[0,1,2,3,4,5,8,10,11,12,13,14,31,32,33,35,37,38,41,42]
const ink='#193b38',rust='#a73619',teal='#00635d',violet='#6d416b'
function dot(x,y,r,c,b,w=1){ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=c;ctx.fill();ctx.lineWidth=w;ctx.strokeStyle=b;ctx.stroke()}
function textAt(x,y,t,size,color,halo,rot=0,font='bold '){
ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.font=font+size+'px Georgia,SimSun,serif';ctx.lineWidth=3;ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round'
if(halo){ctx.strokeStyle=halo;ctx.strokeText(t,0,0)}ctx.fillStyle=color;ctx.fillText(t,0,0);ctx.restore()}
function stroke(a,c,w,dash=[],f=1){
ctx.beginPath();ctx.lineWidth=w;ctx.strokeStyle=c;ctx.setLineDash(dash);ctx.lineCap='round';ctx.lineJoin='round'
let m=(a.length-1)*f
for(let j=0;j<=m;j++)ctx.lineTo(...project(a[j]))
if(m%1){let [x,y]=a[Math.floor(m)],[u,v]=a[Math.ceil(m)];ctx.lineTo(...project([x+(u-x)*(m%1),y+(v-y)*(m%1)]))}
ctx.stroke();ctx.setLineDash([])}
function curve(a){let p=a
for(let l=0;l<3;l++){let b=[p[0]];for(let j=1;j<p.length;j++){let [x,y]=p[j-1],[u,v]=p[j];b.push([x*.75+u*.25,y*.75+v*.25],[x*.25+u*.75,y*.25+v*.75])}b.push(p.at(-1));p=b}return p}
function compass(x,y,r){
ctx.save();ctx.translate(x,y);ctx.strokeStyle='#66431f';ctx.lineWidth=1
for(let a of [r,r*.82])dot(0,0,a,'#f6ebc934','#76502e')
for(let j=0;j<32;j++){ctx.rotate(Math.PI/16);ctx.beginPath();ctx.moveTo(r*.83,0);ctx.lineTo(r,0);ctx.stroke()}
for(let j=0;j<8;j++){for(let s of [-1,1]){ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(j%2?r*.72:r*1.18,0);ctx.lineTo(r*.22,s*r*.16);ctx.closePath();ctx.fillStyle=s===1?'#30463e':'#fff1c7';ctx.fill();ctx.stroke()}ctx.rotate(Math.PI/4)}
dot(0,0,3,rust,'#643212');textAt(0,-r-15,'N',13,ink,'#ffebc7');ctx.restore()}
const geo=[
[501,100,'地　中　海','MEDITERRANEAN SEA',24,0,1],[566,660,'苏 伊 士 湾','GULF OF SUEZ',17,1.03,1],[841,665,'亚喀巴湾','',13,-1.36,1],[805,854,'红　海','',20,0,1],
[960,183,'死  海','',12,1.55,1],[258,227,'下 埃 及','LOWER EGYPT',20],[310,368,'歌　珊','GOSHEN',16],[616,439,'西 乃 半 岛','SINAI PENINSULA',24],[755,492,'巴兰旷野','PARAN',16],[805,184,'南　地','NEGEV',17],[1077,363,'以　东','EDOM',20],[1118,196,'摩 押','MOAB',18],[1007,676,'米　甸','MIDIAN',19],[908,30,'迦 南','CANAAN',18],[618,291,'书珥旷野','SHUR',17],[545,386,'伊坦旷野','ETHAM',15],[698,261,'寻的旷野','ZIN',15],[275,607,'尼 罗 河','NILE',15,-1.34],[967,464,'西 珥 山','SEIR',16,-1.14],[127,530,'埃　及','EGYPT',25],[710,777,'西乃山地','',15],[613,544,'汛的旷野','',15],[883,145,'犹 大 山 地','',12,-1.12]]
const cities=[[269,417,'安城'],[241,449,'挪弗'],[855,103,'耶路撒冷'],[851,221,'别是巴'],[911,407,'佩特拉'],[932,93,'耶利哥'],[806,681,'底撒哈'],[1015,80,'希实本'],[463,314,'亭撒湖'],[484,361,'苦湖'],[921,218,'亚拉得'],[801,162,'迦萨']]

function passage([ref,verse]){return '<div class="brass">'+ref+'　<small>和合本</small></div>'+verse.map(([n,t])=>'<p class="verse"><sup>'+n+'</sup>'+t+'</p>').join('')}

function wilderness(){let n=i+1,t=data[i],g=group(n)
let place={1:'Tell el-Maskhuta',3:'Abu Hasan 或 Gineifa',4:'Ayun Musa',5:'Wadi Gharandal',6:'Wadi Taiyibeh 河口或 El Murkheiyeh 平原',7:'El Markha 平原',8:'Serabit el-Khadim',9:'Wadi Mukkatab（存疑）',10:'Feiran 绿洲',11:'Jebel Musa（山址）',12:'Dahab 与 Nuweiba 之间的沿海平原',13:'Ein Khudra',32:'Ein el-Qudeirat',34:'Bir Mathkur',35:'Feinan 古铜矿区',36:'Ain Ubur',38:'Dhiban',40:'尼波山一带',41:'伯耶施末至亚伯什亭',42:'耶利哥东边的吉甲（书4:19）'}[n]
by('card').innerHTML='<div class="brass">'+pad(n)+' / 42　 ·　'+groups[g]+'</div><h1>'+t.n+'</h1><small>'+t.en+(t.meaning?'　·　附录释义「'+t.meaning+'」':'')+'</small>'+(place?'<div class="muted">附录地理线索　'+place+'</div>':'')+'<div class="lecture">'+t.msg+'</div><h2>'+t.title+'</h2>'+t.note+'<section>'+passage(t.r)+'</section>'+(t.more.length?'<details open><summary>经文对读</summary>'+t.more.map(passage).join('')+'</details>':'')+'<section><b>行程对照</b><p class="muted">'+(stops[n]?'站点与方向按讲稿附录示意，圆点不代表确切遗址。':'附图没有逐站标明这一带的营地，地图显示区域，站次依附录。')+'</p></section>'
}
const tribes=[{"n": "流便", "en": "Reuben", "hue": "#b96b44", "phase": 0, "title": "盐海东岸的平原", "where": "亚罗珥 · 米底巴 · 希实本", "note": "从亚嫩谷沿盐海向北看，流便所得包括米底巴的平原。约但河是这段记述所提的界线之一。", "r": ["书13:15-17", [[15, "摩西按着流便支派的宗族、分给他们产业．"], [16, "他们的境界、是亚嫩谷边的亚罗珥、和谷中的城、靠近米底巴的全平原．"], [17, "希实本并属希实本平原的各城、底本、巴末巴力、伯巴力勉、"]]], "more": [["书13:23", [[23, "流便人的境界、就是约但河、与靠近约但河的地．以上是流便人按着宗族所得为业的诸城、并属城的村庄。"]]]]}, {"n": "迦得", "en": "Gad", "hue": "#529881", "phase": 0, "title": "从河谷到基列", "where": "雅谢 · 玛哈念 · 疏割", "note": "河东的迦得夹在流便与玛拿西之间，地业包括基列的城和谷中的城。这里的疏割与出埃及后安营的疏割同名异地。", "r": ["书13:24-28", [[24, "摩西按着迦得支派的宗族、分给他们产业．"], [25, "他们的境界、是雅谢和基列的各城、并亚扪人的一半地、直到拉巴前的亚罗珥。"], [26, "从希实本、到拉抹米斯巴、和比多宁、又从玛哈念、到底璧的境界．"], [27, "并谷中的伯亚兰、伯宁拉、疏割、撒分、就是希实本王西宏国中的余地．以及约但河与靠近约但河的地、直到基尼烈海的极边、都在约但河东．"], [28, "以上是迦得人按着宗族所得为业的诸城．并属城的村庄。"]]], "more": []}, {"n": "玛拿西", "en": "Manasseh", "hue": "#ca9141", "phase": 0, "title": "一支派，两岸地业", "where": "河东的巴珊 · 河西的示剑一带", "note": "摩西先把基列和巴珊的地分给玛拿西半支派。约但河西的另一半在以法莲以北。图上两岸共用一种颜色，合计一个支派。", "r": ["书13:29-31", [[29, "摩西把产业分给玛拿西半支派、是按着玛拿西半支派的宗族所分的．"], [30, "他们的境界、是从玛哈念起、包括巴珊全地、就是巴珊王噩的全国、并在巴珊、睚珥的一切城邑、共六十个。"], [31, "基列的一半、并亚斯他录、以得来、就是属巴珊王噩国的二城、是按着宗族给玛拿西的儿子玛吉的一半子孙。"]]], "more": [["书17:1-2", [[1, "玛拿西是约瑟的长子．他的支派拈阄所得之地、记在下面、至于玛拿西的长子基列之父〔父或作主〕玛吉、因为是勇士、就得了基列和巴珊．"], [2, "玛拿西其余的子孙、按着宗族拈阄分地、就是亚比以谢子孙、希勒子孙、亚斯列子孙、示剑子孙、希弗子孙、示米大子孙．这些按着宗族、都是约瑟儿子玛拿西子孙的男丁。"]]], ["书17:7-10", [[7, "玛拿西的境界、从亚设起、到示剑前的密米他、往北到隐他普亚居民之地、"], [8, "他普亚地归玛拿西．只是玛拿西境界上的他普亚城、归以法莲子孙。"], [9, "其界下到加拿河的南边、在玛拿西城邑中的这些城邑、都归以法莲．玛拿西的地界、是在河北直通到海为止。"], [10, "南归以法莲、北归玛拿西、以海为界．北边到亚设、东边到以萨迦．"]]], ["书17:12", [[12, "只是玛拿西子孙、不能赶出这些城的居民、迦南人偏要住在那地．"]]]]}, {"n": "犹大", "en": "Judah", "hue": "#b95440", "phase": 1, "title": "从山地到南地", "where": "希伯仑 · 别是巴 · 拉吉", "note": "犹大的南界从盐海南端延向寻的旷野。迦勒在其中得希伯仑，后来西缅也在犹大的地业中分到城邑。", "r": ["书15:1-4", [[1, "犹大支派按着宗族拈阄所得之地、是在尽南边、到以东的交界、向南直到寻的旷野．"], [2, "他们的南界、是从盐海的尽边、就是从朝南的海汊起、"], [3, "通到亚克拉滨坡的南边、接连到寻、上到加低斯巴尼亚的南边、又过希斯仑、上到亚达珥、绕到甲加、"], [4, "接连到押们、通到埃及小河、直通到海为止．这就是他们的南界。"]]], "more": [["书15:12-13", [[12, "西界就是大海、和靠近大海之地、这是犹大人按着宗族所得之地四围的交界。"], [13, "约书亚照耶和华所吩咐的、将犹大人中的一段地、就是基列亚巴、分给耶孚尼的儿子迦勒．亚巴是亚衲族的始祖．（基列亚巴就是希伯仑)"]]], ["书15:63", [[63, "至于住耶路撒冷的耶布斯人、犹大人不能把他们赶出去、耶布斯人却在耶路撒冷与犹大人同住、直到今日。"]]], ["书19:9", [[9, "西缅人的地业、是从犹大人地业中得来的、因为犹大人的分过多、所以西缅人在他们的地业中、得了地业。"]]]]}, {"n": "以法莲", "en": "Ephraim", "hue": "#468f9c", "phase": 1, "title": "约瑟子孙的山地", "where": "伯特利一带 · 示罗 · 基色", "note": "从耶利哥旁的河谷往山地上去，北面与玛拿西相接。经文还记以法莲人在玛拿西境内另得一些城邑。", "r": ["书16:5-6", [[5, "以法莲子孙的境界、按着宗族所得的、记在下面．他们地业的东界、是亚他绿亚达、到上伯和仑．"], [6, "往西通到北边的密米他、又向东绕到他纳示罗、又接连到雅挪哈的东边、"]]], "more": [["书16:1-4", [[1, "约瑟的子孙拈阄所得之地、是从靠近耶利哥的约但河起、以耶利哥东边的水为界．从耶利哥上去、通过山地的旷野、到伯特利．"], [2, "又从伯特利到路斯、接连到亚基人的境界、至亚他绿、"], [3, "又往西下到押利提人的境界、到下伯和仑的境界、直到基色、通到海为止．"], [4, "约瑟的儿子玛拿西、以法莲、就得了他们的地业。"]]], ["书16:9-10", [[9, "另外在玛拿西人地业中、得了些城邑、和属城的村庄．这都是分给以法莲子孙的．"], [10, "他们没有赶出住基色的迦南人、迦南人、却住在以法莲人中间、成为作苦工的仆人、直到今日。"]]]]}, {"n": "便雅悯", "en": "Benjamin", "hue": "#9471a2", "phase": 2, "title": "第一阄 · 在犹大与约瑟之间", "where": "耶利哥 · 基遍 · 耶路撒冷", "note": "便雅悯的北界贴近耶利哥北边，南界通到盐海北端。经文把耶布斯，也就是耶路撒冷，列在便雅悯的城中。", "r": ["书18:11-13", [[11, "便雅悯支派、按着宗族拈阄所得之地、是在犹大、约瑟子孙中间．"], [12, "他们的北界、是从约但河起、往上贴近耶利哥的北边、又往西通过山地、直到伯亚文的旷野。"], [13, "从那里往南接连到路斯、贴近路斯、（路斯就是伯特利)又下到亚他绿亚达、靠近下伯和仑南边的山．"]]], "more": [["书18:19-21", [[19, "又接连到伯曷拉的北边、直通到盐海的北汊、就是约但河的南头、这是南界。"], [20, "东界是约但河．这是便雅悯人按着宗族照他们四围的交界、所得的地业。"], [21, "便雅悯支派按着宗族所得的城邑、就是耶利哥、伯曷拉、伊麦基悉、"]]], ["书18:28", [[28, "洗拉、以利弗、耶布斯、（耶布斯就是耶路撒冷)基比亚、基列、共十四座城、还有属城的村庄．这是便雅悯人按着宗族所得的地业。"]]]]}, {"n": "西缅", "en": "Simeon", "hue": "#dfaf4b", "phase": 2, "title": "第二阄 · 犹大境内的城邑", "where": "别是巴 · 洗革拉 · 何珥玛", "note": "犹大所得有余，西缅在其中得业。斜线圈出南地一带城邑的大致分布，圈内仍可见犹大的底色。", "r": ["书19:1-3", [[1, "为西缅支派的人、按着宗族、拈出第二阄．他们所得的地业、是在犹大人地业中间．"], [2, "他们所得为业之地、就是别是巴、（或名示巴)摩拉大、"], [3, "哈萨书亚、巴拉、以森、"]]], "more": [["书19:5-9", [[5, "洗革拉、伯玛加博、哈萨苏撒、"], [6, "伯利巴勿、沙鲁险、共十三座城、还有属城的村庄．"], [7, "又有亚因、利门、以帖、亚珊、共四座城、还有属城的村庄．"], [8, "并有这些城邑四围一切的村庄、直到巴拉比珥就是南地的拉玛、这是西缅支派按着宗族所得的地业。"], [9, "西缅人的地业、是从犹大人地业中得来的、因为犹大人的分过多、所以西缅人在他们的地业中、得了地业。"]]]]}, {"n": "西布伦", "en": "Zebulun", "hue": "#bf7489", "phase": 2, "title": "第三阄 · 加利利南部山地", "where": "撒立 · 大比拉一带 · 拿哈拉", "note": "这一阄以撒立为线索，往西、往东分别记述边界。地业在亚设之东、以萨迦之北。", "r": ["书19:10-13", [[10, "为西布伦人、按着宗族、拈出第三阄．他们地业的境界、是到撒立．"], [11, "往西上到玛拉拉、达到大巴设、又达到约念前的河．"], [12, "又从撒立往东转向日出之地、到吉斯绿他泊的境界、又通到大比拉、上到雅非亚。"], [13, "从那里往东、接连到迦特希弗、至以特加汛、通到临门、临门延到尼亚、"]]], "more": [["书19:15-16", [[15, "还有加他、拿哈拉、伸仑、以大拉、伯利恒、共十二座城、还有属城的村庄．"], [16, "这些城、并属城的村庄、就是西布伦人按着宗族所得的地业。"]]]]}, {"n": "以萨迦", "en": "Issachar", "hue": "#8caa51", "phase": 2, "title": "第四阄 · 耶斯列谷地", "where": "耶斯列 · 书念 · 他泊一带", "note": "从耶斯列和书念循谷地向东，地界一直通到约但河。玛拿西在这一带也有城邑。", "r": ["书19:17-18", [[17, "为以萨迦人、按着宗族、拈出第四阄．"], [18, "他们的境界、是到耶斯列、基苏律、书念、"]]], "more": [["书19:22-23", [[22, "又达到他泊、沙哈洗玛、伯示麦、直通到约但河为止、共十六座城、还有属城的村庄．"], [23, "这些城并属城的村庄、就是以萨迦支派按着宗族所得的地业。"]]], ["书17:11", [[11, "玛拿西在以萨迦、和亚设境内、有伯善和属伯善的镇市、以伯莲和属以伯莲的镇市．多珥的居民和属多珥的镇市．又有三处山冈、就是隐多珥和属隐多珥的镇市．他纳的居民、和属他纳的镇市．米吉多的居民和属米吉多的镇市．"]]]]}, {"n": "亚设", "en": "Asher", "hue": "#398e84", "phase": 2, "title": "第五阄 · 大海沿岸", "where": "迦密 · 亚革悉 · 推罗一带", "note": "沿海向北读，地界记述提到迦密、大西顿和推罗。这些地标帮助定位，并不表示支派已经占有每座城。", "r": ["书19:24-26", [[24, "为亚设支派、按着宗族、拈出第五阄．"], [25, "他们的境界、是黑甲、哈利、比田、押煞、"], [26, "亚拉米勒、亚末、米沙勒．往西达到迦密、又到希曷立纳、"]]], "more": [["书19:28-31", [[28, "又到义伯仑、利合、哈们、加拿、直到西顿大城．"], [29, "转到拉玛、和坚固城推罗．又转到何萨、靠近亚革悉一带地方、直通到海．"], [30, "又有乌玛、亚弗、利合、共二十二座城、还有属城的村庄．"], [31, "这些城、并属城的村庄、就是亚设支派按着宗族所得的地业。"]]]]}, {"n": "拿弗他利", "en": "Naphtali", "hue": "#8272af", "phase": 2, "title": "第六阄 · 基尼烈海西北", "where": "基低斯 · 夏琐 · 基尼烈", "note": "西接亚设，南接西布伦，东边靠近约但河。夏琐也列在这支派的坚固城中。", "r": ["书19:32-35", [[32, "为拿弗他利人、按着宗族、拈出第六阄．"], [33, "他们的境界、是从希利弗、从撒拿音的橡树、从亚大米尼吉和雅比聂、直到拉共、通到约但河．"], [34, "又转向西到亚斯纳他泊、从那里通到户割、南边到西布伦、西边到亚设、又向日出之地、达到约但河那里的犹大．"], [35, "坚固的城、就是西丁、侧耳、哈末、拉甲、基尼烈、"]]], "more": [["书19:36-39", [[36, "亚大玛、拉玛、夏琐、"], [37, "基低斯、以得来、隐夏琐、"], [38, "以利稳、密大伊勒、和琏、伯亚纳、伯示麦、共十九座城、还有属城的村庄．"], [39, "这些城、并属城的村庄、就是拿弗他利支派按着宗族所得的地业。"]]]]}, {"n": "但", "en": "Dan", "hue": "#cd7d3f", "phase": 2, "title": "第七阄 · 约帕对面的地", "where": "琐拉 · 以实陶 · 亚雅仑", "note": "原分的地从山麓伸向约帕一带。后文另记但人取得北方的利善，改名为但。图中只为原分地着色。", "r": ["书19:40-43", [[40, "为但支派、按着宗族、拈出第七阄．"], [41, "他们地业的境界、是琐拉、以实陶、伊珥示麦、"], [42, "沙拉宾、亚雅仑、伊提拉、"], [43, "以伦亭拿他、以革伦、"]]], "more": [["书19:46-48", [[46, "美耶昆、拉昆、并约帕对面的地界。"], [47, "但人的地界、越过原得的地界．因为但人上去攻取利善、用刀击杀城中的人、得了那城、住在其中、以他们先祖但的名、将利善改名为但．"], [48, "这些城、并属城的村庄、就是但支派按着宗族所得的地业。"]]]]}, {"n": "利未", "en": "Levi", "hue": "#385972", "phase": 3, "title": "分散在各支派的城邑", "where": "四十八座城 · 其中六座逃城", "note": "利未人所得的是城邑和郊野。地图只标出其中六座逃城，河西、河东各三座。点击城名可读各城分给利未人的记载。", "r": ["书21:41-42", [[41, "利未人在以色列人的地业中所得的城、共四十八座、并有属城的郊野．"], [42, "这些城四围都有属城的郊野．城城都是如此。"]]], "more": [["书14:4", [[4, "因为约瑟的子孙、是两个支派、就是玛拿西、和以法莲、所以没有把地分给利未人、但给他们城邑居住、并城邑的郊野、可以牧养他们的牲畜、安置他们的财物。"]]], ["书20:7-8", [[7, "于是以色列人在拿弗他利山地、分定加利利的基低斯、在以法莲山地、分定示剑、在犹大山地、分定基列亚巴（基列亚巴就是希伯仑)"], [8, "又在约但河外耶利哥东、从流便支派中、在旷野的平原、设立比悉．从迦得支派中、设立基列的拉末．从玛拿西支派中、设立巴珊的哥兰．"]]], ["书21:1-3", [[1, "那时利未人的众族长、来到祭司以利亚撒、和嫩的儿子约书亚、并以色列各支派的族长面前．"], [2, "在迦南地的示罗对他们说、从前耶和华借着摩西吩咐给我们城邑居住、并城邑的郊野、可以牧养我们的牲畜。"], [3, "于是以色列人照耶和华所吩咐的、从自己的地业中、将以下所记的城邑、和城邑的郊野、给了利未人。"]]]]}],refuges=[{"n": "基低斯", "en": "Kedesh", "loc": [35.53, 33.11], "area": "河西 · 拿弗他利山地", "r": ["书21:32", [[32, "又从拿弗他利支派的地业中、将加利利的基低斯、就是误杀人的逃城、和属城的郊野、给了他们．又给他们哈末多珥和属城的郊野．加珥坦和属城的郊野．共三座城。"]]], "more": [["书20:7", [[7, "于是以色列人在拿弗他利山地、分定加利利的基低斯、在以法莲山地、分定示剑、在犹大山地、分定基列亚巴（基列亚巴就是希伯仑)"]]]]}, {"n": "示剑", "en": "Shechem", "loc": [35.28, 32.213], "area": "河西 · 以法莲山地", "r": ["书21:21", [[21, "以色列人将以法莲山地的示剑、就是误杀人的逃城、和属城的郊野、给了他们．又给他们基色和属城的郊野．"]]], "more": [["书20:7", [[7, "于是以色列人在拿弗他利山地、分定加利利的基低斯、在以法莲山地、分定示剑、在犹大山地、分定基列亚巴（基列亚巴就是希伯仑)"]]]]}, {"n": "希伯仑", "en": "Hebron", "loc": [35.105, 31.53], "area": "河西 · 犹大山地", "r": ["书21:13", [[13, "以色列人将希伯仑、就是误杀人的逃城、和属城的郊野、给了祭司亚伦的子孙．又给他们立拿和属城的郊野．"]]], "more": [["书20:7", [[7, "于是以色列人在拿弗他利山地、分定加利利的基低斯、在以法莲山地、分定示剑、在犹大山地、分定基列亚巴（基列亚巴就是希伯仑)"]]]]}, {"n": "比悉", "en": "Bezer", "loc": [35.88, 31.72], "area": "河东 · 流便的平原", "r": ["书21:36", [[36, "又从流便支派的地业中、给了他们比悉和属城的郊野．雅杂和属城的郊野．"]]], "more": [["书20:8", [[8, "又在约但河外耶利哥东、从流便支派中、在旷野的平原、设立比悉．从迦得支派中、设立基列的拉末．从玛拿西支派中、设立巴珊的哥兰．"]]]]}, {"n": "拉末", "en": "Ramoth-gilead", "loc": [36.01, 32.55], "area": "河东 · 基列", "r": ["书21:38", [[38, "又从迦得支派的地业中、将基列的拉末、就是误杀人的逃城、和属城的郊野、给了他们．又给他们玛哈念和属城的郊野．"]]], "more": [["书20:8", [[8, "又在约但河外耶利哥东、从流便支派中、在旷野的平原、设立比悉．从迦得支派中、设立基列的拉末．从玛拿西支派中、设立巴珊的哥兰．"]]]]}, {"n": "哥兰", "en": "Golan", "loc": [35.93, 32.92], "area": "河东 · 巴珊", "r": ["书21:27", [[27, "以色列人又从玛拿西半支派的地业中、将巴珊的哥兰、就是误杀人的逃城、和属城的郊野、给了利未支派革顺的子孙．又给他们比施提拉和属城的郊野．共两座城。"]]], "more": [["书20:8", [[8, "又在约但河外耶利哥东、从流便支派中、在旷野的平原、设立比悉．从迦得支派中、设立基列的拉末．从玛拿西支派中、设立巴珊的哥兰．"]]]]}]
// 两国、近东共用原底图。朱、青色为两国腹地，帝国图层只绘中心及与经文相关的扩张方向。
let splitYear=0,nearEast=false,royalsSide=-1,kingId=-1,divHits=[]
const divColors=['#266b78','#ac4e29','#67487a','#914c26']
const divPlaces={
 '示剑':[35.28,32.213,'Shechem'],'得撒':[35.339,32.286,'Tirzah'],'撒玛利亚':[35.19,32.276,'Samaria'],'耶路撒冷':[35.23,31.778,'Jerusalem'],'伯特利':[35.237,31.927,'Bethel'],'拉玛':[35.232,31.852,'Ramah'],'伯示麦':[34.975,31.75,'Beth-shemesh'],'但':[35.652,33.249,'Dan'],'基比顿':[34.85,31.93,'Gibbethon'],'耶斯列':[35.327,32.558,'Jezreel'],'米吉多':[35.185,32.585,'Megiddo'],'拉吉':[34.85,31.565,'Lachish'],'夏琐':[35.568,33.017,'Hazor'],'基列的拉末':[36.01,32.55,'Ramoth-gilead'],'别是巴':[34.795,31.245,'Beersheba'],'希伯仑':[35.105,31.53,'Hebron'],'迦密山':[35.05,32.67,'Mt Carmel'],'利比拉':[36.55,34.46,'Riblah'],'推罗':[35.198,33.27,'Tyre'],'大马色':[36.31,33.51,'Damascus'],'迦基米施':[38.015,36.83,'Carchemish'],'尼尼微':[43.15,36.36,'Nineveh'],'巴比伦':[44.42,32.54,'Babylon'],'哈博河上游':[40.08,36.83,'Upper Habor'],'迦萨':[34.46,31.50,'Gaza'],'挪弗':[31.25,29.85,'Memphis'],'基列':[35.75,32.32,'Gilead'],'迦勒底的吾珥':[46.10,30.96,'Ur']}
const lineBorder=[[35.506,31.94],[35.39,31.927],[35.266,31.905],[35.192,31.917],[35.118,31.88],[35.025,31.888],[34.957,31.858]]
const tinyIsrael=[...lineBorder,[34.968,32.02],[35.038,32.157],[35.104,32.317],[35.229,32.411],[35.382,32.394],[35.509,32.316],[35.533,32.163]]
const northArc=[[34.883,32.01],[34.878,32.24],[34.92,32.45],[34.987,32.553],[35.085,32.726],[35.173,32.823],[35.26,32.873],[35.389,32.972],[35.462,33.117],[35.548,33.243],[35.68,33.296],[35.783,33.16],[35.81,32.973],[35.831,32.721]]
const eastBank=[[35.896,32.628],[36.051,32.544],[35.974,32.421],[35.892,32.289],[35.854,32.158],[35.77,32.054],[35.708,31.942],[35.603,31.914]]
const northShape=[...lineBorder,...northArc,...eastBank]
const judeaShape=[...lineBorder,[34.856,31.758],[34.813,31.653],[34.75,31.552],[34.721,31.446],[34.607,31.356],[34.706,31.175],[34.861,31.09],[35.136,31.139],[35.303,31.25],[35.356,31.44],[35.436,31.55],[35.422,31.698],[35.5,31.78]]
const aCore=[[41.33,36.67],[42.1,37.27],[43.25,37.46],[44.52,36.93],[44.968,35.949],[44.58,35.197],[43.424,34.838],[42.596,35.45],[41.48,35.512]]
const bCore=[[43.498,33.584],[44.41,33.784],[45.502,33.5],[46.252,32.745],[47.182,31.687],[46.957,30.736],[45.571,30.607],[44.759,31.624],[43.865,32.421]]
const divSite=()=>royalsSide<0?chronicleAt(splitYear).n:thrones[royalsSide][kingId].site
function divFit(animate=true){
 let compact=W<570||H<410
 let h=H-(compact?80:106)
 let z=nearEast?Math.min((W-(compact?36:68))/2635,h/1585):Math.min((W-35)/475,h/535)
 camera(...geoXY(nearEast?[39.24,33.65]:[35.435,32.19]),Math.max(.125,z),animate)
}
function hitDiv(x,y){return divHits.find(a=>x>=a.x&&x<=a.x+a.w&&y>=a.y&&y<=a.y+a.h)}
function divArrow(points,tone,passing=false){
 let line=curve(points.map(geoXY))
 stroke(line,'#fff2d4d9',4.5)
 stroke(line,tone,2.25,passing?[5,5]:[])
 for(let f of [.38,.73]){
 let j=Math.floor(f*(line.length-1)),[x,y]=project(line[j]),[a,b]=project(line[j-1])
 ctx.save();ctx.translate(x,y);ctx.rotate(Math.atan2(y-b,x-a));ctx.fillStyle=tone
 ctx.beginPath();ctx.moveTo(6,0);ctx.lineTo(-5,-4.5);ctx.lineTo(-3.5,0);ctx.lineTo(-5,4.5);ctx.closePath();ctx.fill();ctx.restore()}
}
function divPaint(){
 let y=splitYear,[blue,red,assy,bab]=divColors,imperial=y<=605?bab:y>612?assy:'#8e7e69'
 let land=N=>realmOn&&areaFill(N,blue,'96')
 if(y>732){
 let north=northShape
 if(y<=841&&y>782)north=[...lineBorder,...northArc.slice(0,9),[35.55,32.877],...bank.slice(2).reverse()]
 if(y<=782&&y>752)north=[...lineBorder,...northArc.slice(0,11),[35.63,33.352],[35.858,33.22],[36.09,32.925],[36.153,32.61],[36.11,32.34],...eastBank.slice(5),[35.754,31.715],[35.584,31.522],[35.517,31.759]]
 land(north)
 }else{
 realmOn&&areaFill(northShape,imperial,'45',true)
 if(y>722)land(tinyIsrael)
 }
 if(y>586)realmOn&&areaFill(judeaShape,red,y<=597?'70':'95')
 else realmOn&&areaFill(judeaShape,bab,'62',true)
 if(!nearEast){
 if(y<=732&&y>612)realmOn&&areaFill([[35.92,33.114],[36.056,33.313],[36.086,33.542],[36.427,33.707],[36.781,33.461],[36.596,33.004],[36.1,32.897]],assy,'2c',true)
 if(y===701)divArrow([divPlaces['拉吉'],[35.029,31.622],divPlaces['耶路撒冷']],assy)
 stroke(bank.map(geoXY),'#f4e4c2ad',3);stroke(bank.map(geoXY),'#397b87',1.4);lake()
 return
 }
 let routeA=[[42.96,36.29],[40.395,36.25],[38.01,36.83],[36.69,35.57],[36.39,34.01],[36.31,33.51]]
 let routeB=[[44.42,32.54],[43.31,33.37],[42.13,34.23],[40.29,35.08],[38.58,35.98],[38.015,36.83],[36.62,35.15],[36.55,34.46],[35.64,33.05],[35.23,31.778]]
 if(y>612)realmOn&&areaFill(aCore,assy,'69')
 if(y<=626)realmOn&&areaFill(bCore,bab,'77')
 if(y<=745&&y>612){
 divArrow(y>732?routeA.slice(0,-1):[...routeA,[35.55,32.92],y<=722?divPlaces['撒玛利亚']:divPlaces['夏琐']],assy)
 if(y<=722)divArrow([divPlaces['撒玛利亚'],[35.19,33.3],[36.271,34.823],[36.92,36.45],[38.015,36.83],divPlaces['哈博河上游']],'#065e64',true)
 }
 if(y<=612&&y>605)divArrow([divPlaces['巴比伦'],[44.02,34.516],divPlaces['尼尼微']],bab)
 if(y<=605)divArrow(y<=597?routeB:routeB.slice(0,7),bab)
 if(y<=597)divArrow([divPlaces['耶路撒冷'],[35.251,33.23],[36.54,34.46],[37.52,36.42],[39.18,35.28],[41.85,33.98],[43.41,32.842],divPlaces['巴比伦']],'#065e64',true)
}
function divDraw(){
 divHits=[];ctx.save();divPaint()
 let y=splitYear,compact=W<570||H<430,sel=divSite(),nc=capitalAt(y)
 let busy=mapExclusions([[0,0,compact?268:360,compact?35:57],[0,H-(compact?44:58),compact?238:405,58],[W-58,H-157,58,157]])
 if(!compact)busy.push([W-94,0,94,105])
 const free=(x,b,w,h)=>x>2&&x+w<W-2&&b>2&&b+h<H-2&&!busy.some(([p,q,s,t])=>x<p+s&&x+w>p&&b<q+t&&b+h>q)
 let markerColor=y<=605?divColors[3]:y<=732?divColors[2]:'#69533a'
 let caption=y<=586?'耶路撒冷陷落':y<=597?'迁往巴比伦':y<=605?'巴比伦西进':y<=612?'帝国更替':y<=722?'犹大独存':y<=732?'北国失地':'南北分立'
 if(!compact&&W>680&&((!nearEast&&screen([34.64,31.92])[0]>224)||nearEast&&screen([35.48,33.9])[0]>215)){
 let a=nearEast?H*.48:Math.min(158,H*.31)
 ctx.save();ctx.translate(115,a);ctx.fillStyle='#123f3edb';ctx.strokeStyle='#d4b77e';ctx.lineWidth=1
 ctx.fillRect(-88,-52,176,104);ctx.strokeRect(-84,-48,168,96)
 textAt(0,-20,'约 公 元 前  '+y+'  年',13,'#ead3a3',null)
 textAt(0,12,caption,21,'#fff5d8',null)
 ctx.restore();busy.push([22,a-58,186,116])
 }
 function label(x,b,str,font,fill,outline,mark=null,rotate=0,region=false){
 ctx.font='bold '+font+'px Georgia,SimSun,serif'
 let w=ctx.measureText(str).width+(mark?.selected?14:6),h=font+(mark?.selected?12:7)
 if(rotate)[w,h]=[h,w]
 let tries=[[0,0]]
 if(region){
 let step=compact?9:15
 for(let n of [-1,1,-2,2])for(let d of [0,-1,1])tries.push([d*step,n*step])
 }
 if(mark){
 tries=[];let sign=x<W/2?-1:1
 for(let n of [0,-1,1,-2,2,-3,3,-4,4]){
 for(let d of [sign,-sign])tries.push([d*(w/2+(mark.seat||mark.selected?16:9)),n*h])
 if(n)tries.push([0,n*(h+3)])}
 if(!mark.reference)for(let n of [0,-1,1,2,-2])for(let d of [sign,-sign])tries.push([d*(w/2+54),n*h])
 }
 for(let [dx,dy] of tries){
 let u=x+dx,v=b+dy,r=[u-w/2,v-h/2,w,h]
 if(!free(...r))continue
 busy.push(r)
 if(mark){
 if(mark.act)divHits.push({x:r[0],y:r[1],w,h,act:mark.act})
 if(dy||Math.abs(dx)>w/2+19){
 let a=u-Math.sign(dx)*w*.44,c=v-Math.sign(dy)*h*.34,ang=Math.atan2(c-b,a-x)
 ctx.beginPath();ctx.moveTo(x+Math.cos(ang)*6,b+Math.sin(ang)*6);ctx.lineTo(a,c);ctx.lineWidth=2.4;ctx.strokeStyle='#fff3d7cf';ctx.stroke();ctx.lineWidth=.83;ctx.strokeStyle='#473425';ctx.stroke()
 }
 if(mark.selected){ctx.fillStyle='#153e3b';ctx.fillRect(...r);ctx.strokeStyle='#f9e4b7';ctx.lineWidth=1;ctx.strokeRect(...r)}
 }
 textAt(u,v,str,font,fill,outline,rotate);return true
 }}
 let pins=[]
 function pin(n,act,color,seat=false,reference=false){
 if(!n||pins.some(q=>q.n===n))return
 let xy=divPlaces[n];if(!xy)return
 let [x,b]=screen(xy),selected=sel===n
 if(x<3||x>W-3||b<4||b>H-4)return
 let rad=selected?10:seat?8:reference?3:5
 if(pins.some(q=>Math.hypot(x-q.x,b-q.b)<Math.max((q.rad+rad)*.79,7)))return
 if(reference&&!free(x-4,b-4,8,8))return
 pins.push({x,b,n,act,seat,reference,selected,color,rad,title:en?xy[2]:n})
 busy.push([x-rad,b-rad,rad*2,rad*2])
 if(act)divHits.push({x:x-rad-4,y:b-rad-4,w:2*rad+8,h:2*rad+8,act})
 }
 let cityYear={'示剑':931,'得撒':886,'撒玛利亚':y<=722?722:880,'耶路撒冷':y<=586?586:y<=597?597:y<=622?622:925,'夏琐':732,'迦密山':875,'耶斯列':841,'拉吉':701,'米吉多':609,'尼尼微':612,'迦基米施':605,'巴比伦':597,'哈博河上游':722,'大马色':732,'拉玛':910}
 let seatOf=n=>n===nc&&y>722?0:n==='耶路撒冷'&&y>586?1:-1
 function spot(n){
 let side=seatOf(n)
 let cb=side>=0?()=>openMonarch(side,primaryAt(side,y),true):cityYear[n]?()=>showSplit(cityYear[n]):null
 pin(n,cb,side>=0?divColors[side]:n==='巴比伦'?divColors[3]:n==='尼尼微'?'#67487a':'#4d3020',side>=0,!cb&&n!==sel)
 }
 spot(sel)
 if(nearEast){
 for(let n of ['尼尼微','巴比伦','迦基米施','耶路撒冷',nc,'撒玛利亚','大马色',...(y<=722&&y>612?['哈博河上游']:[]),'挪弗','推罗'])spot(n)
 }else{
 for(let n of [nc,'耶路撒冷',...(y<=880?['撒玛利亚']:[]),'得撒','示剑','夏琐','米吉多','拉吉','耶斯列','迦密山','伯特利','但','别是巴','基列的拉末','大马色','推罗','希伯仑','迦萨'])spot(n)
 }
 for(let p of pins){
 let {x,b,color,selected,seat,rad,reference,title}=p
 if(selected)dot(x,b,rad+3,'#fff1b6a6','#773616',1.9)
 if(seat){
 dot(x,b,rad,color,'#fff4d8',1.7)
 ctx.save();ctx.translate(x,b);ctx.fillStyle='#ffebbe';ctx.beginPath();ctx.moveTo(-5,-3);ctx.lineTo(-2,-1);ctx.lineTo(0,-5);ctx.lineTo(2,-1);ctx.lineTo(5,-3);ctx.lineTo(4,3);ctx.lineTo(-4,3);ctx.closePath();ctx.fill();ctx.restore()
 }else dot(x,b,selected?6:rad,selected?'#a54223':color,'#fff3d6',1.6)
 label(x,b,title,compact?(selected?13:11):selected?17:seat?16:reference?12:14,selected?'#fff7df':seat?color:reference?'#795337':'#223a33',selected?null:'#fff1d0',p)
 }
 let sites=nearEast?[[42.88,35.84,'亚　述','Assyria'],[45.516,31.827,'巴比伦尼亚','Babylonia'],[38.85,32.446,'阿 拉 伯 旷 野','Arabian Desert'],[33.78,34.1,'地 中 海','Mediterranean',1],[40.74,34.82,'幼发拉底河','Euphrates'],[44.9,34.43,'底格里斯河','Tigris'],[32.47,30.98,'埃 及','Egypt']]:[
 [35.27,y>732?32.43:32.75,y>732?'以 色 列':y>612?'亚 述 辖 地':y>605?'北 国 故 地':'巴 比 伦 势 力',y>732?'Israel':y>612?'Assyria':y>605?'Samaria':'Babylonia',2],
 [35.056,31.36,y>586?'犹 大':'犹大故地','Judah',2],[34.31,32.517,'地　中　海','Mediterranean',1],[35.477,31.411,'盐 海','Salt Sea',1,1.52],[35.533,32.092,'约 但 河','Jordan',1,1.53],[35.875,32.366,'基 列','Gilead'],[35.94,31.23,'摩 押','Moab'],[35.81,30.77,'以 东','Edom'],[36.17,31.95,'亚 扪','Ammon'],[36.256,33.109,'亚 兰','Aram'],[34.612,31.644,'非利士','Philistia']]
 for(let [lon,lat,cn,eng,water,rot] of sites){
 if(compact&&!water&&!nearEast)continue
 let [x,b]=screen([lon,lat])
 let tone=lat<32?(y>586?'#893719':divColors[3]):y>732?'#10485a':y<=612&&y>605?'#624932':markerColor
 label(x,b,en?eng:cn,compact?11:water===2?17:14,water===1?'#fff7d8':water===2?tone:'#76512c',water===1?'#245e69a0':'#fff2d1',null,rot,water===2&&!compact)
 }
 if(!compact)compass(W-50,65,26)
 ctx.restore()
}

const divNames=['北国以色列','南国犹大']
function chronicleAt(y){return newsfeed.filter(t=>t.year>=y).at(-1)}
function primaryAt(side,y){return thrones[side].findLastIndex(t=>t.begin>=y&&y>t.end)}
// 色带和双栏共用每年的主列，避免把争位或共治的年份累加到时间轴上。
const bandGroups=thrones.map((roster,side)=>{
 let groups=[]
 for(let y=931;y>586;y--){
 let id=primaryAt(side,y)
 if(id<0)break
 if(groups.at(-1)?.id===id)groups.at(-1).end=y-1
 else groups.push({id,begin:y,end:y-1})
 }
 return groups
})
let shownBands=''
function renderBands(y){
 let active=thrones.map((_,side)=>primaryAt(side,y)),key=active.join(',')
 let bars=by('reignBands')
 if(shownBands!==key){
 shownBands=key
 bars.innerHTML=bandGroups.map((row,r)=>'<div class="reignStrip" data-side="'+(r?'南':'北')+'">'+row.map(({id,begin,end})=>{
 let a=thrones[r][id],title=divNames[r]+' · '+a.n+'　'+dates(a)
 return '<button tabindex="-1" aria-label="'+title+'" title="'+title+'" onclick="openMonarch('+r+','+id+')" class="'+(active[r]===id?'isCurrent':'')+'" style="left:'+(931-begin)*100/345+'%;width:'+(begin-end)*100/345+'%"></button>'
 }).join('')+'</div>').join('')
 }
 bars.style.setProperty?.('--year-pos',(931-y)*100/345+'%')
}
function capitalAt(y){return y<=722?null:y>910?'示剑':y>880?'得撒':'撒玛利亚'}
function isOverlap(t,y){return !!t.along&&y<=t.along&&y>t.begin}
function dates(t){return '前 '+t.begin+(t.begin!==t.end?'–'+t.end:'')+' 年'}
function rulerNames(r,y){
 let a=thrones[r],id=primaryAt(r,y),html=''
 if(id<0)return '<button class="kingName afterFall" onclick="openMonarch('+r+','+(a.length-1)+')"><b>前 '+a.at(-1).end+' 年亡国</b><small>回读末王 · '+a.at(-1).n+' ↗</small></button>'
 function button(t,j,sub=''){
 return '<button class="kingName '+(sub?'co':'')+'" onclick="openMonarch('+r+','+j+',true)">'+(sub?'<small>'+sub+'</small>':'')+'<b>'+t.n+'</b>'+(sub?'':'<small>'+dates(t)+'</small>')+'</button>'}
 html+=button(a[id],id)
 for(let [j,t] of a.entries()){
 if(id===j)continue
 if(t.begin===t.end&&y===t.begin)html+=button(t,j,'同年 · '+t.duration)
 else if(t.begin>=y&&y>t.end)html+=button(t,j,'仍在位')
 else if(isOverlap(t,y))html+=button(t,j,r===0&&j===17?'另计争位':'可能共治')
 }
 if(!r&&y<=886&&y>=882)html+='<small>提比尼争位</small>'
 return html
}
function kingTable(){
 return '<div class="kingTable">'+divNames.map((t,r)=>'<div class="kingCell '+(r?'south':'north')+'"><span>'+t+'</span>'+rulerNames(r,splitYear)+'</div>').join('')+'</div>'
}
function leaveSplit(){
 if(!splitYear)return
 splitYear=0;divHits=[];royalsSide=-1;kingId=-1;nearEast=false
 by('line').classList.toggle('noLine',false)
 by('yearControls').hidden=true
 by('tools').classList.toggle('divisionMode',false)
}
function openMonarch(side,id,preserve=false){
 let a=thrones[side][id]
 if(!a)return
 let same=preserve&&splitYear&&((splitYear<=a.begin&&splitYear>=a.end)||isOverlap(a,splitYear))
 showSplit(same?splitYear:a.begin,side,id)
}
function jumpDivYear(year){showSplit(+year)}
function showSplit(y=931,s=-1,j=-1,auto=false,changeView=false){
 if(!Number.isInteger(y)||y<586||y>931||s>=0&&!thrones[s]?.[j])return
 if(!auto)halt()
 let enter=!splitYear,old=splitYear,priorView=nearEast
 if(finder.open)finder.close()
 if(by('kingBook').open)by('kingBook').close()
 if(enter){leaveReign();nearEast=false}
 wide=false;estate=-1;reign=-1;episode=-1;splitYear=y;royalsSide=s;kingId=j
 let chapter=chronicleAt(y),a=s<0?chapter:thrones[s][j]
 let broad=['利比拉','巴比伦','尼尼微','迦基米施'].includes(a.site||a.n)
 if(historyMode)nearEast=[722,612,605,597,586].includes(y)
 else if(changeView)nearEast=!nearEast
 else if(broad&&(enter||s>=0||old!==y&&chronicleAt(old)!==chapter))nearEast=true
 else if(enter||s>=0&&!broad||y===931&&old!==y)nearEast=false
 by('drift').hidden=true;by('tools').classList.toggle('landMode',false)
 by('tools').classList.toggle('divisionMode',true)
 by('stage').value='divided'
 by('geoSpan').textContent=nearEast?'返回两国':'近东全图'
 by('key').innerHTML=divLegend()
 by('back').disabled=false;by('forward').disabled=y===586
 by('line').classList.toggle('noLine',true)
 by('yearControls').hidden=false
 by('divSlider').value=931-y;by('divSlider').setAttribute('aria-valuetext','约公元前'+y+'年')
 by('yearText').textContent='前 '+y+' 年'
 renderBands(y)
 let hash='#split-'+y+(s<0?'':'-'+(s?'s':'n')+(j+1))+(nearEast?'-east':'-local')
 if(location.hash!==hash)try{history.replaceState(null,'',hash)}catch{}
 document.title='前'+y+'年 · '+(s<0?chapter.title:a.n)+' · 应许之地 The Land'
 let head='<div class="eraTop"><div class="brass">约公元前 '+y+' 年</div><button onclick="showBook(0)">列王表</button><button onclick="showBook(2)">大事记</button></div>'+kingTable()
 let content
 if(s<0){
 let caption=chapter.where||'约前 '+chapter.year+' 年'
 let linked=y!==chapter.year?'前一节点　·　':''
 content='<div class="eventStamp">'+linked+caption+'　/　'+chapter.n+'</div><h1>'+chapter.title+'</h1><p>'+chapter.note+'</p>'+divJump(chapter)+compareScripture(chapter)
 }else{
 let desc=a.along?'　·　'+(s===0&&j===17?'另计争位':'可能共治')+'自约前 '+a.along+' 年':''
 content='<div class="storyReturn"><button onclick="jumpDivYear('+y+')">‹ 本年纪事</button>'+(j?'<button onclick="openMonarch('+s+','+(j-1)+')">前任</button>':'')+(j+1<thrones[s].length?'<button onclick="openMonarch('+s+','+(j+1)+')">后任</button>':'')+'</div><h1>'+a.n+'</h1><small>'+divNames[s]+' · '+a.en+' · 在位 '+a.duration+'</small><div class="eventStamp">'+a.site+'　/　约'+dates(a)+desc+'</div><p>'+a.note+'</p>'+compareScripture(a)
 }
 let info='<details class="dateHelp"><summary>纪年与地图说明</summary><p>采用 ESV 研读本列王表的约年。跨年写法取较早的年号，换王年默认显示继任者。起讫年的差值与经文所记年数可能因登基年算法、共治或争位而不同。点击君王可看经文年数。</p><p>前 722 年为北国终点。耶路撒冷陷落暂列前 586 年，另有前 587 年的纪年。图中展示主要区域与迁徙方向，疆界和沿途停留处均为示意。</p><button onclick="halt();by(\'help\').showModal()">资料出处</button></details>'
 by('card').innerHTML=head+content+info
 by('card').scrollTop=0
 syncHistory()
 if(changeView||enter||priorView!==nearEast||old!==y&&!auto&&s>=0){divFit(!auto)}
 else if(s>=0||old!==y){
 let [u,v]=screen(divPlaces[divSite()])
 if(u<15||v<36||u>W-15||v>H-38)divFit(false);else draw()
 }else draw()
}
function divLegend(){
 let y=splitYear,items=[]
 if(!realmOn)return nearEast&&(y<=722&&y>612||y<=597)?'虚线 · 被掳方向':'点选城邑查看记载'
 function swatch(label,hue){return '<b><span class="swatch" style="background:'+hue+'"></span>'+label+'</b>'}
 if(y>722)items.push(swatch('以色列',divColors[0]))
 if(y>586)items.push(swatch('犹大',divColors[1]))
 if(y<=732||nearEast&&y>612)items.push(swatch(y<=605?'巴比伦':y>612?'亚述':'过渡期',y<=605?divColors[3]:y>612?divColors[2]:'#8e7e69'))
 if(nearEast&&(y<=722&&y>612||y<=597))items.push('虚线 · 被掳方向')
 else if(!nearEast&&y<=732)items.push('斜线 · 原王国辖地')
 else items.push(nearEast?'大致范围':'王冠 · 王城')
 return items.join('')
}
function divJump(chapter){
 let t=''
 if(chapter.year===597)t='<button class="nextChapter" onclick="openMonarch(1,18)">回读约雅斤在位的三个月 ↗</button>'
 if(chapter.year===931)t='<button class="nextChapter" onclick="enterReign(4,9)">回读所罗门末年 · 一件新衣 ↗</button>'
 if([732,722,701,612,609,605,597,586].includes(chapter.year))
 t+='<button class="nextChapter" onclick="flipDiv()">'+(nearEast?'返回两国故地':'拉远到近东 · 看帝国与迁徙方向')+' ↗</button>'
 if(chapter.year===722)t+='<button class="nextChapter" onclick="jumpDivYear(586)">对照犹大亡国 · 前 586 年 ↗</button>'
 if(chapter.year===586)t+='<button class="nextChapter" onclick="openExile()">接读被掳与归回 · 往巴比伦 →</button>'
 if(chapter.year===586)t+='<button class="nextChapter" onclick="jumpDivYear(597)">回读约雅斤被掳 · 前 597 年 ↗</button>'
 return t
}
function flipDiv(){showSplit(splitYear,royalsSide,kingId,false,true)}
function nextDiv(d,auto=false){
 let target=(d>0?newsfeed:[...newsfeed].reverse()).find(t=>d>0?t.year<splitYear:t.year>splitYear)
 if(target)showSplit(target.year,-1,-1,auto)
}
function playDiv(){
 if(splitYear===586)showSplit(931)
 timer=setInterval(()=>{if(!splitYear)return halt();nextDiv(1,true);if(splitYear===586)halt()},8200)
 by('play').textContent='暂停'
}
function showBook(tab){
 halt()
 let names=['北国 · '+thrones[0].length,'南国 · '+thrones[1].length,'大事记 · '+newsfeed.length]
 let body='<div class="row"><h2>南北国对读</h2><button onclick="by(\'kingBook\').close()">关闭 ×</button></div><div class="bookTabs">'+names.map((n,i)=>'<button class="'+(i===tab?'chosen':'')+'" onclick="showBook('+i+')">'+n+'</button>').join('')+'</div>'
 let rows=(tab===2?newsfeed:thrones[tab]).map((a,j)=>{
 let cmd=tab===2?'jumpDivYear('+a.year+')':'openMonarch('+tab+','+j+')',active=tab===2?a===chronicleAt(splitYear):(royalsSide===tab?kingId:primaryAt(tab,splitYear))===j
 return '<button class="monarchRow '+(active?'picked':'')+'" onclick="'+cmd+'"><small>'+pad(j+1)+'</small><b>'+(tab===2?a.title:a.n)+'</b><span>'+(tab===2?'前 '+a.year:dates(a))+'</span><em>'+(tab===2?a.n:a.duration)+'</em></button>'
 }).join('')
 let dlg=by('kingBook');dlg.innerHTML=body+'<div class="monarchList">'+rows+'</div>'
 if(!dlg.open)dlg.showModal()
}
function splitHash(){
 let m=location.hash.match(/^#split-(\d{3})(?:-([ns])(\d+))?(?:-(east|local))?$/)
 if(!m||+m[1]<586||+m[1]>931)return false
 let s=m[2]?+(m[2]==='s'):-1,j=m[3]?+m[3]-1:-1
 if(s>=0&&!thrones[s][j])return false
 showSplit(+m[1],s,j)
 if(m[4]&&nearEast!==(m[4]==='east'))flipDiv()
 return true
}

// 经文提到的边界与城邑用于定位。线条仅示意分地概况，不能作精确测绘或实际占领范围。
const bank=[[35.50,31.77],[35.516,31.858],[35.50,31.94],[35.515,32.01],[35.54,32.16],[35.56,32.29],[35.55,32.42],[35.57,32.55],[35.57,32.7]]
const west=[[35.50,31.77],[35.43,31.73],[35.46,31.52],[35.38,31.30],[35.37,31.04]]
const coast=[[34.68,31.94],[34.756,32.06],[34.808,32.23],[34.86,32.43],[34.92,32.67],[34.96,32.83],[35.08,32.93],[35.13,33.12],[35.19,33.28],[35.32,33.52]]
const lineJG=[[35.5,31.77],[35.39,31.79],[35.28,31.75],[35.22,31.76],[35.13,31.80],[35.08,31.81]]
const danJ=[[35.08,31.81],[35.01,31.77],[34.94,31.76],[34.87,31.81],[34.76,31.84],[34.624,31.846]]
const btnE=[[35.50,31.94],[35.412,31.933],[35.31,31.955],[35.235,31.927],[35.16,31.89],[35.11,31.877]]
const danE=[[35.11,31.877],[35.012,31.873],[34.95,31.884],[34.904,32.012],[34.856,32.091],[34.79,32.145]]
const ephM=[[34.84,32.335],[34.959,32.308],[35.06,32.275],[35.13,32.198],[35.228,32.184],[35.266,32.235],[35.31,32.234],[35.33,32.17],[35.399,32.119],bank[4]]
const manI=[[35.056,32.645],[35.157,32.558],[35.251,32.5],[35.36,32.484],[35.432,32.421],bank[6]]
const zI=[manI[0],[35.144,32.665],[35.224,32.685],[35.308,32.677],[35.398,32.691]]
const zA=[manI[0],[35.12,32.747],[35.17,32.82],[35.225,32.88],[35.288,32.89]]
const aN=[zA.at(-1),[35.316,33.015],[35.306,33.127],[35.37,33.212],[35.436,33.324],[35.391,33.444],coast[9]]
const zN=[zA.at(-1),[35.335,32.82],[35.385,32.77],zI.at(-1)]
const nI=[zI.at(-1),[35.49,32.68],bank[8]]
const upper=[[35.57,32.7],[35.52,32.81],[35.56,32.89],[35.588,33.025],[35.61,33.2],[35.647,33.326]]
const eastG=[[35.57,32.7],[35.655,32.661],[35.734,32.611],[35.829,32.539],[35.932,32.608],[36.049,32.62],[36.109,32.551],[36.135,32.425],[36.105,32.31]]
const reubG=[[35.518,31.822],[35.61,31.805],[35.697,31.812],[35.774,31.797],[35.86,31.853],[35.986,31.843]]
const rev=a=>a.slice().reverse()
// 12 支派、13 个分区。玛拿西共用一个身份，西缅用覆盖层。
const lots=[
 [0,0,[35.795,31.59],[...reubG,[36.046,31.75],[36.053,31.63],[35.999,31.46],[35.918,31.425],[35.83,31.437],[35.692,31.46],[35.58,31.463],[35.58,31.56],[35.51,31.77]]],
 [1,0,[35.768,32.16],[...bank.slice(1),...eastG,[36.059,32.198],[35.974,32.151],[35.893,32.10],[35.864,32.012],[35.916,31.928],...rev(reubG)]],
 [2,0,[36.05,32.82],[bank[8],[35.64,32.84],...upper.slice(2),[35.764,33.383],[35.939,33.3],[36.106,33.249],[36.288,33.119],[36.445,32.996],[36.625,32.764],[36.64,32.54],[36.499,32.461],[36.249,32.438],...rev(eastG)]],
 [3,1,[35.012,31.519],[...lineJG,...danJ,[34.47,31.608],[34.353,31.49],[34.24,31.35],[34.028,31.216],[34.171,31.098],[34.369,30.894],[34.47,30.726],[34.65,30.694],[34.766,30.79],[34.935,30.81],[35.072,30.902],[35.23,30.93],...rev(west)]],
 [4,1,[35.24,32.039],[...btnE,...danE,coast[2],...ephM,bank[3]]],
 [2,1,[35.29,32.338],[...ephM,bank[5],...rev(manI),[34.985,32.686],coast[4],coast[3]]],
 [5,2,[35.30,31.854],[...lineJG,...rev(btnE),bank[1]]],
 [7,2,[35.236,32.76],[...zA,...zN,...rev(zI)]],
 [8,2,[35.34,32.59],[...zI,...nI,bank[7],...rev(manI)]],
 [9,2,[35.198,33.03],[...zA,...aN,...rev(coast.slice(4,9)),[34.985,32.686]]],
 [10,2,[35.45,33.126],[...zN,...nI,...upper,[35.514,33.366],...rev(aN.slice(0,-1))]],
 [11,2,[34.831,31.969],[...danJ,coast[0],coast[1],...rev(danE)]],
 [6,2,[34.79,31.211],[[34.446,31.312],[34.591,31.431],[34.782,31.381],[34.898,31.332],[35.107,31.342],[35.131,31.201],[35.034,31.133],[34.931,31.019],[34.685,31.037],[34.57,31.132],[34.463,31.176]]]
]
const turnNames=['河东分地','犹大与约瑟','示罗拈阄','利未与逃城']
const turnRefs=['书 13','书 14–17','书 18–19','书 20–21']
const turnNotes=['摩西在约但河东分地给流便、迦得和玛拿西半支派。河西的分地尚未展开。','在河西，犹大和约瑟子孙得地。约瑟的两个儿子分别为以法莲和玛拿西。两岸同色的是玛拿西。','余下七支派在示罗拈阄。西缅分得犹大境内的城邑，图上以斜线标出。玛拿西分居两岸，仍算一个支派。','利未人分得四十八座城和四围的郊野。图上标出其中六座逃城，约但河两岸各三座。']
const periods=['过约但河','山地与筑坛','南方行程','北方行程','分地与立约']
let estate=-1,picked=-1,town=-1,territoryHits=[],cityHits=[]
const screen=p=>project(geoXY(p))
function shape(a,g=ctx){
 g.beginPath()
 for(let p of a)g.lineTo(...p)
 g.closePath()
}
function within(x,y,poly){
 let hit=false
 for(let j=0,h=poly.length-1;j<poly.length;h=j++){
 let [a,b]=poly[j],[c,d]=poly[h]
 if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)hit=!hit}
 return hit
}
function estateTarget(x,y){
 return cityHits.find(a=>x>=a.x&&x<=a.x+a.w&&y>=a.y&&y<=a.y+a.h)||territoryHits.find(a=>within(x,y,a.poly))
}
function lake(){
 let rim=[[35.571,32.699],[35.55,32.731],[35.542,32.774],[35.516,32.822],[35.536,32.861],[35.566,32.879],[35.596,32.888],[35.642,32.878],[35.652,32.852],[35.645,32.824],[35.624,32.796],[35.618,32.748],[35.593,32.709],[35.571,32.699]]
 ctx.save()
 shape(curve(rim).map(screen))
 ctx.lineWidth=2.2;ctx.strokeStyle='#f3ebd3';ctx.stroke()
 ctx.fillStyle='#3d8b9a';ctx.fill()
 ctx.lineWidth=1.15;ctx.strokeStyle='#8fc3c4';ctx.stroke()
 ctx.restore()
}
function drawLots(){
 territoryHits=[];cityHits=[]
 ctx.save();ctx.lineJoin='round'
 let areas=lots.filter(a=>a[1]<=estate),compact=W<550||H<440,focus=picked>=0&&picked<12
 for(let [id,step,pos,poly] of areas){
 let p=poly.map(screen),hue=tribes[id].hue,sel=id===picked
 territoryHits.unshift({id,poly:p})
 shape(p)
 ctx.fillStyle=hue+(sel?'d9':focus?'41':estate===3?'59':'98')
 ctx.fill()
 if(id===6){
 ctx.save();ctx.clip();let x=Math.min(...p.map(q=>q[0])),w=Math.max(...p.map(q=>q[0]))-x,y=Math.min(...p.map(q=>q[1])),h=Math.max(...p.map(q=>q[1]))-y
 ctx.strokeStyle='#6c361c99';ctx.lineWidth=1.5
 ctx.beginPath();for(let a=x-h;a<x+w;a+=7){ctx.moveTo(a,y+h);ctx.lineTo(a+h,y)}ctx.stroke();ctx.restore()
 }
 }
 for(let pass of [false,true])for(let [id,step,pos,poly] of areas){
 let on=id===picked;if(pass!==on)continue
 shape(poly.map(screen));ctx.lineWidth=on?4:2.2;ctx.strokeStyle='#ffefd7eb';ctx.stroke()
 ctx.lineWidth=on?2.3:.86;ctx.strokeStyle=on?'#362c1d':'#705435d9'
 if(id===6)ctx.setLineDash([3,3]);ctx.stroke();ctx.setLineDash([])
 }
 stroke([...upper.slice(2).reverse()].map(geoXY),'#346777',1.35)
 stroke(bank.map(geoXY),'#e3f3ee',3.2);stroke(bank.map(geoXY),'#307d91',1.8)
 lake()
 let busy=[[0,0,compact?228:335,compact?34:54],[W-54,H-155,54,155],[0,H-40,compact?205:330,40]]
 const room=(x,y,w,h)=>x>3&&x+w<W-3&&y>3&&y+h<H-1&&!busy.some(([a,b,c,d])=>x<a+c&&x+w>a&&y<b+d&&y+h>b)
 function place(p,title,sz,color,halo,action,kind,angle=0){
 let [u,v]=screen(p)
 if(u<0||v<0||u>W||v>H)return
 ctx.font='bold '+sz+'px Georgia,SimSun,serif'
 let w=ctx.measureText(title).width+7,h=sz+5
 if(angle)[w,h]=[h,w]
 let dir=u<W/2?-1:1
 let loc=kind==='town'?[[dir*(w/2+8),0],[-dir*(w/2+8),0],[0,-h],[0,h]]:[[0,0],[0,-h*.66],[0,h*.66]]
 if(compact&&kind==='lot'&&k<.72){
 let id=action.id,offset=({7:[-62,0],8:[62,0],9:[-45,0],10:[57,-3],11:[-32,0],5:[65,0],4:[-64,0],2:posOffset(),1:[46,0]})[id]
 function posOffset(){return p[0]<35.55?[-69,0]:[24,0]}
 if(offset)loc.unshift(offset)
 }
 if(kind==='lot'||kind==='town')loc.push(...[1,-1].flatMap(j=>[0,-1,1,-2,2,-3,3].map(l=>[j*dir*(w/2+16),l*h])))
 for(let [dx,dy] of loc){
 let x=u+dx,y=v+dy
 if(!room(x-w/2,y-h/2,w,h))continue
 busy.push([x-w/2,y-h/2,w,h])
 if(action)cityHits.push({...action,x:x-w/2,y:y-h/2,w,h})
 if(Math.abs(dx)>w/2+10||Math.abs(dy)>h){ctx.beginPath();ctx.moveTo(u,v);ctx.lineTo(x-Math.sign(dx)*Math.max(0,w/2-3),y);ctx.lineWidth=1.9;ctx.strokeStyle='#fff3dabb';ctx.stroke();ctx.lineWidth=.85;ctx.strokeStyle='#60462b';ctx.stroke();dot(u,v,2,'#663f25','#fff6df',.75)}
 if(kind==='lot'&&action.id===picked){ctx.fillStyle='#143d38';ctx.fillRect(x-w/2,y-h/2,w,h);color='#fff7de';halo=null}
 textAt(x,y,title,sz,color,halo,angle);return
 }}
 if(estate===3){
 for(let [j,a] of refuges.entries()){
 let [u,v]=screen(a.loc)
 dot(u,v,j===town?9:6,j===town?'#a73917':'#163f55','#fff1c6',2);dot(u,v,1.6,'#ffe5ad','#ffe5ad')
 busy.push([u-6,v-6,12,12]);cityHits.push({town:j,x:u-10,y:v-10,w:20,h:20})}
 for(let [j,a] of refuges.entries())place(a.loc,en?a.en:a.n,compact?12:15,'#12334a','#fff6da',{town:j},'town')
 }
 if(!compact&&(estate===1||estate===2)){
 let event=estate===1?13:14,a=routes[3][event],[u,v]=screen(a.loc)
 if(u>8&&v>8&&u<W-8&&v<H-8){
 ctx.save();ctx.translate(u,v);ctx.rotate(Math.PI/4);ctx.fillStyle='#863322';ctx.fillRect(-5,-5,10,10)
 ctx.strokeStyle='#fff1cb';ctx.lineWidth=1.8;ctx.strokeRect(-5,-5,10,10);ctx.restore()
 busy.push([u-7,v-7,14,14]);cityHits.push({event,x:u-8,y:v-8,w:16,h:16})
 place(a.loc,en?a.en:a.n,13,'#712c1d','#fff4dc',{event},'town')
 }}
 for(let [id,step,pos] of [...areas].sort((a,b)=>(b[0]===picked)-(a[0]===picked))){
 let a=tribes[id],title=(en?a.en:a.n)+(id===2?(en?(step?' W':' E'):(step?' · 西':' · 东')):'')
 let size=compact?(en?10:12):Math.max(en?12:14,Math.min(19,k*7.4))
 if(estate===3){if(compact&&k<.85&&picked!==id)continue;size-=2}
 place(pos,title,size,estate===3||focus&&picked!==id?'#78674e':'#362317','#fff2d8',{id},'lot')
 }
 // 支派间的河谷与相邻地域
 for(let [lon,lat,s,e,water,angle] of [[34.35,32.64,'地　中　海','Mediterranean',1],[35.47,31.395,'盐 海','Salt Sea',1,1.51],[35.562,32.81,'基尼烈海','Chinnereth',1],[35.588,32.125,'约 但 河','Jordan',1,1.52],[36.3,31.98,'亚　扪','Ammon'],[35.89,31.21,'摩　押','Moab'],[35.5,30.77,'以 东','Edom'],[36.566,33.281,'亚　兰','Aram'],]){
 if(compact&&k<.72&&lon!==35.47&&lon!==35.89)continue
 place([lon,lat],en?e:s,compact?10:water?13:15,water?'#fdf9e4':'#785331',water?'#24596bb0':'#fff0ce',null,'label',angle)}
 if(estate!==3&&!compact)for(let [x,y,name,e] of [[35.29,32.056,'示罗','Shiloh'],[35.474,31.856,'吉甲','Gilgal'],[35.105,31.53,'希伯仑','Hebron'],[34.795,31.245,'别是巴','Beersheba'],[35.568,33.017,'夏琐','Hazor'],[35.22,31.777,'耶路撒冷','Jerusalem'],[35.8,31.81,'希实本','Heshbon'],[35.28,32.213,'示剑','Shechem'],[34.754,32.053,'约帕','Joppa'],[35.195,33.27,'推罗','Tyre'],[35.308,32.557,'耶斯列','Jezreel']]){
 let [u,v]=screen([x,y]);if(!room(u-4,v-4,8,8))continue
 dot(u,v,3,'#664b30','#fff1d1',1.3);busy.push([u-3,v-3,6,6])
 place([x,y],en?e:name,12,'#503923','#fff0d5',null,'town')
 }
 if(!compact)compass(W-50,65,26)
 ctx.restore()
}

const by=id=>document.getElementById(id),$=by,map=by('atlas'),ctx=map.getContext('2d'),land=new Image(),tile=new Image(),finder=by('finder'),q=by('query')
const names=['亚伯拉罕','旷野四十二站','保罗初次传道','约书亚时期'],keys=['abraham','wilderness','paul','joshua'],colors=['#ab431d','#006154','#54368a','#a32745'],epochs=['列祖时期','出埃及与旷野','使徒时期','约书亚时期'],pad=n=>String(n).padStart(2,'0')
let W,H,cx=1320,cy=-90,k=1,frame,timer,hits=[],drag,current=1,at=[0,0,0,0],data=routes[1],i=0,en=false,follow=true,overlay=true,showRoads=false,wide=true,ready=0
const geoXY=([a,b])=>[(a-29.5)*160,(32.35-b)*184],project=([x,y])=>[W/2+(x-cx)*k,H/2+(y-cy)*k]
const point=(r,j)=>r===1?stops[j+1]:r===3?geoXY(routes[r][j].loc):geoXY(sites[routes[r][j].key])
const glob=[[32.85,33.62,'地 中 海','Mediterranean Sea',1],[33.48,38.45,'小 亚 细 亚','Asia Minor'],[33.16,35.11,'居比路','Cyprus'],[37.51,34.8,'叙 利 亚','Syria'],[42.7,35.98,'美 索 不 达 米 亚','Mesopotamia'],[40.32,31.24,'阿 拉 伯 旷 野','Arabian Desert'],[35.94,32.6,'迦 南','Canaan'],[31.38,29.37,'埃 及','Egypt'],[34.08,28.07,'西 乃','Sinai'],[42,33.82,'幼发拉底河','Euphrates'],[44.72,34.36,'底格里斯河','Tigris']]
const chronology=[0,1,3,2]
const segments=[[],legs,[],[]]
// 将旷野终点对齐到同一坐标。连线仅用于经文明确衔接的段落。
stops[42]=point(3,2);legs.at(-1)[1]=[stops[41],point(3,0),point(3,1),stops[42]]
for(let [from,to,...via] of [[0,1],[1,2],[2,3],[3,4],[2,6],[6,7],[7,8,[34.93,31.70],[34.88,31.624]],[8,9,[34.815,31.495]],[9,10,[35.013,31.42],[35.26,31.57]],[11,12]]){
 segments[3].push([to+1,[point(3,from),...via.map(geoXY),point(3,to)]])
}
for(let r of [0,2])for(let j=1;j<routes[r].length;j++){
let m=({'0-1':[[44.45,32.6],[41.9,34.25],[39.2,35.9]],'0-2':[[37.1,36],[36.5,34],[35.61,33.23],[35.415,32.938],[35.38,32.672]],'0-5':[[33.87,30.96]],'0-6':[[33.8,30.72]],'2-2':[[35.23,35.85]],'2-4':[[31.81,35.19],[30.8,36.69]],'2-14':[[30.77,36.57],[32.8,35.66],[34.68,35.86],[35.76,36.06]]})[r+'-'+j]||[]
let a=point(r,j-1),b=point(r,j)
if(r===2&&j>=9&&j<=12)m=[]
segments[r].push([j+1,[a,...m.map(geoXY),b]])}
// 在原来的高分辨率西奈窗口边缘渐变至整幅地形，以免出现矩形断层。
let detailRelief
function localTerrain(){
 if(detailRelief)return detailRelief
 if(!document.createElement)return tile
 let c=document.createElement('canvas'),w=c.width=tile.width,h=c.height=tile.height,g=c.getContext('2d')
 g.drawImage(tile,0,0);g.globalCompositeOperation='destination-in'
 for(let [u,v] of [[w,0],[0,h]]){
  let grad=g.createLinearGradient(0,0,u,v)
  grad.addColorStop(0,'transparent');grad.addColorStop(.065,'black');grad.addColorStop(.935,'black');grad.addColorStop(1,'transparent')
  g.fillStyle=grad;g.fillRect(0,0,w,h)
 }
 detailRelief=c
 return c
}
function draw(){
if(movingTime||!W||!land.width)return
ctx.fillStyle='#f1e6cc';ctx.fillRect(0,0,W,H)
let [x,y]=project(geoXY([-15,59])),[tx,ty]=project([0,0])
ctx.drawImage(land,x,y,97*160*k,45*184*k)
ctx.save();ctx.globalAlpha=Math.min(1,Math.max(0,(k-.18)/.32));if(ctx.globalAlpha>0&&tx<W&&ty<H&&tx+1200*k>0&&ty+900*k>0&&needLocalTerrain())ctx.drawImage(localTerrain(),tx,ty,1200*k,900*k);ctx.restore()
let gap=k>.85?1:k>.23?2:k>.11?5:10
for(let n=Math.ceil(-15/gap)*gap;n<=82;n+=gap)stroke([geoXY([n,14]),geoXY([n,59])],'#6546281d',.65)
for(let n=Math.ceil(14/gap)*gap;n<=59;n+=gap)stroke([geoXY([-15,n]),geoXY([82,n])],'#6546281d',.65)
if(landUnder(map,ctx,ll=>project(geoXY(ll)),k,32.35-cy/184))return
if(realmOn&&reign<0&&!betweenCompare)paintRealms(layerKey())
if(ntPart>=0){hits=[];ntDraw();return}
if(betweenIndex>=0){hits=[];betweenDraw();return}
if(exileIndex>=0){hits=[];exileDraw();return}
if(splitYear){hits=[];divDraw();return}
if(reign>=0){hits=[];royalDraw();return}
if(estate>=0){hits=[];drawLots();return}
if(k>.45)lake()
if(showRoads)for(let [j,a] of roads.entries()){stroke(curve(a),'#ffefd697',3);stroke(curve(a),'#654229',1.2,[4,4])}
if(wide)ntWorldRoutes()
let order=wide?chronology:[current,...chronology.filter(r=>r!==current&&overlay)]
for(let r of [...order].reverse()){
for(let [n,a] of segments[r]){
let on=!wide&&r===current&&(i+1===n||r===1&&n===15&&i>=14&&i<=29)
let line=curve(a),ret=r===2&&n>=10||r===0&&n>=7
if(ret&&r===2&&n<=13){let [p,h]=a[0],[u,v]=a.at(-1),d=Math.hypot(u-p,v-h)||1;line=line.map(([l,b],z)=>{let f=Math.sin(z*Math.PI/(line.length-1))*9/k;return [l+(v-h)/d*f,b-(u-p)/d*f]})}
let dashed=r===1&&n>11||ret||r===3&&n>=5
ctx.globalAlpha=wide?.87:current===r?(on?1:.82):.33
stroke(line,'#fff3d1df',on?6:4)
stroke(line,colors[r],on?3.6:2.35,dashed?(r===1&&n===15?[1,5]:[6,4]):[])
let j=Math.floor(line.length*.55),[u,v]=project(line[j]),[p,h]=project(line[j-1])
if(Math.hypot(a.at(-1)[0]-a[0][0],a.at(-1)[1]-a[0][1])*k>65){ctx.save();ctx.translate(u,v);ctx.rotate(Math.atan2(v-h,u-p));ctx.beginPath();ctx.moveTo(6,0);ctx.lineTo(-5,-4);ctx.lineTo(-5,4);ctx.fillStyle=colors[r];ctx.fill();ctx.restore()}
ctx.globalAlpha=1}}
let used=mapExclusions([[0,0,W<600?264:380,52],[W-64,H-162,64,162],[0,H-48,Math.min(W-48,375),48]]),nodes=[],small=W<600
hits=[]
function free(x,y,w,h){return x>4&&y>5&&x+w<W-3&&y+h<H-3&&!used.some(([a,b,c,d])=>x<a+c&&x+w>a&&y<b+d&&y+h>b)}
if(!small)used.push([W-86,0,86,99])
for(let r of order){
let arr=routes[r].map((t,j)=>j)
if(!wide&&r===current)arr=[i,...arr.filter(j=>j!==i)]
for(let j of arr){
let t=routes[r][j],p=point(r,j);if(!p)continue
let [u,v]=project(p),on=!wide&&current===r&&j===i
if(u<0||u>W||v<0||v>H||nodes.some(a=>Math.hypot(a.u-u,a.v-v)<(small?7:6)))continue
let title=en?t.en:t.n
if(wide&&k<.24){
 if(r===1&&![0,10,31,41].includes(j))continue
 if(r===3&&![2,12,14].includes(j))continue
 if(r===2&&![0,2,3,5,7,8].includes(j))continue
 if(r===0&&![0,1,2,5].includes(j))continue
}
if(!wide&&r!==current&&k<.75&&!([0,1,2,5].includes(j)&&r===0))title='' 
if(current===3&&!wide&&r!==current)title=''
if(!on&&r===3&&k<.68)title=j===12?(en?'Hazor':'夏琐'):j===14?(en?'Shiloh':'示罗'):''
if(!on&&r===1&&k<.48)title=({0:'疏割',10:'西乃',31:'加低斯',41:'迦南'})[j]||''
if(en&&r===1&&!on&&k<.48)title=[0,10,31,41].includes(j)?t.en:''
if(r===2&&!on&&j===0&&!en)title='安提阿'
nodes.push({u,v,r,j,on,title});used.push([u-5,v-5,10,10])
}}
if(order.includes(1)){
let [u,v]=project(stops[0]);if(free(u-4,v-4,8,8))nodes.push({u,v,r:1,j:0,on:false,title:en?'Rameses':'兰塞'})}
const printedNames=new Set()
const labelKey=t=>t.replace(/\s+/g,'').toLowerCase()
for(let a of nodes){let {u,v,r,j,on,title}=a;hits.push(a)
if(on)dot(u,v,14,'#fff1cba0',colors[r],2)
dot(u,v,on?8:small?3:4.5,colors[r],'#fff6d8',1.8)
if(!title)continue
let size=on?small?14:17:small?11:14
ctx.font='bold '+size+'px Georgia,SimSun,serif';let w=ctx.measureText(title).width+10,h=size+8
let side=u<W*.55?-1:1
for(let [dx,dy] of [[side,-19],[-side,-19],[side,21],[-side,21],[side,0],[-side,0],[0,-36],[0,35],[side,-42],[-side,42]]){
let X=u+dx*(w/2+9),Y=v+dy
if(!free(X-w/2,Y-h/2,w,h))continue
used.push([X-w/2,Y-h/2,w,h]);hits.push({u:X,v:Y,r,j,w,h})
ctx.beginPath();ctx.moveTo(u,v);ctx.lineTo(X-dx*w*.4,Y);ctx.strokeStyle='#66432399';ctx.lineWidth=.9;ctx.stroke()
if(on){ctx.fillStyle=colors[r];ctx.fillRect(X-w/2,Y-h/2,w,h)}
textAt(X,Y,title,size,on?'#fff9df':ink,on?null:'#fff4d6');printedNames.add(labelKey(title));break}}
if(wide){addChronPins(used,free,small);ntWorldPins(used,free,small)}
function label(p,t,water,size,ang=0){
if(!t||printedNames.has(labelKey(t)))return
let [u,v]=project(p),w=size*t.length,h=size+5
if(Math.abs(ang)>1)[w,h]=[h,w]
if(!free(u-w/2,v-h/2,w,h))return
used.push([u-w/2,v-h/2,w,h]);printedNames.add(labelKey(t))
textAt(u,v,t,size,water?'#fdf6d8':'#785331',water?'#235d6c70':'#ffe9bc80',ang)}
if(current===3&&!wide)for(let [x,y,t,e,w,ang] of [[35.57,32.805,'基尼烈海','Chinnereth',1],[35.54,32.17,'约 但 河','Jordan',1,1.5],[34.52,32.43,'地 中 海','Mediterranean',1],[35.223,31.78,'耶路撒冷','Jerusalem'],[35.233,31.932,'伯特利','Bethel'],[35.78,32.34,'基 列','Gilead'],[35.94,32.95,'巴 珊','Bashan'],[35.277,32.2,'基利心山','Mt Gerizim']])label(geoXY([x,y]),en?e:t,w,small?11:14,ang)
if(wide&&k<.22)label(geoXY([21.8,33.2]),en?'Mediterranean Sea':'地 中 海',true,small?11:15)
if(k>.44)for(let [a,b,t,e,z,angle,w] of geo)if(!en||e)label([a,b],en?e:t,w,Math.min(z,small?12:17),angle)
for(let [a,b,t,e,w] of glob)if((k<.45||a>37||b>32.35||b<27.48)&&(t!=='迦 南'||k<.45))label(geoXY([a,b]),en?e:t,w,small?11:15)
if(showRoads&&k>.44)for(let [a,b,t,z] of [[565,272,'非利士地的路',0],[611,360,'书珥之路',0],[1029,442,'王的大道',-1.2]])label([a,b],t,0,12,z)
if(k>.7&&!en&&current!==3)for(let [a,b,t] of cities){
 let loc=({'耶路撒冷':[35.23,31.78],'别是巴':[34.795,31.245],'耶利哥':[35.444,31.871],'希实本':[35.81,31.8]})[t]
 label(loc?geoXY(loc):[a,b],t,0,12)}
for(let [a,b,t,e,w,ang] of terrainLabels){
 if(k<.15&&(!w||w===2||t.length<4)||k<.35&&a>32&&a<37&&b>28&&b<34)continue
 label(geoXY([a,b]),en?e:t,w===1,small?10:12,ang)
}
if(!small)compass(W-50,65,26)
}

const screenPan={main:false,life:false,study:false}
function view(){
const minScale=Math.max(W/15520,H/8280)
k=Math.min(5,Math.max(k,minScale))
let a=W/(2*k),b=H/(2*k)
cx=a>=7760?640:Math.min(8400-a,Math.max(-7120+a,cx))
cy=b>=4140?-763.6:Math.min(3376.4-b,Math.max(-4903.6+b,cy))
draw()}
function camera(x,y,z,animate=true){
if(!movingTime)screenPan.main=false
if(movingTime)return
holdScale=false
cancelAnimationFrame(frame)
if(historyMode==='scrub')animate=false
if(!animate||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){cx=x;cy=y;k=z;view();return}
let a=cx,b=cy,c=k,start=performance.now()
function tick(t){let v=Math.min(1,Math.max(0,(t-start)/580));v=v*v*(3-2*v);cx=a+(x-a)*v;cy=b+(y-b)*v;k=c*(z/c)**v;view();if(v<1)frame=requestAnimationFrame(tick)}
frame=requestAnimationFrame(tick)}
function fit(r,animate=true){
if(ntPart>=0)return ntFit(animate)
if(betweenIndex>=0)return betweenFit(animate)
if(exileIndex>=0)return exileFit(animate)
if(splitYear)return divFit(animate)
if(reign>=0)return seriesFit(animate)
if(r===3){
 let isLot=estate>=0,p=geoXY(isLot?[35.34,32.095]:[35.29,32.21])
 let z=Math.min((W-26)/(isLot?492:314),(H-(H<420?65:92))/(isLot?542:369))
 return camera(...p,Math.max(.18,z),animate)
}
let [l,t,w,h]=r===-1?[-3020,-2070,5890,3020]:[[175,-960,2640,1480],[0,0,1200,900],[60,-1220,1175,860]][r]
camera(l+w/2,t+h/2,Math.min((W-32)/w,(H-58)/h),animate)}

// 直接在行程底图上投绘。每一幕使用同一投影，同一区域可随时间对照。
let reign=-1,episode=-1,chronHits=[],switchFrom=-1,fadeStart=0,fadeFrame
const scenes=[
 ['士师','支派之间','士师记 · 路得记 · 撒上 1–3','士师兴起在不同支派。沿着人物的家乡、居地和经文提到的城邑，读十二位士师的故事。色块沿用分地示意，时间依经文次序排列。','#47695c'],
 ['扫罗','从士师到君王','撒上 7–31','撒母耳在拉玛听见长老求王，在米斯巴召集百姓，又在吉甲立扫罗为王。图上着色概括扫罗时期的主要活动区域。','#406c87'],
 ['大卫 · 希伯仑','两处王权中心','撒下 1–4','西南的希伯仑，犹大家膏大卫为王。河东的玛哈念，押尼珥立扫罗的儿子伊施波设。两色示意这一时期的归属。','#aa5430'],
 ['大卫 · 耶路撒冷','从希伯仑到锡安','撒下 5–24','以色列众支派在希伯仑拥立大卫。大卫定居耶路撒冷，随后将约柜迎进大卫城。斜线标出经文提到进贡或驻防的外围地区。','#a34d2c'],
 ['所罗门','圣殿、城邑与海港','王上 1–11','从北方夏琐到南方红海，读建殿、供应王家和海上往来。正文将「从但到别是巴」的安居叙述与诸国进贡分开，参王上 4:21、25。','#38736e']
]
const seriesKeys=['judges','saul','hebron','david','solomon']
const northLand=[[35.04,31.78],[35.02,31.96],[34.942,32.14],[35.03,32.34],[35.099,32.471],[35.075,32.575],[35.16,32.644],[35.27,32.675],[35.33,32.76],[35.462,32.825],[35.533,32.76],[35.565,32.673],[35.695,32.568],[35.854,32.57],[35.977,32.438],[35.925,32.24],[35.822,32.124],[35.814,31.994],[35.769,31.859],[35.624,31.812],[35.498,31.78],[35.376,31.803],[35.214,31.761],[35.13,31.809]]
const southLand=[[35.04,31.78],[34.94,31.744],[34.859,31.608],[34.766,31.526],[34.671,31.384],[34.686,31.281],[34.858,31.175],[35.015,31.201],[35.168,31.25],[35.32,31.351],[35.433,31.544],[35.406,31.71],[35.498,31.78],...northLand.slice(21)]
const united=[[35.406,31.71],[35.43,31.764],[35.501,31.779],[35.676,31.687],[35.778,31.678],[35.853,31.784],[35.845,31.964],[35.907,32.154],[36.049,32.341],[36.118,32.529],[36.001,32.642],[35.923,32.814],[35.84,33.001],[35.732,33.133],[35.679,33.264],[35.594,33.289],[35.513,33.227],[35.441,33.09],[35.366,32.952],[35.21,32.882],[35.164,32.766],[35.053,32.661],[34.962,32.592],[34.933,32.421],[34.881,32.301],[34.88,32.161],[34.846,32.075],[34.883,31.929],[34.865,31.772],[34.758,31.671],[34.73,31.544],[34.572,31.411],[34.527,31.267],[34.635,31.141],[34.798,31.075],[35.006,31.087],[35.245,31.15],[35.33,31.246],[35.36,31.362],[35.427,31.54]]
const outside=[
 [[35.57,31.439],[35.78,31.435],[35.985,31.49],[36.11,31.284],[36.056,31.055],[35.896,30.972],[35.65,30.985],[35.514,31.121]],
 [[35.625,30.926],[35.932,30.872],[35.849,30.558],[35.697,30.217],[35.532,29.979],[35.29,29.796],[35.244,30.063],[35.352,30.394],[35.401,30.717]],
 [[35.96,33.334],[36.114,33.568],[36.352,33.701],[36.667,33.584],[36.652,33.372],[36.408,33.201],[36.197,33.166]]]
const lineage=[[0,13,1,5],[1,5,2,1],[2,1,3,0],[3,0,3,1],[3,1,3,3],[3,3,4,4],[2,2,3,8],[1,9,2,0],[1,4,3,9],[3,2,4,3],[2,3,4,1],[0,7,4,2],[0,3,0,4]]

function seriesFit(animate=true){
 let narrow=H<450||W<540,extent=reign>2?4.54:reign===1?2.35:reign===2?2.28:2.96
 let focus=reign>2?31.64:reign===1?32.024:reign===2?31.966:32.098
 let z=Math.max(.16,Math.min((W-(narrow?24:70))/(reign>2?490:411),(H-(narrow?72:101))/(extent*184)))
 camera(...geoXY([35.395,focus]),z,animate)
}
function areaFill(pts,hue,alpha,hatch=false,g=ctx,projectPoint=screen){
 let p=pts.map(projectPoint),xs=p.map(a=>a[0]),ys=p.map(a=>a[1])
 if(g===ctx&&(Math.max(...xs)<0||Math.min(...xs)>W||Math.max(...ys)<0||Math.min(...ys)>H))return
 g.save();g.lineJoin='round';shape(p,g)
 g.fillStyle=hue+alpha;g.fill()
 if(hatch){
 g.save();g.clip()
 let x=Math.min(...xs),w=Math.max(...xs)-x,y=Math.min(...ys),h=Math.max(...ys)-y
 g.beginPath()
 for(let s=x-h;s<x+w;s+=7){g.moveTo(s,y+h);g.lineTo(s+h,y)}
 g.lineWidth=1;g.strokeStyle=hue+'a0';g.stroke();g.restore();shape(p,g);g.setLineDash([3,3])}
 g.lineWidth=2.65;g.strokeStyle='#fef4dddc';g.stroke()
 g.lineWidth=1;g.strokeStyle=hue+'ee';g.stroke();g.restore()
}
function reignLands(r,opacity){
 if(!realmOn)return
 drawReignLands(r,opacity,ctx,screen)
}
function drawReignLands(r,opacity,g,projectPoint){
 if(r<0||opacity<=0)return
 const fill=(path,hue,alpha,hatch=false)=>areaFill(path,hue,alpha,hatch,g,projectPoint)
 g.save();g.globalAlpha=opacity
 switch(r){
 case 0:for(let [id,step,pos,path] of lots)fill(path,tribes[id].hue,'57',id===6);break
 case 1:fill([...northLand.slice(0,21),...southLand.slice(1,12).reverse()],'#426c85','82');break
 case 2:fill(northLand,'#426c85','90');fill(southLand,'#b5542c','96');break
 case 3:fill(united,'#ad542c','87');for(let a of outside)fill(a,'#96511d','24',true);break
 case 4:fill(united,'#1d776d','86');break
 }
 g.restore()
}
function chronTarget(x,y){return chronHits.find(a=>x>=a.x&&x<=a.x+a.w&&y>=a.y&&y<=a.y+a.h)}
function royalDraw(){
 chronHits=[]
 let f=switchFrom<0?1:Math.min(1,(performance.now()-fadeStart)/440)
 reignLands(switchFrom,1-f);reignLands(reign,f)
 ctx.save()
 stroke(bank.map(geoXY),'#f8f0cdad',3);stroke(bank.map(geoXY),'#337688',1.45)
 stroke(upper.slice(2).map(geoXY),'#337688',1.23);lake()
 let compact=W<595||H<445,ink='#193932',paper='#fff4d8',tone=scenes[reign][4]
 let avoid=mapExclusions([[0,0,compact?180:245,compact?32:56],[W-58,H-156,58,156],[0,H-(compact?47:55),compact?Math.min(W-65,285):414,55]])
 if(!compact)avoid.push([W-91,0,91,112])
 let room=(x,y,w,h)=>x>=3&&x+w<W-3&&y>4&&y+h<H-3&&!avoid.some(([a,b,c,d])=>x<a+c&&x+w>a&&y<b+d&&y+h>b)
 function addText(u,v,title,sz,color,halo,opt={}){
 ctx.font='bold '+sz+'px Georgia,SimSun,serif'
 let w=ctx.measureText(title).width+(opt.on?15:6),h=sz+(opt.on?11:6)
 if(opt.rotate)[w,h]=[h,w]
 let side=u<W/2?-1:1,r=opt.em?15:9
 let loc=[[0,0]]
 if(opt.pin){
 loc=[]
 for(let offset of [0,-1,1,-2,2,-3,3,-4,4]){
 for(let d of [side,-side])loc.push([d*(w/2+r),offset*h*.87])
 if(offset)loc.push([0,offset*(h*.75+r)])
 }
 if(!compact||opt.on)for(let dy of [0,1,-1,2,-2,3,-3])for(let dir of [side,-side])loc.push([dir*(w/2+63),dy*h])
 }
 for(let [dx,dy] of loc){
 let x=u+dx,y=v+dy,b=[x-w/2,y-h/2,w,h]
 if(!room(...b))continue
 avoid.push(b)
 if(opt.a!==undefined)chronHits.push({x:b[0],y:b[1],w,h,id:opt.a})
 if(opt.pin&&(dy||Math.abs(dx)>w/2+18)){
 let X=x-Math.sign(dx)*w*.44,Y=y-Math.sign(dy)*h*.33
 let theta=Math.atan2(Y-v,X-u)
 ctx.beginPath();ctx.moveTo(u+Math.cos(theta)*5,v+Math.sin(theta)*5);ctx.lineTo(X,Y)
 ctx.lineWidth=2.3;ctx.strokeStyle='#ffefc8ce';ctx.stroke();ctx.lineWidth=.8;ctx.strokeStyle='#493623bc';ctx.stroke()
 }
 if(opt.on){ctx.fillStyle='#183e38';ctx.fillRect(...b);ctx.lineWidth=.9;ctx.strokeStyle='#f6dfa9';ctx.strokeRect(...b)}
 textAt(x,y,title,sz,color,halo,opt.rotate||0);return true
 }return false
 }
 function marker(x,y,a,on){
 let kind=a.kind,c=on?'#a73520':kind==='ally'?'#42647a':reign===2&&a.n==='玛哈念'?'#345975':kind==='seat'?'#783413':ink
 ctx.save();ctx.translate(x,y)
 if(on)dot(0,0,13,'#fff2c084','#a73d20',1.9)
 if(kind==='seat'){
 dot(0,0,10,'#fceec3',c,1.7)
 ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(-6,-4);ctx.lineTo(-2.5,-1);ctx.lineTo(0,-6);ctx.lineTo(2.5,-1);ctx.lineTo(6,-4);ctx.lineTo(4,3);ctx.lineTo(-4,3);ctx.closePath();ctx.fill();ctx.fillRect(-4,4,8,1)
 }else if(kind==='ally'||kind==='works'||kind==='port'){
 if(kind==='ally')ctx.rotate(Math.PI/4)
 ctx.fillStyle=c;ctx.fillRect(-5,-5,10,10);ctx.strokeStyle=paper;ctx.lineWidth=1.6;ctx.strokeRect(-5,-5,10,10);ctx.fillStyle=paper;ctx.fillRect(-1.7,-1.7,3.4,3.4)
 }else if(kind==='hill'){
 ctx.beginPath();ctx.moveTo(0,-7);ctx.lineTo(6,5);ctx.lineTo(-6,5);ctx.closePath();ctx.fillStyle=c;ctx.fill();ctx.strokeStyle=paper;ctx.lineWidth=1.3;ctx.stroke()
 }else if(kind==='region'){
 dot(0,0,5.4,paper,c,1.4);dot(0,0,2.1,c,c)
 }else dot(0,0,on?7:4.8,c,paper,1.8)
 ctx.restore()
 }
 // 地图题签放在海面留白处，缩放、平移后让出读图空间。
 if(W>=780&&H>=495&&screen([34.72,31.88])[0]>259&&screen([34.88,32.45])[0]>258){
 let y=Math.min(134,Math.max(95,H*.164))
 ctx.save();ctx.translate(121,y);ctx.strokeStyle='#f3dfaaad';ctx.lineWidth=.8
 ctx.beginPath();ctx.moveTo(-80,-20);ctx.lineTo(-28,-20);ctx.moveTo(28,-20);ctx.lineTo(80,-20);ctx.stroke()
 textAt(0,-20,['I','II','III','IV','V'][reign],16,'#ffebbb','#24454472')
 textAt(0,13,['士 师 兴 起','扫 罗 立 国','一 地 两 王','定 都 锡 安','所 罗 门 王'][reign],23,'#fff2d4','#294f508c')
 textAt(0,43,['JUDGES','SAUL','HEBRON','JERUSALEM','SOLOMON'][reign],12,'#fbebc4','#294f508c')
 ctx.restore();avoid.push([24,y-34,198,92])
 }
 // 实线只表示这里选取的两地之间有经文明确提及的迁移。
 let path=reign===2?[zik(),[34.89,31.415],[35.105,31.53]]:reign===3?[[35.105,31.53],[35.14,31.61],[35.206,31.705],[35.23,31.778]]:null
 function zik(){return chronicles[2][0].loc}
 if(path){let line=curve(path.map(geoXY));stroke(line,'#fef0c3',4.3);stroke(line,'#883811',2.1)
 let j=line.length>>1,[x,y]=project(line[j]),[a,b]=project(line[j-1]);ctx.save();ctx.translate(x,y);ctx.rotate(Math.atan2(y-b,x-a))
 ctx.beginPath();ctx.moveTo(5,0);ctx.lineTo(-5,-4);ctx.lineTo(-5,4);ctx.closePath();ctx.fillStyle='#883811';ctx.fill();ctx.restore()}
 let nodes=[],arr=chronicles[reign]
 let priority=([n,a])=>n===episode?10:a.kind==='seat'?8:a.kind==='ally'||a.kind==='works'||a.kind==='port'?6:0
 for(let [id,a] of [...arr.entries()].sort((a,b)=>priority(b)-priority(a))){
 if(!a.loc)continue
 let [u,v]=screen(a.loc),on=id===episode,em=a.kind==='seat',r=on?13:em?10:6
 if(u<2||u>W-2||v<3||v>H-3)continue
 if(nodes.some(b=>Math.hypot(b.u-u,b.v-v)<(compact?10:9)))continue
 nodes.push({u,v,id,a,on,em})
 avoid.push([u-r,v-r,2*r,2*r])
 chronHits.push({x:u-r-3,y:v-r-3,w:2*r+6,h:2*r+6,id})
 }
 for(let {u,v,id,a,on,em} of nodes){
 marker(u,v,a,on)
 let name=en?a.en:reign===0&&!on?a.person:a.n
 if(on&&reign===0&&!en)name=a.person+' · '+a.n
 addText(u,v,name,compact?(on?13:11):on?17:em?17:14,on?paper:em?'#762d14':ink,on?null:paper,{pin:true,em:em||on,on,a:id})
 }
 let regions=[[34.187,32.563,'地　中　海','Mediterranean',1],[35.47,31.383,'盐 海','Salt Sea',1,1.52],[35.568,32.81,'基尼烈海','Chinnereth',1],[35.537,32.18,'约 但 河','Jordan',1,1.55],[34.593,31.603,'非 利 士','Philistia',0],[36.19,31.963,'亚　扪','Ammon'],[35.79,31.222,'摩 押','Moab'],[35.54,30.49,'以 东','Edom'],[36.57,33.19,'亚　兰','Aram'],[35.759,32.329,'基 列','Gilead'],[34.695,30.79,'南　地','Negev'],[35.93,32.96,'巴 珊','Bashan']]
 if(reign===2)regions.unshift([35.245,32.392,'以 色 列','Israel',2],[34.97,31.293,'犹　大','Judah',2])
 if(reign===1)regions.unshift([35.218,32.345,'以 色 列','Israel',2])
 if(reign>=3)regions.unshift([35.234,32.382,'以 色 列','Israel',2],[34.964,31.306,'犹 大','Judah',2])
 for(let [x,y,cn,eng,water,rotate] of regions){
 let [u,v]=screen([x,y])
 if(compact&&water!==2&&water!==1)continue
 addText(u,v,en?eng:cn,compact?10:water===2?18:water?13:15,water===1?'#fff2cd':water===2?'#674018':'#81562e',water===1?'#225870aa':'#fff0cada',{rotate})
 }
 if(!compact)for(let [x,y,cn,eng] of [[35.654,33.248,'但','Dan'],[34.795,31.245,'别是巴','Beersheba'],[35.23,31.778,'耶路撒冷','Jerusalem'],[35.105,31.53,'希伯仑','Hebron'],[35.28,32.213,'示剑','Shechem'],[35.444,31.871,'耶利哥','Jericho'],[35.289,32.056,'示罗','Shiloh'],[35.198,33.27,'推罗','Tyre'],[34.463,31.502,'迦萨','Gaza']]){
 let [u,v]=screen([x,y]);if(!room(u-5,v-5,10,10))continue
 if(addText(u,v,en?eng:cn,12,'#795539',paper,{pin:true})){dot(u,v,2.8,'#84603a','#ffedc8',1);avoid.push([u-4,v-4,8,8])}
 }
 if(!compact)compass(W-50,65,26)
 ctx.restore()
}
function switchTint(prev){
 cancelAnimationFrame(fadeFrame)
 switchFrom=-1
 if(movingTime||prev<0||prev===reign||!window.matchMedia||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return
 fadeStart=performance.now();switchFrom=prev
 function refresh(t){
 if(reign<0||t-fadeStart>=440){switchFrom=-1;draw();return}
 draw();fadeFrame=requestAnimationFrame(refresh)}
 fadeFrame=requestAnimationFrame(refresh)
}

const rulerOrder=['士师','扫罗','希伯仑','耶路撒冷','所罗门']
function leaveReign(){
 leaveNT();leaveBetween();leaveExile();leaveSplit()
 cancelAnimationFrame(fadeFrame);switchFrom=-1;reign=-1;episode=-1
 by('line').classList.toggle('royalLine',false)
 by('tools').classList.toggle('royalMode',false)
}
function enterReign(r,j=-1,auto=false){
 if(!Number.isInteger(r)||!chronicles[r]||j!==-1&&!chronicles[r][j])return
 if(!auto)halt()
 if(finder.open)finder.close()
 leaveNT();leaveBetween();leaveExile();leaveSplit()
 let before=reign
 wide=false;estate=-1;reign=r;episode=j
 by('drift').hidden=true
 by('tools').classList.toggle('landMode',false);by('tools').classList.toggle('royalMode',true)
 by('stage').value='age'+r
 by('line').classList.toggle('royalLine',true)
 by('back').disabled=r===0;by('forward').disabled=false
 if(before<0||!by('line').innerHTML.includes('id="royalSlider"')){
 by('line').innerHTML='<div class="royalTrack">'+rulerOrder.map((name,n)=>'<button id="ageBtn'+n+'" title="'+scenes[n][0]+'" onclick="enterReign('+n+')"><span>'+([2,3].includes(n)?'<span class="davidPrefix">大卫 · </span>':'')+name+'</span></button>').join('')+'<input type="range" id="royalSlider" aria-label="士师与王国时期" min="0" max="4" step="1" onpointerdown="beginTimeline()" oninput="dragReign(+this.value)"></div>'
 }
 let slider=document.getElementById('royalSlider')
 if(slider){
 slider.value=r;slider.setAttribute('aria-valuetext',scenes[r][0])
 rulerOrder.forEach((name,n)=>{let b=by('ageBtn'+n);b.classList.toggle('royalOn',n===r);b.setAttribute('aria-pressed',String(n===r))})
 }
 royalLegend(r)
 let hash='#'+seriesKeys[r]+(j>=0?'-'+(j+1):'')
 if(location.hash!==hash)try{history.replaceState(null,'',hash)}catch{}
 document.title=(j<0?scenes[r][0]:chronicles[r][j].title)+' · 应许之地 The Land'
 renderChronicle()
 syncHistory()
 switchTint(before)
 if(before!==r||j===-1&& !auto)seriesFit()
 else if(j>=0&&chronicles[r][j].loc){
 let loc=chronicles[r][j].loc,[u,v]=screen(loc)
 if(u<36||v<48||u>W-46||v>H-59)camera(...geoXY(loc),k)
 else draw()
 }else draw()
}
function chronPlay(){
 if(reign===4||episode>=0)enterReign(reign===4?0:reign)
 timer=setInterval(()=>{if(reign<0||reign>=4)return halt();enterReign(reign+1,-1,true);if(reign===4)halt()},8500)
 by('play').textContent='暂停'
}
// 同名城邑逐一核对，只连接所指相同的地点。米斯巴和伯利恒不作自动同名匹配。
const placeThreads=[
 [[0,8],[3,9],[12,1],[13,0]],
 [[1,30],[14,8]],
 [[1,41,'过河到吉甲'],[3,2],[3,10],[3,13],[11,4],[13,9]],
 [[3,6],[12,3],[14,1]],
 [[3,12],[14,5]],
 [[3,14],[10,14]],
 [[10,13],[11,5]],
 [[12,2],[13,8]],
 [[13,1],[13,3],[14,4]],
 [[13,2],[14,3]]]
function locationLinks(r,j){
 let row=placeThreads.find(a=>a.some(([x,y])=>x===r&&y===j))
 if(!row)return ''
 let links=row.filter(([x,y])=>(x!==r||y!==j)&&!(x===r&&x===3)).map(([x,y,label])=>{
 let t=x<10?routes[x][y]:chronicles[x-10][y]
 let name=x<10?names[x]:scenes[x-10][0]
 let cmd=(x<10?'openRoute('+x:'enterReign('+(x-10))+','+y+')'
 return '<button onclick="'+cmd+'">'+name+' · '+(label||t.title.split(' · ').at(-1))+'　'+t.r[0]+' ↗</button>'
 })
 return links.length?'<div class="historyLinks"><small>同一地点 · 前后对读</small>'+links.join('')+'</div>':''
}
function royalRefs(r,j){
 let other=[]
 for(let [a,b,c,d] of lineage)if(r===a&&j===b)other.push([c,d]);else if(r===c&&j===d)other.push([a,b])
 let same=locationLinks(10+r,j)

 let html=other.filter(([a,b])=>!same.includes('enterReign('+a+','+b+')')).map(([a,b])=>'<button onclick="enterReign('+a+','+b+')">'+scenes[a][0]+' · '+chronicles[a][b].n+'　'+chronicles[a][b].r[0]+' ↗</button>').join('')

 return same+(html?'<div class="historyLinks"><small>相关事件</small>'+html+'</div>':'')
}
function renderChronicle(){
 let r=reign,j=episode,events=chronicles[r],a=events[j],card=by('card'),[name,title,ref,lead,hue]=scenes[r]
 let head='<div class="brass">第 '+(r+1)+' 幕　/　'+name+'　·　'+(a?pad(j+1)+' / '+events.length:ref)+'</div>'
 if(r>0)head='<div class="kingMeta"><b>联合王国</b>　扫罗、大卫、所罗门<button onclick="showLife(&quot;'+['','saul','david','david','solomon'][r]+'&quot;)">看'+(r===1?'扫罗':r===4?'所罗门':'大卫')+'生平 ↗</button></div>'+head
 let note='<p class="muted chartNote">'+(r===0?'经文未指明地点的条目只列在侧栏。各士师的任期可能重叠。':'色块依据经文与历史地图概括，实际疆界与控制程度仍有争议。')+'</p>'
 let list='<div class="storyList">'+events.map((t,n)=>'<button class="'+(j===n?'chosen':'')+'" onclick="enterReign('+r+','+n+')"><span>'+pad(n+1)+'</span><b>'+(r===0?t.person:t.n)+'</b><em>'+(r===0?t.n:t.title.split(' · ').at(-1))+'</em></button>').join('')+'</div>'
 let tail=r<4?'<button class="nextChapter" onclick="enterReign('+(r+1)+')">下一幕　'+scenes[r+1][0]+'　→</button>':'<button class="nextChapter" onclick="showSplit()">接读南北国 · 示剑分裂　→</button>'
 if(!a){
 card.innerHTML=head+'<h1>'+title+'</h1><p>'+lead+'</p>'+(r===4?'<details><summary>安居与进贡　王上 4:21、25</summary>'+passage(royalContext)+'</details>':'')+list+note+tail
 }else{
 let prev=j>0?'<button onclick="enterReign('+r+','+(j-1)+')">上一条</button>':''
 let next=j<events.length-1?'<button onclick="enterReign('+r+','+(j+1)+')">下一条</button>':''
 let nav='<div class="storyReturn"><button onclick="enterReign('+r+')">‹ 本幕全览</button>'+prev+next+'</div>'
 card.innerHTML=head+nav+'<h1>'+(r===0?a.person:a.n)+'</h1><div class="where">'+(r===0?a.n+' · ':'')+a.en+'</div><h2>'+a.title.split(' · ').at(-1)+'</h2><p>'+a.note+'</p>'+royalRefs(r,j)+compareScripture(a)+'<details><summary>本幕全部事件</summary>'+list+'</details>'+tail
 }
 card.scrollTop=0
}
function overviewChronicle(){
 return '<div class="chronOverview"><button class="chapter" onclick="enterReign(0)"><small>士师与联合王国　·　五幕</small><span><b>士师时代与联合王国</b></span><span>扫罗、大卫、所罗门　·　大卫分希伯仑与耶路撒冷两幕。</span></button><div>'+rulerOrder.map((t,j)=>'<button onclick="enterReign('+j+')">'+t+'</button>').join('')+'</div></div>'
}
// 全景中的常设地点沿用相同经纬度。放大时可直接进入对应的时代卡片。
function addChronPins(used,free,small){
 if(k<.24)return
 let nodes=[[3,1],[4,8],[3,5],[0,5],[1,10],[2,2],[0,13],[4,6],[3,2],[0,12],[4,2]]
 for(let [r,j] of nodes){
 let a=chronicles[r][j],[u,v]=screen(a.loc)
 if(!free(u-6,v-6,12,12))continue
 ctx.save();ctx.translate(u,v);ctx.rotate(Math.PI/4);ctx.fillStyle='#8c5826';ctx.strokeStyle='#fff1c9';ctx.lineWidth=1.35;ctx.fillRect(-4,-4,8,8);ctx.strokeRect(-4,-4,8,8);ctx.restore()
 used.push([u-5,v-5,10,10]);hits.push({u,v,scene:r,id:j})
 if(k<.58&&r!==3)continue
 let title=en?a.en:a.n,sz=small?11:13
 ctx.font='bold '+sz+'px Georgia,SimSun,serif'
 let w=ctx.measureText(title).width+7,h=sz+7
 for(let dir of [-1,1]){
 let x=u+dir*(w/2+7)
 if(!free(x-w/2,v-h/2,w,h))continue
 used.push([x-w/2,v-h/2,w,h]);hits.push({u:x,v,w,h,scene:r,id:j})
 textAt(x,v,title,sz,'#713d16','#ffefcb');break}
 }
}

function royalLegend(r){
 let key=['支派分地作底色','扫罗时期活动区域','伊施波设　<span class="swatch judah"></span>大卫','王国腹地　<span class="swatch vassal"></span>进贡或驻防','王国腹地　▣ 建造及港口'][r]
 by('key').innerHTML=(realmOn?'<b><span class="swatch" style="background:'+(r===2?'#426c85':scenes[r][4])+'"></span>'+key+'</b>':'')+(r===0?'人物相关地点':r===3||r===4?'◆ 推罗':'王冠为王权中心')+'　⊙ 区域示意'
}

// 共用经纬度、地形和画布。空心记号代表大概区域或有争议的候选位置。
let exileIndex=-1,exileView='world',exileTown=-1,exileHits=[]
const exileSites={
 '耶路撒冷':divPlaces['耶路撒冷'],'巴比伦':divPlaces['巴比伦'],
 '书珊':[48.257,32.19,'Susa'],'亚马他':[48.515,34.8,'Ecbatana'],
 '迦巴鲁河':[45.2,32.1,'Chebar area'],'亚哈瓦河':[42.83,33.64,'Ahava?']
}
const exileColors={out:'#a04c29',first:'#146758',ezra:'#33638b',nehemiah:'#744470'}
const exilePaths={out:'被掳',first:'首批归回',ezra:'以斯拉',nehemiah:'尼希米'}
const exileKeys=Object.fromEntries(exileEvents.map((t,j)=>[t.key,j]))
const exileSiteKey={'耶路撒冷':'first','巴比伦':'daniel','书珊':'esther','亚马他':'archive','迦巴鲁河':'chebar','亚哈瓦河':'ahava'}
function exileFit(animate=true){
 let near=exileView==='judah',small=W<590||H<430
 let z=near?Math.min(5,(W-40)/121,(H-(small?90:123))/87):Math.min((W-(small?22:46))/3130,(H-(small?80:98))/1570)
 camera(...geoXY(near?[35.274,31.788]:[40.91,33.57]),Math.max(.09,z),animate)
}
function exileHit(x,y){return exileHits.find(p=>x>=p.x&&y>=p.y&&x<p.x+p.w&&y<p.y+p.h)}
function exileArcs(t,compare){
 let jer=exileSites['耶路撒冷'],bab=exileSites['巴比伦'],susa=exileSites['书珊']
 // 中间控制点为河谷走向，未写入站点表。对照时两条线略作错开。
 let arc=[bab,[43.44,33.35],[42.37,34.14],[40.47,35.06],[39.06,35.92],[38.04,36.64],[36.99,36.27],[36.47,34.98],[36.26,33.52],[35.58,32.76],jer]
 let susaArc=[susa,[46.62,32.67],[44.83,33.64],[42.78,34.64],[40.9,35.41],[39.25,36.32],[38.04,36.94],[36.8,36.62],[36.22,35.05],[36.02,33.52],[35.37,32.73],jer]
 if(compare){
  divArrow(arc,exileColors.first)
  divArrow(susaArc,exileColors.nehemiah,true)
 }else if(t.path==='out')divArrow(arc.slice().reverse(),exileColors.out,true)
 else if(t.path)divArrow(t.path==='nehemiah'?susaArc:arc,exileColors[t.path])
}
function exileTerrain(t,near,compare){
 if(near)return
 if(!realmOn)return exileArcs(t,compare)
 const persian=compare||t.phase!==0,tone=persian?'#305d79':'#a04a25'
 function shade(n,rx,ry,angle,hue=tone){
  let [x,y]=screen(exileSites[n])
  ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(rx*160*k,ry*184*k)
  let ink=ctx.createRadialGradient(0,0,0,0,0,1)
  ink.addColorStop(0,hue+'8a');ink.addColorStop(.4,hue+'5e');ink.addColorStop(.74,hue+'28');ink.addColorStop(1,hue+'00')
  ctx.fillStyle=ink;ctx.fillRect(-1,-1,2,2);ctx.restore()
 }
 shade('巴比伦',2.08,1.08,.81)
 if(persian){
  shade('书珊',1.57,1.14,.63)
  shade('亚马他',1.72,1.08,-.19)
 }
 shade('耶路撒冷',.49,.78,.4,exileColors.first)
 exileArcs(t,compare)
}
function exileDraw(){
 exileHits=[]
 let t=exileEvents[exileIndex],near=exileView==='judah',compare=exileView==='compare',small=W<610||H<430
 let focus=near?(returnTowns[exileTown]?.n||'耶路撒冷'):compare?'耶路撒冷':t.n
 let blocked=mapExclusions([[0,0,small?273:412,small?40:62],[0,H-(small?53:65),Math.min(W-63,small?314:517),65],[W-58,H-170,58,170]])
 if(!small)blocked.push([W-100,0,100,110])
 const free=([x,y,w,h])=>x>3&&y>3&&x+w<W-3&&y+h<H-3&&!blocked.some(([a,b,u,v])=>x<a+u&&y<b+v&&x+w>a&&y+h>b)
 ctx.save();exileTerrain(t,near,compare)
 let pins=[]
 function pin(n,p,tone,act,uncertain=false){
  let [x,y]=screen(p)
  if(x<0||x>W||y<0||y>H)return
  let chosen=n===focus,rad=chosen?10:small?4:5
  let title=en?p[2]:n
  pins.push({x,y,title,n,act,chosen,tone,uncertain,rad})
 }
 if(near){
  returnTowns.forEach((a,j)=>pin(a.n,[...a.loc,a.en],a.wall?'#80452c':'#215c62',()=>openExile(exileIndex,'judah',j),a.n==='米斯巴'))
 }else{
  for(let [n,p] of Object.entries(exileSites)){
   if(n==='亚哈瓦河'&&!(t.phase===3||compare))continue
   if(n==='迦巴鲁河'&&!(t.phase===0&&!compare))continue
   if(n==='亚马他'&&t.phase===0&&!compare)continue
   let key=exileSiteKey[n]
   if(!compare&&n==='耶路撒冷')key=['captivity','first','temple','arrival','wall'][t.phase]
   if(!compare&&n==='巴比伦'&&t.phase>0)key=t.phase===1?'cyrus':'ezra'
   if(!compare&&n==='书珊'&&t.phase===4)key='susa'
   if(compare)key=({'书珊':'nehemiah','耶路撒冷':'first','巴比伦':'ezra'})[n]||key
   pin(n,p,n==='耶路撒冷'?exileColors.first:n==='书珊'?exileColors.nehemiah:'#743a24',
    ()=>n===t.n&&!compare&&n==='耶路撒冷'?changeExileView('judah'):openExile(n===t.n&&!compare?exileIndex:exileKeys[key],'world'),n.endsWith('河'))
  }
 }
 pins.sort((a,b)=>Number(b.chosen)-Number(a.chosen))
 let kept=[]
 for(let p of pins){
  let {x,y,tone,chosen,rad,uncertain,act}=p
  if(kept.some(q=>Math.hypot(q.x-x,q.y-y)<(q.rad+rad)*.85))continue
  kept.push(p)
  if(chosen)dot(x,y,rad+4,'#fff0c491','#985028',1.6)
  dot(x,y,rad,uncertain?'#fff7d9':tone,uncertain?tone:'#fff3d9',chosen?2.3:1.7)
  if(chosen&&!uncertain)dot(x,y,3.4,'#ffdf9e','#fff6d9',.8)
  let r=rad+3
  blocked.push([x-r,y-r,r*2,r*2])
  exileHits.push({x:x-r,y:y-r,w:r*2,h:r*2,act,name:p.n})
 }
 for(let p of kept){
  let {x,y,tone,title,chosen,act,rad}=p
  let f=small?(chosen?13:11):(chosen?17:14)
  ctx.font='bold '+f+'px Georgia,SimSun,serif'
  let w=ctx.measureText(title).width+(chosen?16:7),h=f+(chosen?12:8)
  let side=near?(x<W/2?-1:1):(x>W*.70?-1:1)
  let opts=[]
  for(let row of [0,-1,1,-2,2,-3,3]){
   for(let d of [side,-side])opts.push([d*(w/2+rad+6),row*h])
   if(row)opts.push([0,row*(h+7)])
  }
  for(let [dx,dy] of opts){
   let u=x+dx,v=y+dy,r=[u-w/2,v-h/2,w,h]
   if(!free(r))continue
   blocked.push(r)
   if(dy){
    let a=u-Math.sign(dx)*w*.44,b=v-Math.sign(dy)*h*.38,angle=Math.atan2(b-y,a-x)
    ctx.beginPath();ctx.moveTo(x+(rad+2)*Math.cos(angle),y+(rad+2)*Math.sin(angle));ctx.lineTo(a,b)
    ctx.strokeStyle='#fff1d0';ctx.lineWidth=2.8;ctx.stroke();ctx.strokeStyle='#674629';ctx.lineWidth=1;ctx.stroke()
   }
   if(chosen){ctx.fillStyle='#163f3c';ctx.fillRect(...r);ctx.lineWidth=1;ctx.strokeStyle='#f3d196';ctx.strokeRect(...r)}
   textAt(u,v,title,f,chosen?'#fff8db':tone,chosen?null:'#fff0d2')
   exileHits.push({x:r[0],y:r[1],w,h,act,name:p.n});break
  }
 }
 let background=near?[[35.068,31.69,'犹 大 山 地','Judean Hills'],[35.416,31.729,'犹 大 旷 野','Judean Desert'],[35.516,31.84,'约 但 河','Jordan',1.53],[35.49,31.6,'盐 海','Salt Sea',1.5],[35.063,31.952,'便 雅 悯','Benjamin']]:[
  [39.59,32.54,'阿 拉 伯 旷 野','Arabian Desert'],[40.95,34.52,'幼发拉底河','Euphrates'],[44.77,34.21,'底格里斯河','Tigris'],[45.27,31.31,'巴比伦尼亚','Babylonia'],[48.72,35.52,'玛 代','Media'],[48.54,31.53,'以 拦','Elam'],[33.47,34.16,'地 中 海','Mediterranean',.1],[43.11,36.32,'尼尼微','Nineveh'],[36.69,33.45,'大马色','Damascus'],[46.41,34.91,'扎 格 罗 斯 山','Zagros',.78]]
 for(let [lon,lat,n,eng,angle] of background){
  let [x,y]=screen([lon,lat]),title=en?eng:n,f=small?11:14
  ctx.font='bold '+f+'px Georgia,SimSun,serif'
  let w=ctx.measureText(title).width+7,h=f+7
  if(angle>1)[w,h]=[h,w]
  let r=[x-w/2,y-h/2,w,h]
  if(!free(r))continue
  blocked.push(r)
  textAt(x,y,title,f,angle&&angle!==.78?'#fff9dd':'#765733',angle&&angle!==.78?'#38666f':'#ffedcd',angle||0)
 }
 if(!small){
  compass(W-50,65,26)
  let rect=[23,86,186,94]
  if(W>710&&free(rect)){
   ctx.fillStyle='#123f3de0';ctx.fillRect(...rect);ctx.lineWidth=1;ctx.strokeStyle='#e6c78e';ctx.strokeRect(27,90,178,86)
   if(compare){
    textAt(116,108,'三次归回 · 路线示意',15,'#ffe5b3',null)
    for(let [y,hue,legend] of [[133,'#8fe5c7','首批与以斯拉'],[156,'#e8b8ef','尼希米']]){
     ctx.beginPath();ctx.setLineDash(y===133?[]:[5,3]);ctx.strokeStyle=hue;ctx.lineWidth=2.5
     ctx.moveTo(46,y);ctx.lineTo(79,y);ctx.stroke()
     textAt(139,y,legend,14,'#fff6d8',null)
    }
   }else{
    let sub=near?'犹大诸城':t.phase===0?'巴比伦时期':'波斯时期'
    let line=near?focus:t.year?'约前 '+t.year+' 年':t.tag
    textAt(116,115,sub,14,'#ead09a',null);textAt(116,148,line,20,'#fff5d6',null)
   }
  }
 }
 ctx.restore()
}

const exilePhases=['流亡','归回建殿','书珊','以斯拉','尼希米']
const exileViews={world:'近东全图',judah:'犹大诸城',compare:'归回对照'}
function leaveExile(){
 if(exileIndex<0)return
 exileIndex=-1;exileView='world';exileTown=-1;exileHits=[]
 by('tools').classList.toggle('exileMode',false)
}
function exileLegend(t){
 const item=(text,hue)=>'<b style="color:'+hue+'">'+text+'</b>'
 if(exileView==='judah')return item('● 参与修墙','#80452c')+item('● 名单所列','#215c62')+'<span>○ 候选址</span>'
 if(exileView==='compare')return item('━ 首批与以斯拉','#146758')+item('┄ 尼希米','#744470')+'<span>线路示意</span>'
 let line=t.path?item((t.path==='out'?'┄ ':'━ ')+exilePaths[t.path],exileColors[t.path]):''
 return line+(realmOn?item(t.phase===0?'巴比伦腹地':'波斯治下的中心城市',t.phase===0?'#984625':'#345674'):'')+(t.phase===0||t.phase===3?'<span>○ 位置未定</span>':'')+(t.path?'<span>路线示意</span>':'')
}
function exileTowns(){
 return '<div class="returnTowns">'+returnTowns.map((a,j)=>'<button class="'+(exileTown===j?'chosen':'')+'" onclick="openExile('+exileIndex+',\'judah\','+j+')">'+a.n+'</button>').join('')+'</div>'
}
function exileCompareCard(){
 let list=[['first','首批归回','巴比伦','设巴萨带回器皿，所罗巴伯和耶书亚等人带领归回的会众筑坛、建殿。'],['ezra','以斯拉','巴比伦','队伍在亚哈瓦河边聚集。以斯拉带着金银、器皿和王的谕旨上去。'],['nehemiah','尼希米','书珊','得知故土的消息以后，尼希米请求王准许他回去修造城墙。']]
 return '<div class="brass">三次归回　/　行程对照</div><h1>谁从哪里启程？</h1><p>三次行程都以耶路撒冷为目的地。前两次从巴比伦出发，尼希米则从书珊动身。</p>'+list.map(([key,name,origin,desc])=>{
  let j=exileKeys[key],a=exileEvents[j]
  return '<button class="chapter returnWave" style="border-left:4px solid '+(key==='nehemiah'?exileColors.nehemiah:exileColors.first)+'" onclick="openExile('+j+')"><small>约前 '+a.year+' 年　·　'+a.r[0]+'</small><span><b>'+name+'</b>　'+origin+' → 耶路撒冷</span><span>'+desc+' ↗</span></button>'
 }).join('')+'<p class="muted">前两次共用一条示意线。尼希米的路线略为错开，方便比较出发地。沿河西行是地理推测，经文没有完整的沿途站名。这三次行程也没有涵盖所有归回者。</p>'
}
function exileStory(t){
 let j=exileIndex
 let top='<div class="exileHead"><span class="brass">'+pad(j+1)+' / '+exileEvents.length+'　·　'+exilePhases[t.phase]+'</span><button onclick="changeExileView(\'compare\')">三次归回</button></div>'
 let back='<button class="nextChapter" onclick="openExile('+j+')">‹ 返回本段　'+t.tag+' · '+t.n+'</button>'
 if(exileView==='compare')return back+exileCompareCard()
 if(exileTown>=0){
  let a=returnTowns[exileTown],link=({'耶利哥':"openRoute(3,3)",'基遍':"openRoute(3,6)",'伯利恒':"enterReign(0,13)",'耶路撒冷':"enterReign(3,1)"})[a.n]
  return back+'<div class="brass">犹大诸城　·　经文对读</div><h1>'+a.n+'</h1><small>'+a.en+'</small><h2>'+a.title+'</h2><p>'+a.note+'</p>'+exileTowns()+(link?'<button class="nextChapter" onclick="'+link+'">回看较早的'+a.n+' ↗</button>':'')+compareScripture(a)
 }
 if(exileView==='judah'&&t.n!=='耶路撒冷')return back+'<div class="brass">归回者的家乡　/　修造城墙的百姓</div><h1>犹大诸城</h1><p>点城名，对读《以斯拉记》第二章与《尼希米记》第三、七章。褐色标记表示经文提到当地人参与修墙。</p>'+exileTowns()+compareScripture(exileEvents[exileKeys.wall])
 let cross=''
 if(j===0)cross+='<button class="nextChapter" onclick="showSplit(586)">‹ 对读南国灭亡　王下 25 章</button>'
 if(t.key==='chebar')cross+='<button class="nextChapter" onclick="showSplit(597)">回读约雅斤被掳　前 597 年 ↗</button>'
 if(t.key==='first'||t.key==='wall')cross+='<button class="nextChapter" onclick="changeExileView(\'judah\')">归回名单与修墙诸城 ↗</button>'
 if(j===exileEvents.length-1)cross+='<button class="nextChapter" onclick="openBetween()">接读两约之间 · 波斯治下的犹大 ↗</button>'
 let places=exileEvents.map((a,k)=>a.n===t.n&&k!==j?'<button onclick="openExile('+k+')">'+pad(k+1)+' '+a.tag+'</button>':'').join('')
 let note='<details class="dateHelp"><summary>纪年与地图说明</summary><p>按经文与历史年表选取约年。以斯拉和尼希米的年次按亚达薛西一世换算。以斯帖的年代依亚哈随鲁为薛西斯一世的常用定年。未能确定的日期另注。图示色块表示相关地域，箭头只示迁徙方向。</p><button onclick="halt();by(\'help\').showModal()">参考资料</button></details>'
 return top+'<div class="returnDate">'+t.when+'</div><h1>'+t.title+'</h1><div class="returnBy">'+t.n+'　·　'+t.person+'</div><p>'+t.note+'</p>'+cross+(exileView==='judah'?exileTowns():'')+compareScripture(t)+(places?'<details><summary>同地记载 · '+t.n+'</summary><div class="returnTowns">'+places+'</div></details>':'')+note
}
function openExile(j=0,view='',city=-1,auto=false){
 if(!Number.isInteger(j)||!exileEvents[j]||!Number.isInteger(city)||city< -1||city>=returnTowns.length||city>=0&&view!=='judah')return
 if(!auto)halt()
 let t=exileEvents[j],prev=exileView,enter=exileIndex<0
 view=view||(t.close?'judah':'world')
 if(!Object.hasOwn(exileViews,view))return
 if(finder.open)finder.close()
 if(enter)leaveReign()
 wide=false;estate=-1;exileIndex=j;exileView=view;exileTown=city
 by('tools').classList.toggle('landMode',false);by('tools').classList.toggle('exileMode',true)
 by('drift').hidden=true;by('stage').value='exile'
 document.querySelectorAll('#exileViews button').forEach(b=>b.setAttribute('aria-pressed',String(b.value===view)))
 by('key').innerHTML=exileLegend(t)
 let card=by('card')
 card.innerHTML=exileStory(t);card.scrollTop=0
 let hash='#exile-'+t.key+'-'+view+(city<0?'':'-'+(city+1))
 if(location.hash!==hash)try{history.replaceState(null,'',hash)}catch{}
 document.title=(city>=0?returnTowns[city].n:view==='compare'?'三次归回':t.title)+' · 被掳与归回 · 应许之地 The Land'
 timeStrip(exileEvents.map((a,k)=>'<button class="period '+(j===k?'here':'')+'" style="--c:'+['#a44b2c','#146758','#744470','#33638b','#906327'][a.phase]+'" title="'+a.when+' · '+a.title+'" onclick="openExile('+k+')">'+pad(k+1)+' '+a.tag+'</button>').join(''),j)
 syncHistory()
 if(enter||view!==prev||historyMode||auto)exileFit()
 else{
  let [x,y]=screen(view==='judah'?(returnTowns[city]?.loc||exileSites['耶路撒冷']):exileSites[t.n])
  if(x<36||x>W-36||y<54||y>H-60)exileFit()
  else draw()
 }
}
function changeExileView(v){openExile(exileIndex,v)}
function exileHash(){
 let m=location.hash.match(/^#exile-([a-z]+)(?:-(world|judah|compare)(?:-([1-9]\d*))?)?$/)
 if(!m||!Object.hasOwn(exileKeys,m[1])||m[3]&&(m[2]!=='judah'||!returnTowns[+m[3]-1]))return false
 openExile(exileKeys[m[1]],m[2],m[3]?+m[3]-1:-1)
 return true
}
function playExile(){
 if(exileIndex===exileEvents.length-1)openExile(0)
 else if(exileTown>=0||exileView==='compare')openExile(exileIndex)
 timer=setInterval(()=>{
  if(exileIndex<0)return halt()
  openExile(exileIndex+1,'',-1,true)
  if(exileIndex===exileEvents.length-1)halt()
 },8600)
 by('play').textContent='暂停'
}

// 同一组经纬度绘出各历史切片。所有版图只描述相关地区，省界与飞地从略。
let betweenIndex=-1,betweenNear=false,betweenCompare=false,betweenHits=[]
const betweenSites={
 '耶路撒冷':divPlaces['耶路撒冷'],'推罗':divPlaces['推罗'],'撒玛利亚':divPlaces['撒玛利亚'],'迦萨':divPlaces['迦萨'],
 '伯利恒':[35.206,31.705,'Bethlehem'],'亚历山大城':[29.91,31.2,'Alexandria'],'叙利亚的安提阿':[36.16,36.2,'Antioch'],
 '帕尼翁':[35.695,33.249,'Panion'],'摩丁':[35.002,31.93,'Modein?'],'约帕':[34.751,32.055,'Joppa'],
 '海滨的该撒利亚':[34.89,32.50,'Caesarea'],'耶利哥':[35.444,31.871,'Jericho'],'希伯仑':[35.105,31.53,'Hebron'],
 '大马色':divPlaces['大马色'],'加利利海':[35.585,32.816,'Sea of Galilee']
}
const eraLabels=['波斯后期','亚历山大','托勒密','塞琉古','马加比起义','哈斯蒙王朝','罗马介入','大希律']
const eraTones=['#526689','#855b9b','#b26a21','#31658a','#8d4141','#166e5e','#a44838','#7c486e','#986123']
const medKey=Object.fromEntries(betweenEvents.map((t,j)=>[t.key,j]))
const medPolys=(()=>{
 let n=[[35.10,32.96],[35.25,33.06],[35.42,33.086],[35.61,33.21],[35.765,33.29]]
 let g=[[34.949,32.706],[35.106,32.636],[35.23,32.566],[35.39,32.52],[35.57,32.515]]
 let s=[[34.97,32.12],[35.09,32.079],[35.2,32.115],[35.341,32.04],[35.51,31.991]]
 let j=[[34.876,31.536],[35.01,31.476],[35.169,31.447],[35.395,31.474]]
 let w=[[34.97,32.12],[34.879,32.005],[34.928,31.91],[34.849,31.798],[34.905,31.665],[34.876,31.536]]
 let upper=[[35.765,33.29],[35.687,33.053],[35.539,32.91],[35.506,32.78],[35.57,32.515]]
 let lower=[[35.57,32.515],[35.552,32.371],[35.535,32.197],[35.51,31.991]]
 let jriver=[[35.51,31.991],[35.52,31.87],[35.49,31.76],[35.443,31.68],[35.395,31.474]]
 let pied=[[34.97,32.12],[34.987,32.303],[35.034,32.477],[34.949,32.706]]
 let littoral=[[34.749,32.066],[34.826,32.273],[34.872,32.464],[34.949,32.706]]
 let bend=[[35.766,32.49],[35.865,32.211],[35.832,31.949],[35.835,31.764],[35.654,31.49]]
 let rev=a=>a.slice().reverse()
 return {
  delta:[[29.86,31.19],[30.36,31.442],[31.15,31.456],[31.77,31.514],[32.33,31.24],[32.16,30.86],[31.708,30.31],[31.322,29.67],[30.95,29.71],[30.85,30.136],[30.37,30.68],[29.89,30.795]],
  syria:[...n,[36.165,33.45],[36.68,33.272],[36.859,33.851],[36.79,34.66],[37.313,35.41],[37.58,36.18],[37.054,36.71],[36.411,36.866],[36.22,36.585],[35.84,36.307],[35.93,36.12],[35.876,35.87],[35.789,35.52],[35.957,35.2],[35.934,34.759],[35.99,34.5],[35.673,34.124],[35.488,33.89],[35.293,33.467],[35.17,33.26]],
  galilee:[...n,...upper.slice(1),...rev(g).slice(1),[34.993,32.82],[35.075,32.90]],
  samaria:[...g,...lower.slice(1),...rev(s).slice(1),...pied.slice(1)],
  judea:[...s,...jriver.slice(1),...rev(j).slice(1),...rev(w).slice(1)],
  idumea:[...j,[35.369,31.29],[35.15,31.093],[34.956,31.017],[34.687,31.149],[34.599,31.315],[34.728,31.493]],
  sharon:[...littoral,...rev(pied).slice(1),[34.76,32.123]],
  joppa:[[34.746,32.064],[34.76,32.123],[34.97,32.12],[34.879,32.005],[34.928,31.91],[34.834,31.871],[34.72,31.999]],
  coast:[[34.72,31.999],[34.834,31.871],...w.slice(2),[34.728,31.493],[34.599,31.315],[34.377,31.433],[34.46,31.548],[34.569,31.598],[34.632,31.717],[34.591,31.79]],
  perea:[[35.654,31.49],[35.593,31.626],[35.564,31.803],...rev(lower),[35.766,32.49],...bend.slice(1)],
  golan:[[35.765,33.29],[36.01,33.223],[36.23,32.88],[36.072,32.64],[35.917,32.565],[35.665,32.661],[35.645,32.866],[35.687,33.053]]
 }
})()
function betweenAreas(t){
 let p=t.phase,sy=p<2?p:p<6?3:6,eg=p<2?p:p<6?2:null,base=p<3?p:p<6?3:6
 let regions={syria:sy,delta:eg}
 for(let name of ['samaria','galilee','judea','idumea','sharon','joppa','coast','perea','golan'])regions[name]=base
 if(p===4)return regions
 if(p===5){
  for(let name of ['judea','joppa'])regions[name]=5
  if(t.year<=104)regions.idumea=regions.samaria=5
  if(t.year<=76)regions.sharon=regions.coast=regions.perea=regions.galilee=5
 }else if(p>=6){
  for(let name of ['judea','idumea','perea','galilee'])regions[name]=p===6?8:7
  if(p===7&&t.year!==37)for(let name of ['samaria','sharon','joppa','golan'])regions[name]=7
 }
 return regions
}
function periodFocus(t){
 if(t.key==='gospel')return [[35.227,31.765],'圣城周边']
 if(t.n==='亚历山大城')return [[30.57,31.05],'三角洲近景']
 if(t.n==='叙利亚的安提阿')return [[36.2,35.93],'叙利亚近景']
 return [[35.33,32.18],'犹太近景']
}
function betweenFit(animate=true){
 let t=betweenEvents[betweenIndex],tight=betweenNear&&t.key==='gospel'
 let z=betweenNear?(tight?Math.min(4.8,(W-36)/130,(H-90)/96):Math.min((W-48)/530,(H-104)/540)):Math.min((W-60)/1640,(H-112)/1450)
 camera(...geoXY(betweenNear?periodFocus(t)[0]:[33.49,33.68]),Math.max(.11,z),animate)
}
function betweenHit(x,y){return betweenHits.find(a=>Math.abs(a.x-x)<a.w/2&&Math.abs(a.y-y)<a.h/2)}
function paintKingdoms(t){
 let areas=betweenAreas(t)
 ctx.save()
 for(let [key,id] of Object.entries(areas)){
  if(id===null)continue
  let pts=medPolys[key].map(screen)
  if(pts.every(a=>a[0]<0)||pts.every(a=>a[0]>W)||pts.every(a=>a[1]<0)||pts.every(a=>a[1]>H))continue
  shape(pts);ctx.fillStyle=eraTones[id]+(key==='syria'||key==='delta'?'6a':id===6?'58':'89');ctx.fill()
  ctx.strokeStyle='#f6e5b572';ctx.lineWidth=.95;ctx.stroke()
 }
 if(t.phase===4)areaFill([[34.95,31.968],[35.1,32.02],[35.31,31.85],[35.276,31.698],[35.07,31.768],[34.98,31.85]],eraTones[4],'65',true)
 if(k>.55)lake()
 ctx.restore()
}
function betweenDraw(){
 betweenHits=[]
 const t=betweenEvents[betweenIndex],small=W<610||H<440
 let cut=W*Number(by('periodWipe').value)/100
 ctx.save()
 if(betweenCompare){
  for(let left of [true,false]){
   ctx.save();ctx.beginPath();ctx.rect(left?0:cut,0,left?cut:W-cut,H);ctx.clip()
   paintKingdoms(left?betweenEvents[priorPeriod(betweenIndex)]:t);ctx.restore()
  }
  ctx.fillStyle='#123e3bd9';ctx.fillRect(cut-2,0,4,H);ctx.fillStyle='#fff0c8';ctx.fillRect(cut-.75,0,1.5,H)
 }else if(realmOn)paintKingdoms(t)
 let used=mapExclusions([[0,0,small?285:426,small?41:63],[0,H-(small?48:61),Math.min(W-55,small?300:525),62],[W-60,H-170,60,170]])
 if(betweenCompare)used.push([0,0,W,small?79:100])
 if(!small)used.push([W-98,0,98,108])
 let free=([x,y,w,h])=>x>2&&x+w<W-2&&y>2&&y+h<H-2&&!used.some(([u,v,a,b])=>x<u+a&&x+w>u&&y<v+b&&y+h>v)
 let dots=[]
 let cityKeys={'推罗':'tyre','亚历山大城':t.phase>=2?'lxx':'alexandria','叙利亚的安提阿':'antioch','耶路撒冷':t.phase===0?'yehud':t.phase<3?'ptolemy':t.phase<=5?'dedicate':t.phase===6?'pompey':'temple','约帕':'simon','撒玛利亚':'hyrcanus','迦萨':'jannaeus','帕尼翁':'panion','摩丁':'modein','海滨的该撒利亚':'harbour','伯利恒':'gospel'}
 function pin(n){
  let p=betweenSites[n],[x,y]=screen(p),chosen=n===t.n
  if(x<0||x>W||y<0||y>H||dots.some(q=>Math.hypot(q.x-x,q.y-y)<(q.chosen?20:11)))return
  let rad=chosen?10:cityKeys[n]?4.7:3
  if(!chosen&&!free([x-rad,y-rad,rad*2,rad*2]))return
  let title=en?p[2]:n==='叙利亚的安提阿'?'安提阿':n==='海滨的该撒利亚'?'该撒利亚':n
  if(n==='摩丁'&&!en)title+=' ?'
  let go=cityKeys[n]?()=>chosen?toggleBetweenZoom():openBetween(medKey[cityKeys[n]]):null
  dots.push({x,y,chosen,rad,title,go,n})
  used.push([x-rad-2,y-rad-2,rad*2+4,rad*2+4])
  if(go)betweenHits.push({x,y,w:rad*2+9,h:rad*2+9,act:go,n})
 }
 pin(t.n)
 for(let n of ['耶路撒冷',...(betweenIndex>=4?['叙利亚的安提阿']:[]),...(betweenIndex>=2?['亚历山大城']:[]),'帕尼翁','推罗','约帕',...(betweenIndex>=14?['海滨的该撒利亚']:[]),'迦萨','撒玛利亚',...(t.phase>=4?['摩丁']:[]),'伯利恒','耶利哥','大马色','希伯仑'])pin(n)
 for(let p of dots){
  let {x,y,chosen,rad,title,go,n}=p
  if(chosen)dot(x,y,rad+4,'#fff4bcaa','#8d4a21',1.5)
  dot(x,y,rad,n==='摩丁'?'#fff6da':chosen?eraTones[t.phase]:go?'#163f3b':'#704a2b',n==='摩丁'?'#753c20':'#fff6db',1.6)
  if(chosen)dot(x,y,3.8,'#fff0bf','#75391d',1)
  let f=small?(chosen?13:11):chosen?17:go?14:12
  ctx.font='bold '+f+'px Georgia,SimSun,serif'
  let w=ctx.measureText(title).width+(chosen?16:6),h=f+(chosen?12:7)
  let sign=x<W*.49?-1:1
  place:for(let row of [0,-1,1,-2,2,-3,3]){
   for(let d of [sign,-sign,0]){
    if(!d&&!row)continue
    let u=x+d*(w/2+rad+6),v=y+row*(h+2),r=[u-w/2,v-h/2,w,h]
    if(!free(r))continue
    if(row){
     let a=u-d*(w*.42),b=v-Math.sign(row)*(h*.4),ang=Math.atan2(b-y,a-x)
     ctx.beginPath();ctx.moveTo(x+Math.cos(ang)*(rad+1),y+Math.sin(ang)*(rad+1));ctx.lineTo(a,b);ctx.lineWidth=2.6;ctx.strokeStyle='#fff3ddda';ctx.stroke();ctx.strokeStyle='#533524';ctx.lineWidth=.85;ctx.stroke()
    }
    if(chosen){ctx.fillStyle='#163f3b';ctx.fillRect(...r);ctx.lineWidth=1;ctx.strokeStyle='#ffe4b0';ctx.strokeRect(...r)}
    textAt(u,v,title,f,chosen?'#fff4d6':go?'#153d37':'#634326',chosen?null:'#fff2d4')
    used.push(r);if(go)betweenHits.push({x:u,y:v,w,h,act:go,n})
    break place
   }
  }
 }
 if(!small&&!betweenCompare&&W>720){
  let rect=[22,82,180,92]
  if(free(rect)){
   ctx.fillStyle='#123f3de0';ctx.fillRect(...rect);ctx.lineWidth=1;ctx.strokeStyle='#e6c78e';ctx.strokeRect(26,86,172,84)
   textAt(112,111,t.year?'约 公 元 前 '+t.year+' 年':t.tag,14,'#efcf94',null)
   textAt(112,144,eraLabels[t.phase],20,'#fff7db',null)
   used.push(rect)
  }
 }
 let labels=[[32.1,33.54,'地　中　海','Mediterranean',1],[31.12,30.68,'埃　及','Egypt'],[36.51,35.16,'叙 利 亚','Syria'],[36.45,31.54,'阿拉伯旷野','Arabian Desert'],[34.28,32.35,'地 中 海','Mediterranean',1],[35.35,32.77,'加利利','Galilee'],[35.17,32.36,'撒玛利亚山地','Samaria'],[35.15,31.655,'犹　太','Judea'],[35.028,31.233,'以土买','Idumea'],[35.718,32.109,'比利亚','Perea'],[35.476,31.432,'盐 海','Salt Sea',1,1.52],[35.576,32.819,'加利利海','Sea of Galilee',1,1.5]]
 if(k>.6)labels.push([30.17,31.77,'地 中 海','Mediterranean',1],[31.19,30.17,'尼罗河三角洲','Nile Delta'],[35.31,35.59,'地 中 海','Mediterranean',1],[36.72,36.44,'叙利亚北部','Northern Syria'])
 for(let [lon,lat,cn,eng,water,rot] of labels){
  if((k<.65&&lon>34&&lon<36)||(lon===34.28&&k<.65)||((cn==='比利亚'||cn==='犹　太')&&t.phase===0))continue
  let [x,y]=screen([lon,lat]),title=en?eng:cn,f=small?11:lon<33||lat>34?17:14
  ctx.font='bold '+f+'px Georgia,SimSun,serif'
  let w=ctx.measureText(title).width+7,h=f+7
  if(rot)[w,h]=[h,w]
  let r=[x-w/2,y-h/2,w,h]
  if(!free(r))continue
  used.push(r);textAt(x,y,title,f,water?'#fff7d8':'#623d22',water?'#245e69a0':'#fff1d0',rot||0)
 }
 if(!small)compass(W-50,65,26)
 ctx.restore()
}

// 历史资料有独立出处。只有存在对读段落时才调用和合本经文组件。
function leaveBetween(){
 if(betweenIndex<0)return
 betweenIndex=-1;betweenHits=[];betweenCompare=false;betweenNear=false
 by('tools').classList.toggle('betweenMode',false)
 by('periodCompare').hidden=true
}
function priorPeriod(j){return [0,0,0,1,1,1,3,6,6,8,9,10,11,12,13,13,13][j]}
function briefPeriod(t){return t.year?'前 '+t.year+' 年':t.key==='yehud'?'波斯后期':t.tag}
function betweenLegend(t){
 if(!realmOn&&!betweenCompare)return '点选城邑查看历史背景'
 let areas=betweenAreas(t),ids=[...new Set(Object.values(areas).filter(n=>n!==null))]
 if(t.phase===4)ids.push(4)
 let key=id=>'<b><span class="swatch" style="background:'+eraTones[id]+'"></span>'+(['波斯','马其顿','托勒密','塞琉古','起义地区','哈斯蒙','罗马势力','希律王国','罗马治下犹太地区'][id])+'</b>'
 if(betweenCompare){
  let a=betweenEvents[priorPeriod(betweenIndex)]
  ids=[...new Set([...Object.values(betweenAreas(a)).filter(n=>n!==null),...(a.phase===4?[4]:[]),...ids])]
 }
 return ids.map(key).join('')+'<span>范围示意</span>'
}
function nearWipe(x){return betweenCompare&&Math.abs(x-W*by('periodWipe').value/100)<12}
function drawWipe(x){
 if(Number.isFinite(x))by('periodWipe').value=Math.max(0,Math.min(100,Math.round(x/W*100)))
 let v=Number(by('periodWipe').value)
 by('periodWipe').setAttribute('aria-valuetext','左图 '+v+'%，右图 '+(100-v)+'%')
 draw()
}
function updateWipe(){
 let t=betweenEvents[betweenIndex],a=betweenEvents[priorPeriod(betweenIndex)]
 by('periodCompare').hidden=!betweenCompare
 by('periodToggle').disabled=!betweenIndex
 by('periodToggle').textContent=betweenCompare?'退出对照':'前后对照'
 by('periodToggle').setAttribute('aria-pressed',String(betweenCompare))
 let caption=b=>b.key==='yehud'?'前四世纪 · 波斯后期':briefPeriod(b)+' · '+eraLabels[b.phase]
 by('periodBefore').textContent=caption(a)
 by('periodAfter').textContent=caption(t)
 by('key').innerHTML=betweenLegend(t)
}
function togglePeriodCompare(){
 if(betweenIndex<=0)return
 halt();betweenCompare=!betweenCompare
 if(betweenCompare)realmOn=true
 syncLayerLegend()
 by('periodWipe').value=50
 updateWipe();drawWipe()
}
function toggleBetweenZoom(){
 halt()
 openBetween(betweenIndex,!betweenNear,false,betweenCompare)
}
function betweenCard(t,j){
 let x='<div class="exileHead"><span class="brass">两约之间　'+pad(j+1)+' / '+betweenEvents.length+'</span><button onclick="by(\'periodBook\').showModal();halt()">事件目录</button></div>'
 x+='<div class="returnDate">'+t.when+'</div><h1>'+t.title+'</h1><div class="returnBy">'+t.n+'　·　'+eraLabels[t.phase]+'</div>'
 x+='<div class="periodNote"><b>'+(t.key==='gospel'?'福音书衔接':'历史背景')+'</b><p>'+t.note+'</p></div><p class="periodLook">'+t.look+'</p>'
 if(j===0)x+='<button class="nextChapter" onclick="openExile(exileKeys.again)">‹ 回读尼希米再访耶路撒冷</button>'
 if(t.key==='dedicate'||t.key==='temple'){
  x+='<div class="templeSteps"><b>同一座城，三次工程</b><div><button onclick="openExile(exileKeys.temple)">归回建殿</button><button onclick="openBetween(medKey.dedicate)">重献祭坛</button><button onclick="openBetween(medKey.temple)">希律扩建</button></div></div>'
 }
 if(t.key==='gospel')x+='<button class="nextChapter" onclick="openNT(0)">接读福音书 · 从圣殿到拿撒勒 →</button>'
 if(t.key==='antioch')x+='<button class="nextChapter" onclick="openRoute(2,0)">跳读使徒行传 · 安提阿差遣保罗 ↗</button>'
 if(t.r)x+='<section class="periodReading"><h2>经文对读</h2><p>'+t.reading+'</p>'+passage(t.r)+(t.more.length?'<details><summary>继续对读　'+t.more.map(a=>a[0]).join(' · ')+'</summary>'+t.more.map(passage).join('')+'</details>':'')+'</section>'
 x+='<section class="periodSources"><b>历史与地图参考</b>'+t.sources.map(s=>'<a href="'+betweenSources[s][1]+'" rel="noopener" target="_blank">'+betweenSources[s][0]+' ↗</a>').join('')+'</section>'
 return x+'<details class="dateHelp"><summary>怎样读这段地图</summary><p>时间轴取代表性年代。色块概括与犹太相关的主要区域，各帝国的其余疆域、属邦与城邑例外从略。部分地名使用读者熟悉的后世名称。选择「前后对照」后，左右拖动分界线，比较同一地点前后的归属。</p><p>历史说明参照学术资料和古代文献，和合本经文另列作对读。对读中的同名地点或节日可帮助理解背景，不能据此为历史事件定年。</p></details>'
}
function periodBookInit(){
 by('periodBook').innerHTML='<div class="row"><h2>两约之间</h2><button onclick="by(\'periodBook\').close()">关闭 ×</button></div><div class="monarchList">'+betweenEvents.map((a,n)=>'<button class="periodItem" style="--era:'+eraTones[a.phase]+'" onclick="openBetween('+n+')"><small>'+briefPeriod(a)+'</small><b>'+a.title+'</b><span>'+a.n+'</span></button>').join('')+'</div>'
}
function openBetween(j=0,near,auto=false,compare=false){
 let t=betweenEvents[j]
 if(!Number.isInteger(j)||!t)return
 if(!auto)halt()
 if(finder.open)finder.close()
 if(by('periodBook').open)by('periodBook').close()
 let enter=betweenIndex<0,prev=betweenIndex,wasNear=betweenNear
 if(enter)leaveReign()
 wide=false;estate=-1;betweenIndex=j
 betweenNear=near??(movingTime?k>.65:(j===0||t.phase>=4))
 betweenCompare=!!(j&&compare)
 if(betweenCompare)realmOn=true
 by('tools').classList.toggle('landMode',false)
 by('tools').classList.toggle('betweenMode',true)
 by('drift').hidden=true;by('stage').value='between'
 by('periodZoom').textContent=betweenNear?'东地中海':periodFocus(t)[1]
 document.querySelectorAll('.periodItem').forEach((b,n)=>b.classList.toggle('picked',j===n))
 by('card').innerHTML=betweenCard(t,j);by('card').scrollTop=0
 let hash='#between-'+t.key+(betweenNear?'-near':'-sea')
 if(location.hash!==hash)try{history.replaceState(null,'',hash)}catch{}
 document.title=t.title+' · 两约之间 · 应许之地 The Land'
 timeStrip(betweenEvents.map((a,n)=>'<button class="period '+(j===n?'here':'')+'" style="--c:'+eraTones[a.phase]+'" title="'+a.when+' · '+a.title+'" onclick="openBetween('+n+')">'+(a.year?'前'+a.year+' ':'')+a.tag+'</button>').join(''),j)
 syncHistory();updateWipe()
 let [u,v]=screen(betweenSites[t.n])
 if(enter||wasNear!==betweenNear||prev===j||j===medKey.gospel||prev===medKey.gospel||u<30||u>W-40||v<62||v>H-54)betweenFit()
 else draw()
}
function betweenHash(){
 let m=location.hash.match(/^#between-([a-z]+)(?:-(near|sea))?$/)
 if(!m||!Object.hasOwn(medKey,m[1]))return false
 openBetween(medKey[m[1]],m[2]?m[2]==='near':undefined);return true
}
function playBetween(){
 if(betweenIndex===betweenEvents.length-1)openBetween(0)
 timer=setInterval(()=>{
  if(betweenIndex<0)return halt()
  let next=betweenIndex+1
  if(holdScale)timelineMove(()=>openBetween(next,undefined,true))
  else openBetween(next,undefined,true)
  if(betweenIndex===betweenEvents.length-1)halt()
 },8200)
 by('play').textContent='暂停'
}
periodBookInit()

// 时间轴只负责选事件。拖动期间保留读者的缩放，在焦点离开留白区时才平移地图。
let movingTime=false,holdScale=false
function beginTimeline(){
 halt()
 cancelAnimationFrame(frame);cancelAnimationFrame(fadeFrame)
 switchFrom=-1
 holdScale=true
}
function timelineTarget(){
 if(wide)return null
 if(ntPart>=0)return ntTarget()
 if(betweenIndex>=0)return geoXY(betweenSites[betweenEvents[betweenIndex].n])
 if(exileIndex>=0)return geoXY(exileView==='judah'?returnTowns[Math.max(0,exileTown)].loc:exileSites[exileEvents[exileIndex].n])
 if(splitYear)return geoXY(divPlaces[divSite()])
 if(reign>=0)return geoXY(chronicles[reign][episode]?.loc||[[35.29,32.08],[35.232,31.852],[35.105,31.53],[35.23,31.778],[35.23,31.778]][reign])
 if(estate>=0)return geoXY(estate===0?[35.81,32.1]:[35.34,32.09])
 return follow?(point(current,i)||[835,360]):null
}
function panTimeline(){
 let pt=timelineTarget()
 if(pt){
  let [u,v]=project(pt)
  let padx=Math.min(.28*W,Math.max(82,W*.15)),pady=Math.min(.32*H,Math.max(75,H*.16))
  if(u<padx||u>W-padx)cx=pt[0]
  if(v<pady||v>H-pady)cy=pt[1]
 }
 view()
}
function timelineMove(change){
 const scale=k
 cancelAnimationFrame(frame);cancelAnimationFrame(fadeFrame)
 holdScale=true;movingTime=true;switchFrom=-1
 try{change()}finally{movingTime=false;k=scale}
 panTimeline()
}
function dragReign(n){timelineMove(()=>enterReign(n))}
function dragYear(v){timelineMove(()=>jumpDivYear(931-v))}

// 整个新约沿用全图的投影、缩放与命中坐标。
let ntPart=-1,ntRow=-1,ntCompare=false,ntHits=[]
const ntPaul=[2,3,4,5]
const ntKey=(p,j)=>p===2?'route2/'+j:'nt'+p+'/'+j
const ntEvent=()=>ntParts[ntPart].rows[ntRow]
const ntSite=n=>geoXY(ntPlaces[n])
function ntTarget(){
 let t=ntEvent()
 if(!t.sites.length)return null
 return ntSite(t.n)
}
function ntFit(animate=true){
 let t=ntEvent(),p=ntPart
 // 埃及单独展开，避免加利利事工的地图被西南方的一个点拉远。
 let focus=ntCompare?ntPaul:[p],coords=[]
 for(let part of focus)for(let a of ntParts[part].rows){
  if(p===0&&a.n==='埃及'&&t.n!=='埃及')continue
  coords.push(...a.sites.map(ntSite))
  if(a.path&&p!==0)coords.push(...a.path.map(geoXY))
 }
 // 初次行程的北界紧靠加拉太，留出邻近收信地的标注空间。
 if(p===2&&!ntCompare&&churchGroups[0].on)coords.push(ntSite('加拉太'),ntSite('歌罗西'))
 let xs=coords.map(a=>a[0]),ys=coords.map(a=>a[1])
 let x=Math.min(...xs),y=Math.min(...ys),w=Math.max(...xs)-x,h=Math.max(...ys)-y
 const compact=W<580,top=compact?60:78,bottom=compact?51:66,side=compact?54:74
 let z=Math.min(4,Math.max(85,W-side*2)/w,Math.max(60,H-top-bottom)/h)
 camera(x+w/2,y+h/2-(top-bottom)/(2*z),z,animate)
}
function ntHit(x,y){
 const hit=a=>Math.abs(x-a.x)<=a.w/2&&Math.abs(y-a.y)<=a.h/2
 return ntHits.find(a=>a.letter&&hit(a))||ntHits.find(hit)
}
function ntLine(path,color,width,dash,alpha,arrow){
 let a=path.map(geoXY),points=curve(a)
 ctx.save();ctx.globalAlpha=alpha
 stroke(points,'#fff5db',width+2.6)
 stroke(points,color,width,dash)
 let length=0
 for(let i=1;i<a.length;i++)length+=k*Math.hypot(a[i][0]-a[i-1][0],a[i][1]-a[i-1][1])
 if(arrow&&length>49){
  let m=Math.floor(points.length*.55),[x,y]=project(points[m]),[u,v]=project(points[m-1])
  ctx.translate(x,y);ctx.rotate(Math.atan2(y-v,x-u));ctx.beginPath()
  ctx.moveTo(6,0);ctx.lineTo(-5,-4.3);ctx.lineTo(-3,0);ctx.lineTo(-5,4.3);ctx.closePath()
  ctx.lineWidth=1.2;ctx.strokeStyle='#fff8df';ctx.stroke();ctx.fillStyle=color;ctx.fill()
 }
 ctx.restore()
}
function ntTracks(p,background=false,world=false){
 let part=ntParts[p]
 // 同城折返的路段不重复加重底色。当前一段最后绘制。
 function plot(a,j,now=false){
  if(!a.path)return
  if(p===0&&!world&&a.group!==ntEvent().group&&!now)return
  let dashed=(p===2&&j>=9)||p===5&&a.n==='米利大'||p===3&&a.n==='雅典'
  let opacity=world?.70:background?.48:now?1:j>ntRow?.54:.92
  ntLine(a.path,part.color,world?1.9:background?1.85:now?4.6:ntCompare?3.5:2.8,dashed?[6,5]:[],opacity,!background)
 }
 part.rows.forEach((a,j)=>{if(background||ntRow!==j)plot(a,j)})
 if(!background)plot(part.rows[ntRow],ntRow,true)
}
function ntWorldRoutes(){for(let p of [3,4,5])ntTracks(p,true,true)}
function ntWorldPins(used,free,small){
 for(let [p,n] of [[5,'罗马'],[5,'米利大'],[3,'雅典'],[4,'以弗所'],[3,'腓立比'],[5,'佳澳'],[0,'拿撒勒']]){
  let j=ntParts[p].rows.findIndex(t=>t.n===n),[x,y]=screen(ntPlaces[n]),col=ntParts[p].color
  if(!free(x-4,y-4,8,8))continue
  hits.push({u:x,v:y,nt:p,j});dot(x,y,small?3:4.3,col,'#fff7d2',1.5);used.push([x-5,y-5,10,10])
  let s=en?ntPlaces[n][2]:n,size=small?11:14
  ctx.font='bold '+size+'px Georgia,SimSun,serif'
  let w=ctx.measureText(s).width+8,h=size+6
  for(let [u,v] of [[x,y-18],[x,y+19],[x+w/2+8,y],[x-w/2-8,y]]){
   if(!free(u-w/2,v-h/2,w,h))continue
   textAt(u,v,s,size,col,'#fff4d7')
   hits.push({u,v,w,h,nt:p,j});used.push([u-w/2,v-h/2,w,h]);break
  }
 }
}
const ntRegions=[
 [35.23,32.85,'加 利 利','Galilee'],[35.23,32.32,'撒 玛 利 亚','Samaria'],[35.13,31.59,'犹 太','Judea'],[35.71,31.99,'比 利 亚','Perea'],
 [35.56,32.82,'加利利海','Sea of Galilee',1],[35.53,32.21,'约但河','Jordan',1,1.52],[35.49,31.46,'死海','Dead Sea',1,1.52],
 [34.53,32.7,'地 中 海','Mediterranean',1],[36.6,34.25,'叙 利 亚','Syria'],[35.85,32.68,'低 加 波 利','Decapolis'],
 [30.75,31.11,'埃 及','Egypt'],[33.23,35.04,'居比路','Cyprus'],[32.42,33.47,'地 中 海','Mediterranean',1],
 [23.63,38.97,'希 腊','Greece'],[25.38,38.92,'爱 琴 海','Aegean Sea',1],[25.04,35.2,'革哩底','Crete'],
 [27.9,38.35,'亚 西 亚','Asia'],[31.43,39.85,'小 亚 细 亚','Asia Minor'],[35.33,37.26,'基 利 家','Cilicia'],
 [23.19,41.45,'马 其 顿','Macedonia'],[14.06,37.66,'西西里','Sicily'],[14.95,41.11,'意 大 利','Italy'],
 [19,36.68,'地 中 海','Mediterranean Sea',1],[32.96,42.77,'黑 海','Black Sea',1],[31.4,36.95,'旁非利亚','Pamphylia'],
 [27.73,40.29,'每 西 亚','Mysia'],[29.76,38.5,'弗 吕 家','Phrygia']
]
function ntDraw(){
 ntHits=[]
 let p=ntPart,t=ntEvent(),part=ntParts[p],small=W<610||H<455
 if(realmOn&&(p===0||p===1)){
  for(let [region,c] of Object.entries({galilee:'#b26828',samaria:'#417c70',judea:'#91506b',perea:'#61609e'})){
   ctx.save();shape(medPolys[region].map(screen));ctx.fillStyle=c+'4a';ctx.fill();ctx.strokeStyle='#fff2cbab';ctx.lineWidth=.95;ctx.stroke();ctx.restore()
  }
 }
 if(k>.39)lake()
 if(ntCompare)for(let n of ntPaul)if(p!==n)ntTracks(n,true)
 ntTracks(p)
 const letters=ntPaul.includes(p)?churchPlaces():new Map()
 let targets=[],seen=new Set(),marks=[]
 let used=mapExclusions([[0,0,small?295:461,small?39:61],[0,H-(small?41:63),Math.min(W-46,small?294:485),65],[W-(small?38:62),H-(small?118:163),65,170]])
 if(!small)used.push([W-92,0,92,98])
 const clear=([x,y,w,h])=>x>2&&y>2&&x+w<W-2&&y+h<H-2&&!used.some(([a,b,c,d])=>x<a+c&&x+w>a&&y<b+d&&y+h>b)
 function add(b,j){
  for(let n of ntParts[b].rows[j].sites){
   if(seen.has(n))continue
   seen.add(n);targets.push([n,b,j])
  }
 }
 add(p,ntRow)
 for(let j of [ntRow-1,ntRow+1])if(part.rows[j])add(p,j)
 for(let j=0;j<part.rows.length;j++)if(part.rows[j].group===t.group)add(p,j)
 part.rows.forEach((a,j)=>add(p,j))
 if(ntCompare)for(let b of ntPaul)ntParts[b].rows.forEach((a,j)=>add(b,j))
 // 优先保留本节地点和收信地，密集区的书信另有目录。
 for(let [n,t] of letters)if(!seen.has(n)){
  const {g,i}=t.entries[0]
  targets.push([n,g.part,i])
 }
 targets.sort(([n,b,j],[m,c,l])=>Number(c===p&&l===ntRow)*4-Number(b===p&&j===ntRow)*4+Number(letters.has(m))-Number(letters.has(n)))
 for(let [n,b,j] of targets){
  let place=ntPlaces[n],[x,y]=screen(place),active=b===p&&j===ntRow,r=active?9:b>=6?6:small?3.8:5
  if(x<0||y<0||x>W||y>H||marks.some(m=>Math.hypot(x-m.x,y-m.y)<m.r+r+3))continue
  let rect=[x-r-2,y-r-2,2*r+4,2*r+4]
  if(!active&&!clear(rect))continue
  let color=ntParts[b].color,approx=place[3],cap=en?place[2]:n
  if(!active&&!en)cap=({'叙利亚的安提阿':'安提阿','约但河外的伯大尼':'河外伯大尼','彼西底的安提阿':'彼西底安提阿','高大岛背风处':'高大岛','提比哩亚海边':'提比哩亚海'})[n]||n
  let act=()=>{
   if(b>=6)return readChurch(n)
   if(!active)return openNT(b,j)
   let next=part.rows.findIndex((a,l)=>l>j&&a.sites.includes(n))
   if(next<0)next=part.rows.findIndex(a=>a.sites.includes(n))
   if(next!==j)openNT(p,next)
  }
  used.push(rect);marks.push({x,y,r,n,b,j,cap,active,approx,color,act})
  ntHits.push({x,y,w:Math.max(19,2*r+8),h:Math.max(19,2*r+8),n,b,j,act,letter:b>=6})
 }
 const major=new Set(['罗马','耶路撒冷','该撒利亚','以弗所','叙利亚的安提阿','米利大','哥林多','雅典','特罗亚','腓立比','大马色','伯利恒','迦百农','拿撒勒','每拉','撒拉米','路司得'])
 const labels=Math.round(Math.max(7,Math.min(24,W*H/26400))*(k>.9?2:k>.32?1.35:1))
 marks.sort((a,b)=>rank(b)-rank(a))
 function rank(m){return (m.active?1000:0)+(letters.has(m.n)?180:0)+(m.b===p?32:0)+(major.has(m.n)?18:0)+(m.b===p&&Math.abs(m.j-ntRow)===1?24:0)}
 let printed=0
 const badges=new Set()
 for(let {x,y,r,n,b,j,cap,active,approx,color,act} of marks){
  const letter=letters.get(n)
  if(active)dot(x,y,r+5,'#fff4c496',color,1.6)
  if(b>=6)letterDiamond(x,y,letter,r)
  else dot(x,y,r,approx?'#fff4d5':color,approx?color:'#fff6de',approx?2.3:1.7)
  if(active&&!approx)dot(x,y,3,'#ffecaa','#854616',.6)
  if(!active&&!letter&&(printed>=labels+(b!==p&&major.has(n)?4:0)||b!==p&&!major.has(n)&&k<.4))continue
  let size=active?(small?15:17):W<580?11:small?12:14
  ctx.font='bold '+size+'px Georgia,SimSun,serif'
  let badge=letter&&b<6?19:0
  let w=ctx.measureText(cap).width+(active?16:7)+badge,h=size+(active?10:6)
  let sign=x<W/2?1:-1,offset=r+(active?11:5)
  let options=[]
  for(let d of [0,-20,21,-39,41])for(let a of [sign,-sign])options.push([x+a*(w/2+offset),y+d,a])
  options.splice(2,0,[x,y-r-h/2-6,0],[x,y+r+h/2+6,0])
  if(active||letter)for(let d of [-55,56,-75,76])options.push([Math.min(W-6-w/2,Math.max(w/2+6,x)),y+d,0])
  for(let [u,v,side] of options){
   let rect=[u-w/2,v-h/2,w,h]
   if(!clear(rect))continue
   used.push(rect);printed++
   ctx.save();ctx.beginPath()
   let angle=Math.atan2(v-y,u-x)
   ctx.moveTo(x+(r+1)*Math.cos(angle),y+(r+1)*Math.sin(angle))
   ctx.lineTo(u-side*w*.45,v);ctx.lineWidth=1;ctx.strokeStyle='#594124aa';ctx.stroke()
   if(active){ctx.fillStyle=color;ctx.fillRect(...rect)}
   if(badge){
    badges.add(n)
    const bx=u-w/2+11
    letterDiamond(bx,v,letter,6)
    ntHits.push({x:bx,y:v,w:22,h:Math.max(h,24),n,b:letter.entries[0].g.part,j:letter.entries[0].i,letter:true,act:()=>readChurch(n)})
   }
   textAt(u+badge/2,v,cap,size,active?'#fff9e8':b>=6?letter.ink:'#173b39',active?null:'#fff3d3')
   ctx.restore();ntHits.push({x:u+badge/2,y:v,w:w-badge,h,act,n,b,j});break
  }
 }
 for(let {x,y,n,b,r} of marks){
  if(b>=6||!letters.has(n)||badges.has(n))continue
  for(let [dx,dy] of [[1,-1],[-1,-1],[1,1],[-1,1]]){
   const u=x+dx*(r+9),v=y+dy*(r+9),box=[u-7,v-7,14,14]
   if(!clear(box))continue
   letterDiamond(u,v,letters.get(n),6);used.push(box)
   ntHits.push({x:u,y:v,w:20,h:20,n,letter:true,act:()=>readChurch(n)});break
  }
 }
 const shownRegion=new Set()
 for(let [x,y,a,e,water,rot] of ntRegions){
  if(shownRegion.has(a))continue
  if(k<.5&&x>34.4&&x<36.1&&y<33.3||k<1.75&&['加利利海','约但河','死海'].includes(a))continue
  if(k<.45&&['每 西 亚','弗 吕 家','旁非利亚'].includes(a))continue
  let [u,v]=screen([x,y]),s=en?e:a,f=small?11:14
  ctx.font='bold '+f+'px Georgia,SimSun,serif'
  let w=ctx.measureText(s).width+9,h=f+6
  if(rot)[w,h]=[h,w]
  let r=[u-w/2,v-h/2,w,h]
  if(!clear(r))continue
  used.push(r);shownRegion.add(a);textAt(u,v,s,f,water?'#fff9dd':'#77502d',water?'#1b6174bb':'#ffeecc9a',rot)
 }
 if(!small)compass(W-50,59,24)
}

function leaveNT(){
 if(ntPart<0)return
 ntPart=ntRow=-1;ntCompare=false;ntHits=[]
 by('tools').classList.toggle('ntMode',false)
 by('line').classList.toggle('ntLine',false)
}
const ntLabels=['耶稣生平','初期教会','第一次','第二次','第三次','往罗马','书信','七教会']
function ntShortcuts(){
 return '<div class="ntShort">'+[0,1,2,5].map((p,j)=>'<button onclick="openNT('+p+')">'+['福音书','初期教会','保罗传道','往罗马'][j]+'</button>').join('')+'</div>'
}
function ntOverview(){
 return ntParts.slice(0,6).map((a,p)=>'<button class="chapter" style="border-left:4px solid '+a.color+'" onclick="openNT('+p+')"><small>'+a.ref+'　·　'+a.rows.length+' 项</small><span><b>'+a.name+'</b></span><span>'+a.desc+'</span></button>').join('')
}
function ntLegend(){
 if(ntCompare)return ntPaul.map(b=>'<b style="color:'+ntParts[b].color+'">━ '+ntLabels[b]+'</b>').join('')
 let label=ntPart===0?'本节行程':ntPart===1?'见证传开':ntPart===2?'虚线为回程':ntPart===5?'虚线为漂流':'行程方向'
 return '<b style="color:'+ntParts[ntPart].color+'">━ '+label+'</b><span>○ 区域或候选地</span>'
}
function ntDirectory(p=ntPart){
 halt()
 let dialog=by('ntIndex')
 if(by('ntSupplement').open)by('ntSupplement').close()
 dialog.innerHTML='<div class="row"><h2>新约目录</h2><button onclick="by(\'ntIndex\').close()">关闭 ×</button></div><div class="ntTabs">'+ntParts.map((a,b)=>'<button class="'+(b===ntPart?'chosen':'')+'" onclick="ntDirectoryPage('+b+')">'+ntLabels[b]+'</button>').join('')+'</div><div id="ntItems"></div>'
 ntDirectoryPage(p<0?0:p)
 dialog.showModal()
}
function ntDirectoryPage(p){
 let group=''
 document.querySelectorAll('#ntIndex .ntTabs button').forEach((a,b)=>a.classList.toggle('chosen',b===p))
 by('ntItems').innerHTML=ntParts[p].rows.map((a,j)=>{
  let h=a.group===group?'':'<h3>'+a.group+'</h3>'
  group=a.group
  return h+'<button class="ntItem '+(p===ntPart&&j===ntRow?'picked':'')+'" onclick="openNT('+p+','+j+')"><small>'+pad(j+1)+'</small><b>'+a.title+'</b><span>'+a.n+'</span></button>'
 }).join('')
 by('ntItems').scrollTop=0
}
function ntLinks(p,j){
 let t=ntParts[p].rows[j],related=[],links=[]
 function link(cmd,label){links.push('<button onclick="'+cmd+'">'+label+' ↗</button>')}
 if(t.sites.length)ntParts.forEach((part,b)=>part.rows.forEach((a,i)=>{
  if((p!==b||j!==i)&&a.sites.includes(t.n))related.push([b,i,a])
 }))
 let specials={
  '约但河外的伯大尼':'伯大尼','伯大尼':'约但河外的伯大尼','该撒利亚腓立比':'该撒利亚','该撒利亚':'该撒利亚腓立比',
  '叙利亚的安提阿':'彼西底的安提阿','彼西底的安提阿':'叙利亚的安提阿',
  '加利利海':'提比哩亚海边','提比哩亚海边':'加利利海','歌罗西':'老底嘉','老底嘉':'歌罗西'
 }
 function jump(n,label){
  for(let [b,part] of ntParts.entries()){
   let l=part.rows.findIndex(a=>a.n===n)
   if(l>=0){link('openNT('+b+','+l+')',label);break}
  }
 }
 if(specials[t.n])jump(specials[t.n],'辨认地名 · '+specials[t.n])
 if(t.n==='伯利恒')link('openBetween(medKey.gospel)','两约之间 · 大希律与伯利恒')
 if(t.title.includes('修殿节'))link('openBetween(medKey.dedicate)','回看重献祭坛与修殿节')
 if(t.title.includes('司提反在'))link('openRoute(0,0)','回读亚伯拉罕离开吾珥')
 if(t.title==='彼得后书')link('openNT(0,'+ntParts[0].rows.findIndex(a=>a.title==='山上显出荣光')+')','福音书 · 山上变像')
 if(t.n==='推雅推喇')jump('腓立比','吕底亚 · 在腓立比河边听道')
 if(t.title==='希伯来书')link('openRoute(1,10)','对读旷野 · 西乃山')
 let extra=links.length?'<div class="ntRelated">'+links.join('')+'</div>':''
 return extra+(related.length?'<details class="ntRelated"><summary>'+t.n+' · 另有 '+related.length+' 条记载</summary>'+related.map(([b,i,a])=>'<button onclick="openNT('+b+','+i+')"><small>'+ntLabels[b]+'　'+a.r[0]+'</small><br>'+a.title+'</button>').join('')+'</details>':'')
}
function ntCard(p,j){
 let part=ntParts[p],a=part.rows[j]
 let place=a.sites.length?a.sites.join('、'):'收信地未明'
 let badge=a.kind&&a.sites.length?a.kind+' · ':''
 let html='<div class="ntHead"><span class="brass">'+part.name+'　'+pad(j+1)+' / '+part.rows.length+'</span><button onclick="ntDirectory()">新约目录</button></div>'
 if(ntPaul.includes(p))html+='<div class="ntTabs">'+ntPaul.map(b=>'<button style="--hue:'+ntParts[b].color+'" class="'+(b===p?'chosen':'')+'" onclick="openNT('+b+')">'+ntLabels[b]+'</button>').join('')+'</div>'
 html+='<div class="ntGroup">'+a.group+'　·　'+a.r[0]+'</div><h1>'+a.title+'</h1><div class="ntWhere" style="--hue:'+part.color+'">'+badge+place+(a.sites.length===1?'　<small>'+a.en+'</small>':'')+'</div><p>'+a.note+'</p>'
 if(p===0&&j===0)html+='<button class="nextChapter" onclick="openBetween(medKey.gospel)">‹ 回看大希律晚年的伯利恒</button>'
 if(j===part.rows.length-1&&p<6)html+=p<5?'<button class="nextChapter" onclick="openNT('+(p+1)+')">接读 · '+ntParts[p+1].name+' →</button>':'<div class="romanEnd">通史终点　·　罗马　/　徒 28:30–31</div><button class="nextChapter" onclick="overview()">返回历史全景</button>'
 html+=ntLinks(p,j)+compareScripture(a)
 if(p===2){
  let [people,links]=profiles[2]
  html+='<details><summary>人物与关系</summary>'+people.map(([n,d])=>'<p><b>'+n+'</b>　'+d+'</p>').join('')+links.map(([x,y,c,d,e])=>'<p>'+x+' · '+y+'　'+c+' <small>'+d+'</small><br>'+e+'</p>').join('')+'</details>'
 }
 let note=['四卷按事工阶段合读，地图只连本小节的相关地点。色块区分加利利、撒玛利亚、犹太和比利亚。','不同人物分段连线，色块为地理区域。','回程有些路段与去程相同。','耶路撒冷会议在本次行程之前。庇哩亚往雅典的路线未详。','希腊停留地点只标大致区域。','从高大岛到米利大的虚线概括漂流方向。'][p]
 return html+'<p class="muted">'+note+' 地点与线路仅作读经示意。</p>'
}
function ntTools(){
 by('churchKey').hidden=!ntPaul.includes(ntPart)
 by('churchKey').classList.toggle('lettersOn',churchGroups.some(g=>g.on))
 by('ntCompare').hidden=!ntPaul.includes(ntPart)
 by('ntCompare').setAttribute('aria-pressed',String(ntCompare))
 by('ntCompare').textContent=ntCompare?'退出对照':'行程对照'
 by('key').innerHTML=ntLegend()+churchLegend()
}
function ntOverlay(){
 halt();ntCompare=!ntCompare;ntTools();ntFit()
}
function openNT(p,j=0,auto=false){
 if(!Number.isInteger(p)||!Number.isInteger(j)||!ntParts[p]?.rows[j])return
 if(p>=6)return readSupplement(p,j)
 if(!auto)halt()
 if(by('ntSupplement').open)by('ntSupplement').close()
 if(finder.open)finder.close()
 if(by('ntIndex').open)by('ntIndex').close()
 let part=ntParts[p],t=part.rows[j],old=ntPart,prev=ntRow
 if(old<0)leaveReign()
 if(!ntPaul.includes(p))ntCompare=false
 wide=false;estate=-1;ntPart=p;ntRow=j
 if(p===2){current=2;at[2]=i=j;data=routes[2]}
 by('drift').hidden=true
 by('tools').classList.toggle('landMode',false)
 by('tools').classList.toggle('ntMode',true)
 by('line').classList.toggle('ntLine',true)
 by('stage').value='nt'+p
 by('card').innerHTML=ntCard(p,j);by('card').scrollTop=0
 let hash='#'+part.id+'-'+(j+1)
 if(location.hash!==hash)try{history.replaceState(null,'',hash)}catch{}
 document.title=t.title+' · '+part.name+' · 应许之地 The Land'
 timeStrip(part.rows.map((a,l)=>'<button class="period '+(l===j?'here':'')+'" style="--c:'+part.color+'" title="'+a.n+' · '+a.title+'" onclick="openNT('+p+','+l+')">'+pad(l+1)+' '+a.n+'</button>').join(''),j)
 ntTools();syncHistory()
 if(movingTime)return
 let resetArea=old!==p||prev===j||p===0&&(t.n==='埃及'||part.rows[prev]?.n==='埃及')
 let pt=ntTarget(),[u,v]=pt?project(pt):[W/2,H/2]
 if(resetArea||u<38||u>W-56||v<69||v>H-52)ntFit()
 else draw()
}
function ntHash(){
 let m=location.hash.match(/^#([a-z]+)(?:-(\d+))?$/)
 if(!m)return false
 let p=ntParts.findIndex(a=>a.id===m[1]),j=m[2]?Number(m[2])-1:0
 if(!ntParts[p]?.rows[j])return false
 if(p>=6&&wide)overview(false)
 openNT(p,j);return true
}
function playNT(){
 let p=ntPart,last=ntParts[p].rows.length-1
 if(ntRow===last)openNT(p,0)
 timer=setInterval(()=>{
  if(ntPart!==p||ntRow>=last)return halt()
  let step=()=>openNT(p,ntRow+1,true)
  if(holdScale)timelineMove(step);else step()
  if(ntRow===last)halt()
 },9000)
 by('play').textContent='暂停'
}

function readSupplement(p,j){
 halt()
 if(finder.open)finder.close()
 if(by('ntIndex').open)by('ntIndex').close()
 let dialog=by('ntSupplement'),a=ntParts[p].rows[j]
 dialog.innerHTML='<div class="row"><b>经文对读　·　'+ntParts[p].name+'</b><button onclick="by(\'ntSupplement\').close()">返回地图 ×</button></div><h2>'+a.title+'</h2><p>'+a.note+'</p>'+compareScripture(a)+'<button class="nextChapter" onclick="ntDirectory('+p+')">返回新约目录</button>'
 dialog.scrollTop=0
 if(!dialog.open)dialog.showModal()
}

// 古代势力范围：独立概绘。共用折点、按时代组合，在运行时按陆岸裁切。
// GEO blocks denote broad areas of influence, not reconstructed administrative limits.
const nations={
 eg:['埃及','#a87116','Egypt'],as:['亚述','#673b89','Assyria'],ba:['新巴比伦','#a6471c','Babylonia'],me:['玛代','#50805a','Media'],
 pe:['波斯','#116e8a','Persia'],ma:['马其顿','#7c4191','Macedon'],pt:['托勒密','#b07112','Ptolemies'],se:['塞琉古','#157568','Seleucids'],
 ro:['罗马','#ab3234','Rome'],pa:['安息','#356690','Parthia'],he:['希律王国','#864594','Herod'],ha:['哈斯蒙','#176c53','Hasmoneans'],
 is:['以色列','#1c7081','Israel'],ju:['犹大','#b35f26','Judah'],un:['联合王国','#236455','Israel'],ar:['亚兰','#865532','Aram']
}
const boundary=s=>s.split(' ').map(pair=>pair.split(',').map(Number))
const bloc={
 nile:boundary('24,32.7 27,31.9 33,32 34.3,31.3 34.9,29.6 33.8,28.2 34.2,26 33.6,24 32.2,23.6 30.8,25.3 29.8,28.1 28.2,29.3 27.6,29.6 26.3,29.64 25.6,30.1 24.7,30.4'),
 egyptDelta:boundary('28,32 33.8,32 34.4,31.5 34.1,30.7 32.5,29.5 32.2,28.9 30.3,29.2 29,30.2'),
 aram:boundary('35.7,33.2 36,34.5 37.4,34.6 37,33.2 36.4,32.8'),
 heart:boundary('41.4,37.2 42.3,37.7 44.4,37.2 44.9,36.1 43.7,34.8 42.5,34.9 41.1,35.8'),
 ash:boundary('37.9,37.2 40,38.2 41.8,38 43.8,37.5 45.6,36 44.5,34.3 43.3,34 40.7,35.2 38.4,35.7'),
 west:boundary('35.4,35.8 35.7,37.3 38.9,38.4 41.2,38.3 44.4,37.4 46.1,36.1 45.8,33.4 43.4,33 40.8,34.8 38.2,35.4 37.2,33.7 36.3,32.5 35.2,32.55 35.6,34'),
 assyria:boundary('34.3,37.3 35.4,38.1 38.8,38.5 41.4,38.2 44.6,37.5 46.7,36 47.1,34.2 46.3,33.7 46.6,32.6 45.4,32.2 43.3,33 42.2,33.8 41.5,34.2 40.5,34.6 39.4,34.93 38.8,35.2 38.1,34.6 37.4,33.9 36.2,32.1 35.7,31.3 34.5,31.1 34.1,31.55 34.1,33.6 34.9,35.3'),
 sumer:boundary('42.7,33.6 44.2,34.3 46.3,33.7 47.5,32.4 48.7,30.4 47.8,29.2 45.9,30.3 44.4,31.2 43.2,32.3'),
 medes:boundary('42.9,38.1 44.7,40.9 48,40.3 50.2,38.8 53.1,36.9 57.8,37.8 57.6,35.6 54.2,33.5 50.3,32.1 48.2,33 46.8,35.4 44.1,37'),
 chaldea:boundary('35.3,36.8 36.7,37.4 39.7,37.5 42.5,37.2 44.1,37 46.8,35.4 46.9,33.1 48.7,30.4 47.6,29.2 45.2,30.5 43.3,32.1 42.2,33.6 40.4,34.3 38.7,34.5 37.1,33.4 36.5,31.4 35.5,30.5 34,31 33.7,32.2 34.9,33.7'),
 earlyB:boundary('40.3,36.6 42,37.2 44,37 46.8,35.4 46.9,33 48.7,30.4 47.6,29.2 43.3,32.1 40.6,34.5'),
 levant:boundary('34.8,37.4 36.6,38.2 37.9,37.9 38.4,36.7 38.2,35.2 37.1,33.7 36.6,31.3 35.4,30.7 34.1,31.1 34.5,33.6'),
 anatolia:boundary('25.5,40.7 28.7,41.5 33.8,42.3 38.5,41.7 42,41.6 42,38.6 39,37.7 36,36.5 33.3,35.8 29.4,35.9 26.1,36.6 25.5,38.1'),
 achaemenid:boundary('25.6,40.8 30,41.8 37.7,42.2 41,41.8 46.6,42 49.7,40.8 50.9,37.2 54.8,37.2 59.6,39.4 63,41 66.4,41.5 69.2,40.2 71.6,37.7 72.4,35.7 70.1,33.4 67.4,30 64.2,26.7 61,25 56.3,25.9 51.9,27.4 48.2,29.7 46,30.2 43.1,31.8 42.2,33.4 39,34.4 37.5,33.1 36.7,31.4 35.4,30.35 33.1,31.3 33.1,32.7 34.9,34 35,35.6 33.9,36 30,35.7 27.1,36.3 25.3,37.9'),
 indus:boundary('71.3,36.2 74.9,35.6 74.3,32.9 71.8,30.2 70.1,28.4 69.3,25.2 67.1,23.8 61,25 64.2,26.7 67.4,30 70.1,33.4'),
 cyprus:boundary('31.8,35.8 34.9,35.8 34.6,34.3 31.9,34.3'),
 thrace:boundary('22.6,40.8 24,42 27.8,43.2 29.2,41.3 27.9,40.2 24.7,39.8'),
 mac:boundary('19.6,39.1 20.8,41.2 23.5,42.2 26.6,41.5 28.5,41.7 29.2,40.7 25.5,39.4 24,37.1 23.3,35.9 21.2,36.1 20,38'),
 ptLevant:boundary('33.8,31 35.4,30.6 36.6,31.45 36.4,33.6 36,34.8 34.8,34.9'),
 seleucus:boundary('35.5,37.3 39,38.1 41.8,37.9 45,38.6 48.7,37.6 52.2,36.6 56,37.8 60,39.4 63.8,39.7 67.8,39.2 69,37 65,34 63.1,29.2 59,25.9 55,26.6 51.7,27.8 48,29.5 45.6,30.6 43,32.8 40,34.4 38,34.9 36.3,34.8 34.9,34.9'),
 selWest:boundary('27.8,39.7 31,39.5 34.7,38.6 37.8,37.3 36.1,36.4 31.7,36 28,35.8 26.3,37.7'),
 selLate:boundary('33.6,36 34.5,37.7 38.6,38 42,37.8 45.4,37.6 47.3,36.8 48.8,34.2 49.3,31.4 48.1,29.5 45.1,30.8 40.1,34.6 37.5,34.2 36.5,31.2 35.1,30.9 34.4,31.5'),
 syrian:boundary('34.8,36 35.9,37.3 38.2,37.5 38.7,35.6 36.8,33.3 35.4,33.1'),
 parthia:boundary('52.8,36.3 56,38 60.4,38.3 60.9,35.3 57.6,33.4 53.8,33.7'),
 arsacid:boundary('38.7,36.6 40.5,37.5 43.7,37.6 45.2,38.7 48.6,39 50.9,37.1 54,37.4 58.5,38.9 62.3,38 62.8,34.9 61.2,31.8 60,28.9 57.9,26.1 54.6,26.4 50.4,28.6 48.2,29.4 44.2,31.3 42.1,33.4 40.5,34.5 38.7,35.8'),
 gaul:boundary('-5.5,48.6 -2,49.8 .4,50.04 4.5,52.2 6.5,51.7 7.24,50.65 8.21,49.82 7.65,47.54 6.8,46.5 6.56,45.25 7.56,43.7 3.5,42.37 -.5,42 -2.5,43.1'),
 italy:boundary('6.8,43.7 7.3,45.7 10.5,46.5 13.6,46.7 15,45.1 17.7,42.6 19.6,40 17,37 15.7,35.1 11.5,35.2 10.9,37.3 7.1,38.5 7,42'),
 iberia:boundary('-10.1,41.8 -7.7,42.1 -6.5,42.3 -5.8,41.9 -4.2,42.2 -2.2,42.7 -.5,43.1 3.3,42.6 4.5,38 -5,35.9 -10.7,36'),
 graecia:boundary('18.1,40.8 21.7,42.7 24.3,42.1 25.5,40.9 25.5,38 26.9,34.5 22.3,34 18.5,37.8'),
 province:boundary('25.1,40.2 28,41.7 33.2,42.6 36.9,41.4 36.9,40.4 32,39.9 29.8,36.7 27.4,36.1 25.1,37.9'),
 asia:boundary('25.1,40.3 28.5,41.9 35.5,42.4 38.8,41.5 39.5,39.4 38,37.1 36.4,35.8 32.2,35.7 30.2,35.8 27.8,36 25.1,37.9'),
 rome:boundary('-10,44 -6,48.8 -3,49.5 .3,50.2 1.5,51.1 4.4,52.1 5.9,51.9 6.5,51.5 6.8,50.8 7.6,50.35 7.9,49.96 8.4,49.75 8.47,49.36 7.8,48.53 7.6,47.6 8.38,47.61 9.4,47.56 10,48.45 11.4,48.75 12,49 13.6,48.57 14.2,48.3 15.5,48.24 16.7,48.2 17.6,47.75 18.8,47.7 19.1,47.1 18.9,46.2 19.1,45.5 20.4,44.8 21.3,44.8 22.5,44.6 22.85,44.1 23.3,43.8 25.4,43.7 26.65,44 27.86,44.2 28.05,45.15 28.7,45.5 29.9,44.7 29.4,41.4 25.5,39.6 27,34.2 22,33.8 18.9,38.9 16.1,37.5 15,35.1 11.8,35.5 10,37.3 0,36.1 -5.3,35.8 -10.4,36'),
 britain:boundary('-5.3,49.9 -4.4,50.9 -3.35,51.4 -3.2,52.15 -2.68,52.64 -2.9,53.2 -1.7,53.4 -.5,53.7 .6,53.7 2,52.5 2,51 -1,49.9'),
 africa:boundary('-6.3,35.7 -1,35.7 6,37.3 10.9,37.6 13.3,33.5 18.4,31.5 23.1,33.7 29.2,32.1 32.4,32.2 34.6,31.2 34.8,29.5 33.7,28.1 35.9,24.3 32.1,23.5 29.9,26.6 29.3,29.1 25.6,29.7 21.1,30 19,29.7 16.8,30.2 13.7,31.8 11,32.4 9.4,34.1 5.3,34.9 2.8,35.4 -1,34.3 -5.3,34.1'),
 africaEarly:boundary('7.8,36.4 11.6,37.6 12.1,33.4 10.7,32.7 8.2,34.9'),
 cyrene:boundary('19,32 21.7,33.5 25.3,32.5 25.3,30 20,30.3'),
 southGaul:boundary('2.1,42.6 5,44.7 6.4,44.3 7.9,43.8 6.4,42.5'),
 romeEast:boundary('34.8,36.8 36.5,37.3 38.1,37.1 38.7,35.8 37.3,34.3 36.9,32.6 35.8,32 35.5,31.25 34.2,31.1 34.5,33.5'),
 herod:boundary('34.46,31.5 34.8,32.25 35.2,32.67 35.12,33.01 35.79,33.27 36.55,32.94 36.15,32.52 35.69,32.42 35.8,31.63 35.22,31.15 34.7,31.12')
}
const dynasties={
 early:['列祖至士师','早期行程的年代和疆界有多种看法。这里保留山河与行程地点，暂不把后世帝国倒推到这一时期。',[26,47,26,39],[]],
 kingdom:['联合王国','着色概括王国核心。地方分布、进贡与驻防关系可在行程图中细读。',[30,45,28,38],[['un',united],['eg','nile'],['as','heart']]],
 core:['南北分立','北国和南国分别标色。亚述的腹地在底格里斯河上游，向西跨过幼发拉底河才到叙利亚一带。',[29,47,27,40],[['eg','nile'],['as','heart'],['ar','aram'],['is',northShape],['ju',judeaShape]]],
 rise:['亚述西进','亚述势力在上美索不达米亚扩展。沿海各城曾有朝贡与结盟，图中不将它们一概并入。',[29,48,27,40],[['eg','nile'],['as','ash'],['ar','aram'],['is',northShape],['ju',judeaShape]]],
 north:['亚述与北国','亚述势力向叙利亚、加利利推进，撒玛利亚尚存。南北国细部随下方纪年条变化。',[29,49,26,41],[['eg','nile'],['as','west'],['is',tinyIsrael],['ju',judeaShape]]],
 assyria:['新亚述帝国','撒玛利亚陷落后，亚述势力南达沿海。犹大以另一色标出，受制或纳贡与直接并省有别。',[28.5,50,26,41],[['eg','nile'],['as','assyria','sumer'],['ju',judeaShape]]],
 memphis:['亚述进入埃及','前 671 年亚述攻占孟斐斯。图示其短暂进入尼罗河下游的势力范围，南部另有本地势力。',[26,51,23,41],[['eg','nile'],['as','assyria','sumer','egyptDelta'],['ju',judeaShape]]],
 decline:['亚述衰退','巴比伦在南方兴起，玛代从东面逼近。北方亚述的中心仍在尼尼微一带。',[28,60,25,43],[['eg','nile'],['as','assyria'],['ba','sumer'],['me','medes'],['ju',judeaShape]]],
 fall:['尼尼微陷落','前 612 年，尼尼微陷落。亚述残余力量一度退至哈兰。西亚沿海的争夺尚未结束。',[28,60,25,43],[['eg','nile'],['ba','earlyB'],['me','medes'],['ju',judeaShape]]],
 babylon:['新巴比伦帝国','前 605 年迦基米施之战以后，新巴比伦控制叙利亚和巴勒斯坦的大片地区。沿幼发拉底河可追溯被掳路线。',[27,60,23,44],[['eg','nile'],['ba','chaldea'],['me','medes']]],
 cyrus:['古列时期的波斯','前 539 年，波斯取得巴比伦。古列准许归回时，埃及尚未被波斯征服。图中东界概括其统治后期的势力。',[22,75,21,45],[['pe','achaemenid'],['eg','nile']]],
 persia:['波斯帝国','冈比西斯于前 525 年征服埃及。图示大利乌一世前后横跨尼罗河、两河流域和印度河的波斯帝国盛期。各地控制随年代变化。',[19,78,20,46],[['pe','achaemenid','nile','cyprus','indus','thrace']]],
 latePersia:['波斯统治晚期','波斯与埃及在前四世纪多次交战。此图取前 343 年波斯重占埃及后的概况。',[21,77,20,46],[['pe','achaemenid','nile','cyprus','indus']]],
 alexander:['亚历山大东征','以推罗、埃及到亚历山大城的战局为截面。此时亚历山大已控制东地中海沿岸，波斯在两河以东尚有广大领土。',[16,76,20,46],[['pe','achaemenid','indus'],['ma','mac','anatolia','levant','cyprus','nile']]],
 heirs:['希腊化诸国','伊普苏斯之战后，埃及和犹太一带由托勒密王朝控制，塞琉古王朝的重心在叙利亚和两河流域。小亚细亚的争夺从略。',[18,70,21,44],[['pt','nile','ptLevant'],['se','seleucus']]],
 seleucid:['塞琉古与托勒密','前 200 年前后的帕尼翁之战改变了犹太一带的归属。向南看，埃及仍在托勒密王朝手中。',[16,70,21,45],[['se','seleucus','selWest','levant'],['pt','nile','cyprus'],['pa','parthia'],['ro','italy']]],
 revolt:['马加比时期','塞琉古王朝已失去小亚细亚西部。犹太山区爆发起义，宗教与政权的变化可在两约之间近景对照。',[16,65,21,45],[['se','selLate'],['pt','nile','cyprus'],['pa','parthia'],['ro','italy']]],
 hasmon:['哈斯蒙与周边诸国','哈斯蒙势力逐步扩展。塞琉古在西边收缩，安息势力由伊朗高原扩展到两河一带。图中罗马仅标意大利等主要区域。',[11,65,21,46],[['se','syrian'],['pa','arsacid'],['pt','nile','cyprus'],['ro','italy','graecia']]],
 republic:['罗马共和国东进','庞培介入耶路撒冷，叙利亚成为罗马行省。埃及仍属托勒密。此图侧重地中海东岸，西班牙和高卢只概括主要控制区。',[-12,65,20,51],[['ro','iberia','southGaul','italy','graecia','province','romeEast','africaEarly','cyrene'],['pt','nile'],['pa','arsacid']]],
 herod:['罗马与大希律','前 37 年大希律取得耶路撒冷，前 30 年罗马吞并埃及。希律王国另色标出。除前 37 年外，图取大希律晚年的势力概况。',[-12,65,20,55],[['ro','rome','africa','asia','cyprus','romeEast'],['pa','arsacid'],['he','herod']]],
 gospel:['福音书时代的罗马','奥古斯都与提庇留时期，罗马势力环绕地中海。东部包括行省和附属王国。幼发拉底河附近是与安息交界的地带。',[-12,65,20,55],[['ro','rome','africa','asia','cyprus','romeEast'],['pa','arsacid']]],
 apostle:['使徒时代的罗马','公元 43 年，罗马开始征服不列颠。保罗到达罗马时，帝国西北已延伸到不列颠南部，东面与安息相邻。亚美尼亚等缓冲地带的归属屡变，未作固定划分。',[-12,65,20,57],[['ro','rome','britain','africa','asia','cyprus','romeEast'],['pa','arsacid']]]
}

// 一个时间轴、一张底图。版图开关只影响着色与图例。
let realmOn=false,panoramaRealm='apostle'
const epochsByKey={
 early:()=>openRoute(0,0),kingdom:()=>enterReign(3),
 core:()=>showSplit(931),rise:()=>showSplit(841),north:()=>showSplit(732),assyria:()=>showSplit(722),
 memphis:()=>showSplit(671),decline:()=>showSplit(622),fall:()=>showSplit(612),
 babylon:()=>openExile(0),cyrus:()=>openExile(5),persia:()=>openExile(14),
 latePersia:()=>openBetween(0),alexander:()=>openBetween(1),heirs:()=>openBetween(3),
 seleucid:()=>openBetween(6),revolt:()=>openBetween(7),hasmon:()=>openBetween(10),
 republic:()=>openBetween(12),herod:()=>openBetween(16),gospel:()=>openNT(0,8),
 apostle:()=>openNT(5,ntParts[5].rows.length-1)
}
function betweenRealmKey(j){return ['latePersia','alexander','alexander','heirs','heirs','heirs','seleucid','revolt','revolt','hasmon','hasmon','hasmon','republic','herod','herod','herod','herod'][j]}
function realmKey(){
 if(wide)return 'early'
 if(ntPart>=0)return ntPart===0?(ntRow<6?'herod':'gospel'):ntPart===1&&ntRow<20?'gospel':'apostle'
 if(betweenIndex>=0)return betweenRealmKey(betweenIndex)
 if(exileIndex>=0)return exileIndex<5?'babylon':exileIndex<12?'cyrus':'persia'
 if(splitYear)return studyYearKey(splitYear)
 return reign>=1?'kingdom':'early'
}
function currentBlocs(key,year=splitYear,period=betweenIndex){
 const list=dynasties[key][3].map(a=>a.slice())
 if(key==='herod'&&period===13)return [['ro','iberia','gaul','italy','graecia','province','romeEast','africaEarly','cyrene'],['pt','nile','cyprus'],['pa','arsacid'],['he','herod']]
 if(key==='hasmon'){
  const areas=betweenAreas(betweenEvents[period<0?10:period])
  list.push(['ha',...Object.keys(areas).filter(s=>areas[s]===5).map(s=>medPolys[s])])
 }
 if(key==='assyria'&&year>710)for(let a of list){let n=a.indexOf('sumer');if(n>=0)a.splice(n,1)}
 if(key==='babylon'&&year>586)list.push(['ju',judeaShape])
 return list
}

function layerKey(){return wide?panoramaRealm:realmKey()}
function jumpRealm(id){
 if(!Object.hasOwn(epochsByKey,id))return
 halt();realmOn=true;epochsByKey[id]()
}
function changePanorama(id){
 if(!wide||!Object.hasOwn(epochsByKey,id))return
 panoramaRealm=id;syncLayerLegend();draw()
}
function toggleRealm(){
 realmOn=!realmOn
 if(!realmOn&&betweenCompare)betweenCompare=false
 if(reign>=0)royalLegend(reign)
 else if(splitYear)by('key').innerHTML=divLegend()
 else if(exileIndex>=0)by('key').innerHTML=exileLegend(exileEvents[exileIndex])
 else if(betweenIndex>=0)updateWipe()
 syncLayerLegend();draw()
 if(lifeModal.open&&life){syncLifeRealm();lifeRedraw()}
}
function syncLayerLegend(){
 let el=by('layerLegend'),key=layerKey()
 by('map').classList.toggle('panorama',wide)
 by('showRealms').setAttribute('aria-pressed',String(realmOn))
 if(!wide&&key!=='early')panoramaRealm=key
 el.hidden=!realmOn||reign>=0||betweenCompare
 if(el.hidden)return
 let groups=currentBlocs(key),select=by('realmSelect')
 select.hidden=!wide;select.value=key
 by('realmName').textContent=wide?'':groups.length?dynasties[key][0]:'本阶段疆界未定'
 by('realmInks').innerHTML=groups.map(([id])=>'<span><i style="background:'+nations[id][1]+'"></i>'+nations[id][0]+'</span>').join('')
 el.title=dynasties[key][1]
}
function updateRealmPanel(){
 syncLayerLegend()
 refreshMainSheets()
}
by('realmSelect').innerHTML=Object.keys(epochsByKey).filter(k=>k!=='early').map(k=>'<option value="'+k+'">'+dynasties[k][0]+'</option>').join('')

// 所有疆域与底图使用相同的海岸轮廓。缓存投影后的陆地路径，平移和缩放时复用。
let continentMask
function appendRing(g,points,convert){
 g.moveTo(...convert(points[0]))
 for(let j=1;j<points.length;j++)g.lineTo(...convert(points[j]))
 g.closePath()
}
function groundClip(ctx,screen,tx,ty,k){
 if(typeof Path2D==='function'){
  if(!continentMask){
   continentMask=new Path2D()
   for(let group of earthMask)for(let ring of group)appendRing(continentMask,ring,geoXY)
  }
  let prior=ctx.getTransform()
  ctx.translate(tx,ty);ctx.scale(k,k)
  ctx.clip(continentMask,'evenodd');ctx.setTransform(prior)
 }else{
  ctx.beginPath()
  for(let group of earthMask)for(let ring of group)appendRing(ctx,ring,screen)
  ctx.clip('evenodd')
 }
}
function paintRealms(key){
 paintBlocs(currentBlocs(key),ctx,screen,W/2-cx*k,H/2-cy*k,k)
}
function paintBlocs(groups,ctx,screen,tx,ty,k){
 if(!groups.length)return
 ctx.save();groundClip(ctx,screen,tx,ty,k);ctx.lineJoin='round'
 for(let [id,...areas] of groups){
  ctx.beginPath()
  for(let a of areas){
   let pts=typeof a==='string'?bloc[a]:a
   let signed=0
   for(let j=0,h=pts.length-1;j<pts.length;h=j++)signed+=pts[h][0]*pts[j][1]-pts[j][0]*pts[h][1]
   appendRing(ctx,signed>0?pts.slice().reverse():pts,screen)
  }
  let hue=nations[id][1]
  ctx.fillStyle=hue+'66'
  if(areas.length>1){
   ctx.shadowColor=hue+'d5';ctx.shadowBlur=2.2;ctx.fill();ctx.shadowBlur=0;ctx.shadowColor='transparent'
  }else{
   ctx.fill()
   if(areas.length===1){ctx.strokeStyle=hue+'99';ctx.lineWidth=1;ctx.stroke()}
  }
 }
 ctx.restore()
}
const terrainLabels=[
 [19,34.1,'地 中 海','Mediterranean Sea',1],[33.8,39,'安纳托利亚高原','Anatolian Plateau'],
 [44.1,33.1,'两 河 平 原','Mesopotamia'],[56.9,32.2,'伊 朗 高 原','Iranian Plateau'],
 [47.9,33.65,'扎格罗斯山脉','Zagros Mountains',0,.69],[34.3,37.32,'托罗斯山脉','Taurus Mountains'],
 [12.7,42.3,'亚平宁山脉','Apennines',0,.87],[10.2,46.4,'阿尔卑斯山脉','Alps'],
 [34.2,43.4,'黑 海','Black Sea',1],[50.6,41.65,'里 海','Caspian Sea',1,.95],
 [52.4,26.6,'波 斯 湾','Persian Gulf',1,.5],[36.88,23.9,'红 海','Red Sea',1,1],
 [39.55,32.15,'叙利亚沙漠','Syrian Desert'],[44,23.3,'阿拉伯半岛','Arabia'],
 [20.28,40.9,'巴尔干山地','Balkan Peninsula'],[25.1,38.04,'爱 琴 海','Aegean Sea',1,-.85],
 [13.6,28.7,'撒 哈 拉 沙 漠','Sahara'],[-3.3,39.7,'伊比利亚半岛','Iberia'],
 [44.1,42.9,'高加索山脉','Caucasus',0,.32],[52.9,36.15,'厄尔布尔士山脉','Alborz'],
 [70.2,35.4,'兴都库什山','Hindu Kush',0,-.3],[71.9,29.7,'印度河平原','Indus Plain'],
 [40.9,35.1,'幼发拉底河','Euphrates',2,.48],[43.7,35.13,'底格里斯河','Tigris',2,.83],
 [31.48,27.2,'尼罗河','Nile',2,-1.29],[69.4,28.1,'印度河','Indus',2,-1.09],
 [31.1,30.91,'尼罗河三角洲','Nile Delta'],[33.82,29.4,'西奈半岛','Sinai'],
 [32.2,33.4,'地 中 海','Mediterranean',1],[33.25,35.05,'居比路','Cyprus'],
 [34.1,36.75,'基利家平原','Cilicia'],[43.1,38.55,'凡湖','Lake Van',1],
 [16.15,42.3,'亚得里亚海','Adriatic',1,.64],[14.4,37.32,'西西里','Sicily'],
 [24.9,35.22,'克里特','Crete'],[27.6,39.1,'小亚细亚西岸','Western Asia Minor'],
 [9.8,44.97,'波河平原','Po Valley'],[22.5,39.65,'希腊','Greece'],[21.25,36.9,'伯罗奔尼撒','Peloponnese'],
 [35.56,32.83,'加利利海','Galilee',2],[35.52,32.25,'约但河','Jordan',2,-1.46],
 [35.45,31.49,'死海','Dead Sea',2,-1.34],[35.05,31.69,'犹太山地','Judean Hills',0,-1.26],
 [36.05,32.15,'河东高原','Transjordan'],[35.95,33.65,'黎巴嫩山脉','Lebanon',0,-1.03],
 [34.79,31.93,'沿海平原','Coastal Plain',0,-1.22],[35.26,32.35,'撒玛利亚山地','Samaria',0,-.95],
 [33.1,28.6,'苏伊士湾','Gulf of Suez',1,.96],[34.69,28.74,'亚喀巴湾','Aqaba',1,-1.18],
 [42.05,37.99,'安纳托利亚东部山地','Eastern Highlands'],[61.5,24.16,'阿拉伯海','Arabian Sea',1],
 [8.2,40.07,'撒丁岛','Sardinia'],[49.2,30.84,'苏萨平原','Susiana']
]

function reset(){fit(wide?-1:current)}
function center(animate=true){
 if(wide||estate>=0)return reset()
 let a=point(current,i)
 if(current===3)return camera(...a,Math.min(4.6,(W-32)/236,(H-44)/185),animate)
 camera(...(a||[835,360]),Math.max(.3,Math.min(W/(a?600:715),H/(a?463:575))),animate)}
function size(){
 if(!map.clientWidth||!map.clientHeight)return
 let d=Math.min(2,devicePixelRatio);W=map.clientWidth;H=map.clientHeight;map.width=W*d;map.height=H*d;ctx.scale(d,d)
 if(screenPan.main){view();return}
 if(holdScale){panTimeline();return}
 if(follow&&!wide&&ntPart<0&&betweenIndex<0&&exileIndex<0&&!splitYear&&reign<0&&estate<0)center(false)
 else fit(wide?-1:current,false)
}
function zoom(z,x=W/2,y=H/2){screenPan.main=true;cancelAnimationFrame(frame);let next=Math.min(5,Math.max(.01,k*z));cx+=(x-W/2)*(1/k-1/next);cy+=(y-H/2)*(1/k-1/next);k=next;view()}
function halt(){if(historyMode==='play'&&timer!==null)return;stopHistory();clearInterval(timer);timer=null;by('play').textContent='播放'}
function toggle(){
 stopHistory()
 if(timer)return halt()
 if(ntPart>=0)return playNT()
 if(betweenIndex>=0)return playBetween()
 if(exileIndex>=0)return playExile()
 if(splitYear)return playDiv()
 if(reign>=0)return chronPlay()
 if(!wide&&current===3)return joshuaPlay()
 {
 if(wide)openRoute(0,0);else if(i===data.length-1)go(0)
 timer=setInterval(()=>{if(i===data.length-1)return halt();go(i+1,true)},11000)}
 by('play').textContent='暂停'
}
function updateNav(){
 let allot=estate>=0
 by('stage').value=wide?'all':current
 if(!wide&&current===3)joshuaStrip()
 by('all').checked=wide||overlay;by('all').disabled=wide
 by('tools').classList.toggle('landMode',allot)
 by('key').innerHTML=allot?'<b>分地示意</b>　'+(estate===3?'◉ 六座逃城 · 位置约略':estate===2?'斜线为西缅城邑分布':'未着色的地业尚未展开'):chronology.filter(j=>overlay||wide||j===current).map(j=>'<b style="color:'+colors[j]+'">━ '+names[j]+'</b>').join('')+(wide?'<b style="color:#865321">◆ 士师与王国</b><b>新约 · 地中海行程</b>':'')
 by('back').disabled=allot?estate===0:wide||i===0
 by('forward').disabled=allot?estate===3:!wide&&i===data.length-1
 let hash=allot?'#lots-'+(estate+1)+(picked<0?'':'-'+(picked+1))+(town<0?'':'-'+(town+1)):wide?'#all':'#'+keys[current]+'-'+(i+1)
 if(location.hash!==hash)try{history.replaceState(null,'',hash)}catch{}
 document.title=(allot?(town>=0?refuges[town].n:picked>=0?tribes[picked].n:turnNames[estate]):wide?'历史全景':data[i].n)+' · 应许之地 The Land'
 syncHistory()
}
const journeyInfo=[
 ['吾珥、哈兰、迦南与埃及','创世记 11–13'],
 ['从疏割到吉甲，按三个十四站对读','民数记 33 · 约书亚记 4'],
 ['从叙利亚的安提阿出发，经居比路到小亚细亚','使徒行传 13–14'],
 ['过约但河、进入迦南、十二支派分地、示剑立约','约书亚记 1–24']]
function overview(animate=true){
 halt();leaveReign();wide=true;estate=-1;by('drift').hidden=true
 by('card').innerHTML='<div class="brass">旧约与新约　·　'+historySections.length+' 个时期 · '+historyStops.length+' 个节点</div><h1>历史全景<small class="landCompact" lang="en">The Land</small></h1><p>拖动底部金色滑块，从亚伯拉罕读到保罗在罗马传道。点「通史连播」自动跨越各时期。</p>'+ntShortcuts()+chronology.filter(r=>r!==2).map(r=>'<button class="chapter" style="border-left:4px solid '+colors[r]+'" onclick="openRoute('+r+')"><small>'+epochs[r]+'　·　'+(r===3?'20 个节点':routes[r].length+' 站')+'</small><span><b>'+names[r]+'</b></span><span>'+journeyInfo[r][0]+'</span><small>'+journeyInfo[r][1]+'　↗</small></button>'+(r===3?overviewChronicle()+'<button class="chapter" style="border-left:4px solid #226575" onclick="showSplit()"><small>南北国与亡国　·　前 931–586 年</small><span><b>从示剑分国到耶路撒冷陷落</b></span><span>19 位北国君王 · 20 位南国掌权者</span></button><button class="chapter" style="border-left:4px solid #805993" onclick="openExile()"><small>被掳与归回　·　28 个节点</small><span><b>从巴比伦与书珊回到耶路撒冷</b></span><span>所罗巴伯建殿 · 以斯拉归回 · 尼希米修墙</span></button><button class="chapter" style="border-left:4px solid #955430" onclick="openBetween()"><small>两约之间　·　17 个节点</small><span><b>从波斯治下的犹大省到大希律</b></span><span>对照希腊化诸国、哈斯蒙王朝与罗马治下的版图</span></button>':'')).join('')+ntOverview()+'<p class="muted">地图颜色区分行程。部分营地位置未定，地图只示意行程方向。</p>'+ "\u003cdiv class=\"infoTail\">\u003cbutton type=\"button\" onclick=\"infoShow('about')\">关于本站\u003c/button>\u003cbutton type=\"button\" onclick=\"infoShow('guide')\">使用指南\u003c/button>\u003cbutton onclick=\"infoShow('report')\">纠错反馈\u003c/button>\u003c/div>"
 by('card').scrollTop=0
 by('line').innerHTML=chronology.map(j=>'<button class="period" style="--c:'+colors[j]+'" onclick="openRoute('+j+')">'+epochs[j]+'</button>'+(j===3?'<button class="period" style="--c:#436876" onclick="enterReign(0)">士师与联合王国</button><button class="period" style="--c:#226575" onclick="showSplit()">南北国</button><button class="period" style="--c:#805993" onclick="openExile()">被掳与归回</button><button class="period" style="--c:#955430" onclick="openBetween()">两约之间</button>':'')).join('')
 updateNav();fit(-1,animate)
}
function openRoute(r,j){
 if(r===2)return openNT(2,j??at[2])
 let jump=j!==undefined
 if(finder.open)finder.close()
 halt();leaveReign();wide=false;estate=-1;current=r;data=routes[r];i=jump?j:at[r];at[r]=i;render()
 if(jump&&follow)center();else fit(r)
}
function compareScripture(t){
 return '<section>'+passage(t.r)+'</section>'+(t.more.length?'<details><summary>经文对读　'+t.more.map(a=>a[0]).join(' · ')+'</summary>'+t.more.map(passage).join('')+'</details>':'')
}
function jumpText(r,j,label){return '<button class="nextChapter" onclick="openRoute('+r+','+j+')">'+label+'　↗</button>'}
function timeStrip(content,num){
 let l=by('line');l.innerHTML=content
 if(l.children[num])l.scrollLeft=l.children[num].offsetLeft-l.clientWidth/2+l.children[num].offsetWidth/2
}
function render(){
 let t=data[i],n=i+1,card=by('card')
 if(current===1){
 wilderness()
 if(n===42)card.insertAdjacentHTML('afterbegin',jumpText(3,2,'接读约书亚记 · 吉甲立石'))
 if(n===41)card.insertAdjacentHTML('afterbegin',jumpText(3,0,'从什亭读过河的经过'))
 }else if(current===3){
 let extra=i===2?jumpText(1,41,'对照旷野第 42 站 · 迦南'):i===0?jumpText(1,40,'对照旷野第 41 站 · 摩押平原'):i===9?'<button class="nextChapter" onclick="showLots(1,3)">看犹大分地与迦勒的产业　↗</button>':i===15?'<button class="nextChapter" onclick="showLots(3,12,1)">看示剑成为逃城　↗</button>':''
 card.innerHTML='<div class="brass">约书亚　·　行程 '+pad(n)+' / '+data.length+'　·　'+periods[t.phase]+'</div><h1>'+t.n+'</h1><small>'+t.en+'</small><h2>'+t.title+'</h2><p>'+t.note+'</p>'+extra+(t.key==='j_gilgal'?'<div class="crosslinks">吉甲三次出现　'+[2,10,13].map((j,l)=>'<button class="'+(i===j?'chosen':'')+'" onclick="go('+j+')">'+['立石','回营','求地'][l]+'</button>').join('')+'</div>':'')+'<button class="nextChapter" onclick="showLots('+(i===13?'1':'2')+')">查看十二支派分地　↗</button>'+compareScripture(t)+'<p class="muted">按经文先后选取事件。虚线概括方向，缺少行程记载处断开，站点位置约略。</p>'
 }else{
 let [people,links]=profiles[current]
 card.innerHTML='<div class="brass">'+pad(n)+' / '+data.length+'　·　'+names[current]+'　'+(i>=(current===0?6:9)?'回程':'去程')+'</div><h1>'+t.n+'</h1><small>'+t.en+'</small><h2>'+t.title+'</h2>'+t.note+data.map((a,j)=>a.key===t.key&&j!==i?'<p><button onclick="go('+j+')">对照第 '+(j+1)+' 站　'+a.r[0]+' ↗</button></p>':'').join('')+'<section>'+passage(t.r)+'</section><details><summary>人物与关系</summary>'+people.map(([a,b])=>'<p><b>'+a+'</b>　'+b+'</p>').join('')+links.map(([a,b,c,d,e])=>'<p>'+a+' · '+b+'　'+c+' <small>'+d+'</small><br>'+e+'</p>').join('')+'</details>'
 }
 let related=locationLinks(current,i)
 
 if(related)card.innerHTML=card.innerHTML.replace('<section>',related+'<section>')
 card.scrollTop=0
 let panel=by('drift');panel.hidden=current!==1||n<15||n>31
 if(!panel.hidden){let start=Math.max(14,Math.min(i-1,28));panel.innerHTML='漂流段　'+(n-14)+' / 17　·　站序示意<br>'+data.slice(start,start+3).map((a,l)=>'<button class="'+(start+l===i?'now':'')+'" onclick="go('+(start+l)+')">'+(start+l+1)+' '+a.n+'</button>').join(' → ')}
 if(current!==3)timeStrip(data.map((a,j)=>'<button class="'+(i===j?'here':'')+'" title="'+a.n+'" style="--c:'+(current===1?stages[group(j+1)]:colors[current])+';'+(current===1&&[13,27].includes(j)?'margin-right:10px':'')+'" onclick="go('+j+')">'+pad(j+1)+(current===3?' '+a.n:'')+'</button>').join(''),i)
 updateNav();if(historyMode!=='scrub')draw()
}
function showLots(step=2,id=-1,city=-1,auto=false){
 if(!auto)halt()
 leaveReign();let prev=estate,enter=estate<0||finder.open
 if(finder.open)finder.close()
 wide=false;current=3;data=routes[3];i=at[3];estate=step;picked=id;town=city
 by('drift').hidden=true
 let active=tribes.filter(t=>t.phase<=step),detail=tribes[id],spot=refuges[city]
 let chooser='<div class="tribeGrid">'+active.map((t,j)=>'<button class="'+(j===id?'selected':'')+'" onclick="showLots('+step+','+(id===j?-1:j)+')"><i style="background:'+t.hue+'"></i>'+t.n+'</button>').join('')+'</div>'
 let cities=step===3?'<div class="townGrid">'+refuges.map((a,j)=>'<button class="'+(city===j?'selected':'')+'" onclick="showLots(3,12,'+j+')">'+a.n+'</button>').join('')+'</div>':''
 let lead='<div class="brass">十二支派分地　·　'+(step+1)+' / 4　·　'+turnRefs[step]+'</div>'
 let section='<h1>'+turnNames[step]+'</h1><p>'+turnNotes[step]+'</p>'+chooser+cities
 if(detail){
 let subj=spot||detail
 section='<button class="returnLots" onclick="showLots('+step+')">‹ 全部地业</button><h1>'+subj.n+'</h1><small>'+subj.en+'　·　'+(spot?spot.area:detail.where)+'</small><h2>'+(spot?'利未城中的逃城':detail.title)+'</h2><p>'+(spot?'按《约书亚记》第二十章，这座城供无心误杀人的人逃入，等候会众审判。位置取大致区域。':detail.note)+'</p>'+cities+(id===2&&step===0?'<button class="nextChapter" onclick="showLots(1,2)">同时查看玛拿西河西的地业　↗</button>':'')+compareScripture(subj)+chooser
 }else section+='<div class="lecture">点击色块或名称，查阅各支派的分地经文。底栏可逐步回看分地过程。</div>'
 let cross=step===0?jumpText(3,0,'回到什亭'):step===1?jumpText(3,13,'在吉甲求地的迦勒'):jumpText(3,14,'示罗的会幕与拈阄')
 by('card').innerHTML=lead+section+cross+'<button class="nextChapter" onclick="openRoute(3,15)">接读示剑立约　→</button><p class="muted">色块概括所分地业。经文也记下尚未得着的地方，边线不代表实际控制范围。参书 13:1、16:10、17:12。</p>'
 by('card').scrollTop=0

 updateNav();if(enter||id<0&&step!==prev)fit(3);else draw()
}
function go(j,auto=false){
 if(ntPart>=0)return openNT(ntPart,j,auto)
 if(!auto)halt()
 if(wide)return openRoute(0,0)
 if(j<0||j>=data.length)return
 i=j;at[current]=j;render();if(follow)center();if(i===data.length-1)halt()
}
function moveStep(d){
 if(wide)return historySeek(0)
 if(ntPart>=0||betweenIndex>=0||exileIndex>=0)return historyStep(d)
 if(splitYear){
  if(splitYear===931&&d<0)return enterReign(4)
  if(splitYear===586&&d>0)return historyStep(1)
  return nextDiv(d)
 }
 if(reign>=0){
  if(reign===0&&d<0)return openRoute(3,15)
  return reign===4&&d>0?showSplit(931):enterReign(reign+d)
 }
 if(current===3)return historyStep(d)
 if(i+d>=0&&i+d<data.length)return go(i+d)
 if(currentHistory().idx+d>=0&&currentHistory().idx+d<=historyEnd)historyStep(d)
}

map.onwheel=e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*.0015),e.offsetX,e.offsetY)}
map.ondblclick=e=>zoom(1.5,e.offsetX,e.offsetY)
map.onpointerdown=e=>{cancelAnimationFrame(frame);drag=[e.offsetX,e.offsetY,cx,cy,!landUI?.topic&&nearWipe(e.offsetX)];map.setPointerCapture(e.pointerId)}
function moveDivider(e){
 if(drag?.[4]){
  if(betweenCompare)drawWipe(e.offsetX)
  return true
 }
 if(!drag&&nearWipe(e.offsetX)){map.style.cursor='ew-resize';return true}
 return false
}
map.onpointermove=e=>{if(moveDivider(e))return
 if(!drag){map.style.cursor=(ntPart>=0?ntHit(e.offsetX,e.offsetY):betweenIndex>=0?betweenHit(e.offsetX,e.offsetY):exileIndex>=0?exileHit(e.offsetX,e.offsetY):splitYear?hitDiv(e.offsetX,e.offsetY):reign>=0?chronTarget(e.offsetX,e.offsetY):estate>=0&&estateTarget(e.offsetX,e.offsetY))?'pointer':'grab';return}
 if(Math.hypot(e.offsetX-drag[0],e.offsetY-drag[1])>3)screenPan.main=true
 cx=drag[2]-(e.offsetX-drag[0])/k;cy=drag[3]-(e.offsetY-drag[1])/k;view()}
map.onpointerup=e=>{
 if(!drag)return
 if(drag[4]){moveDivider(e);drag=null;return}
 let x=e.offsetX,y=e.offsetY,click=Math.hypot(x-drag[0],y-drag[1])<6
 drag=null
 if(!click||landPick(map,x,y))return
 if(landUI)landClose()
 if(ntPart>=0){ntHit(x,y)?.act();return}
 if(betweenIndex>=0){betweenHit(x,y)?.act();return}
 if(exileIndex>=0){exileHit(x,y)?.act();return}
 if(splitYear){hitDiv(x,y)?.act();return}
 if(reign>=0){let hit=chronTarget(x,y);if(hit)enterReign(reign,hit.id);return}
 if(estate>=0){
 let hit=estateTarget(x,y)
 if(hit?.event!==undefined)openRoute(3,hit.event)
 else if(hit?.town!==undefined)showLots(3,12,hit.town)
 else if(hit)showLots(estate,hit.id)
 else if(picked>=0)showLots(estate)
 return}
 let p=hits.find(a=>a.w&&Math.abs(x-a.u)<a.w/2&&Math.abs(y-a.v)<a.h/2)||hits.filter(a=>!a.w).sort((a,b)=>Math.hypot(x-a.u,y-a.v)-Math.hypot(x-b.u,y-b.v)).find(a=>Math.hypot(x-a.u,y-a.v)<13)
 if(p?.nt!==undefined)return openNT(p.nt,p.j)
 if(p?.scene!==undefined)return enterReign(p.scene,p.id)
 if(p){let j=p.j;if(!wide&&p.r===current&&data[i].key&&data[i].key===data[j].key){let nxt=data.findIndex((t,l)=>l>i&&t.key===data[j].key);if(nxt>=0)j=nxt}openRoute(p.r,j)}
}
map.onpointercancel=()=>drag=null
document.onkeydown=e=>{if(document.querySelector('dialog[open]')||e.target.tagName==='SELECT'||e.target.type==='range')return;if(e.key==='/'){e.preventDefault();search()}if(e.key==='ArrowLeft'&&!wide)moveStep(-1);if(e.key==='ArrowRight')moveStep(1)}
function start(){
 if(/^#life-[a-z0-9-]+$/.test(location.hash)&&peopleById.has(location.hash.slice(6))){let id=location.hash.slice(6);overview(false);showLife(id);return}
 let atlasKey=location.hash.slice(8)
 if(location.hash.startsWith('#empire-')&&Object.hasOwn(epochsByKey,atlasKey))return jumpRealm(atlasKey)
 if(ntHash()||betweenHash()||exileHash()||splitHash())return
 let royal=location.hash.match(/^#(judges|saul|hebron|david|solomon)(?:-(\d+))?$/)
 if(royal){let s=seriesKeys.indexOf(royal[1]);return enterReign(s,chronicles[s][+royal[2]-1]?+royal[2]-1:-1)}
 let m=location.hash.match(/^#lots-([1-4])(?:-(\d+))?(?:-(\d+))?$/)
 if(m){
 let s=+m[1]-1,a=(+m[2]||0)-1,b=(+m[3]||0)-1
 if((a===-1||tribes[a]?.phase<=s)&&(b===-1||a===12&&refuges[b]))return showLots(s,a,b)
 }
 let [,key,j]=location.hash.match(/^#(abraham|wilderness|paul|joshua)-(\d+)$/)||[],r=keys.indexOf(key)
 if(r>=0&&routes[r][+j-1])openRoute(r,j-1);else overview(false)
}


// 每条记录取自己的历史背景，通史选中的年份和对照模式不会影响人物图。
const lifeReignLabels=[
 ['士师时期 · 支派分地示意',[]],
 ['扫罗时期',[['活动区域','#426c85']]],
 ['大卫在希伯仑',[['犹大','#b5542c'],['伊施波设','#426c85']]],
 ['大卫作全以色列王',[['王国腹地','#ad542c'],['进贡或驻防','#96511d']]],
 ['所罗门时期',[['王国腹地','#1d776d']]]
]
function lifeRealmKey(p,j){
 const a=p.rows[j],ref=lifeSource(a).r[0],id=p.id
 if(a.src?.[0]===0)return a.src[1]<6?'herod':'gospel'
 if(a.src?.[0]===1)return a.src[1]<20?'gospel':'apostle'
 switch(id){
  case 'samuel':return j<9?0:1
  case 'saul':case 'jonathan':return 1
  case 'david':return j<20?1:j===20?2:j===37?4:3
  case 'absalom':return 3
  case 'bathsheba':return j<3?3:4
  case 'solomon':return j===0?3:4
  case 'jeroboam':return ref.startsWith('王上11:')?4:'core'
  case 'rehoboam':return 'core'
  case 'ahab':case 'jezebel':case 'elijah':case 'elisha':case 'jonah':return 'rise'
  case 'hezekiah':return 'assyria'
  case 'isaiah':return j<2?'rise':'assyria'
  case 'josiah':return j===4?'fall':'decline'
  case 'jeremiah':return j===0?'decline':j<3?'fall':'babylon'
  case 'nebuchadnezzar':case 'ezekiel':return 'babylon'
  case 'daniel':return a.s===0?'babylon':'cyrus'
  case 'zerubbabel':return ref.startsWith('该')?'persia':'cyrus'
  case 'nehemiah':case 'ezra':case 'esther':case 'mordecai':return 'persia'
  case 'mary':return j<7?'herod':'gospel'
  case 'joseph-mary':return j<5?'herod':'gospel'
  case 'baptist':return j===0?'herod':'gospel'
  case 'paul':return j<8?'gospel':'apostle'
  case 'james-jerusalem':return j===0?'gospel':'apostle'
 }
 if(p.group==='士师与王国初期')return 0
 if(p.group==='福音书'||p.group==='使徒与初期教会'){
  if(/^(太|可|路|约)\d/.test(ref))return 'gospel'
  if(/^徒([1-9]|10):/.test(ref)||/^徒11:1-/.test(ref))return 'gospel'
  return 'apostle'
 }
 return 'early'
}
let lifeLayer=null
function syncLifeRealm(){
 const info=by('lifeRealmInfo'),btn=by('lifeRealm')
 btn.setAttribute('aria-pressed',String(realmOn))
 info.hidden=!realmOn
 lifeLayer=null
 if(!realmOn)return
 lifeLayer=describeRealm(lifeRealmKey(life,lifeAt),life,lifeAt)
 writeRealmInfo(info,lifeLayer)
}
function describeRealm(key,life={},lifeAt=0){
 const local=Number.isInteger(key)
 // 区分犹大亡国前后的记载，不从另一张地图借用所选年份。
 const beforeFall=key==='babylon'&&({nebuchadnezzar:4,ezekiel:3,jeremiah:4,daniel:1}[life.id]||0)>lifeAt
 const groups=local?[]:currentBlocs(key,beforeFall?597:0,-1)
 let [title,colors]=local?lifeReignLabels[key]:[dynasties[key][0],groups.map(([id])=>nations[id])]
 if(key==='early')title='本时期疆界未定'
 if(key==='gospel'&&life.group==='使徒与初期教会')title='罗马帝国'
 if(key==='cyrus'&&life.id==='daniel'&&lifeAt===3)title='巴比伦陷落后 · 波斯'
 return {key,groups,title,colors,local}
}
function writeRealmInfo(info,{key,title,colors,local}){
 if(colors.length===1)title='<i style="background:'+colors[0][1]+'"></i>'+title
 info.innerHTML='<b>'+title+'</b>'+(colors.length>1?colors.map(([n,c])=>'<span><i style="background:'+c+'"></i>'+n+'</span>').join(''):'')
 info.setAttribute('aria-label',(local?lifeReignLabels[key][0]:dynasties[key][0])+' · '+colors.map(c=>c[0]).join('、'))
 info.title=local?'活动区域及势力范围示意':dynasties[key][1]
}
function paintLifeRealm(g,projectPoint,tx,ty,z){
 if(!lifeLayer)return
 const {key,groups}=lifeLayer
 if(Number.isInteger(key))drawReignLands(key,1,g,projectPoint)
 else paintBlocs(groups,g,projectPoint,tx,ty,z)
}

// 人物图与通史共用底图、版图和经纬投影，位置及缩放独立。
const peopleById=new Map(lives.map(a=>[a.id,a]))
const lifeColors=['#176c61','#a34222','#3d6294','#7e4778','#9b6819','#435e39']
const lifeColor=s=>lifeColors[s%lifeColors.length]
const lifeSource=a=>a.src?ntParts[a.src[0]].rows[a.src[1]]:a
const lifeTitle=a=>a.title
const lifeRows=(p,s)=>p.rows.map((a,j)=>[a,j]).filter(([a])=>s<0||a.s===s)
const lifeMap=by('lifeMap')
let life=null,lifeStage=-1,lifeAt=0,lifeViewbox,lifeHits=[],lifeClock=null,lifeFromFind=false,lifeHash=''
function lifeRoute(p,j){
 let b=p.rows[j],a=p.rows[j-1]
 if(!a?.loc||!b.loc||b.gap||a.loc[0]===b.loc[0]&&a.loc[1]===b.loc[1])return []
 let path=lifeSource(b).path
 if(path?.length>1&&Math.hypot(path[0][0]-a.loc[0],path[0][1]-a.loc[1])<.15)return path
 // 吾珥、哈兰与归回的长段沿河谷绕开沙漠。河谷折点不计作经文停留地。
 let x=a.loc,y=b.loc,west=x[0]>y[0],east=west?x:y,low=west?y:x,via=[]
 if(east[0]>43&&low[0]<36.5&&p.id!=='jonah')via=[[36.3,33.54],[37.1,36.1],[38.7,36.6],[40.3,35.55],[42.4,34.2]]
 else if(east[0]>44&&low[0]>38&&low[1]>36&&east[1]<33)via=[[40.0,35.78],[42.2,34.2],[44.43,32.6]]
 else if(east[1]>36.7&&low[0]<36&&east[0]<40&&low[1]<33)via=[[36.1,33.4],[36.6,35.4],[37.5,36.5]]
 else if(low[0]<32.2&&east[0]>34.8&&east[1]>31&&low[1]>29)via=[[32.42,30.98],[33.83,31.14],[34.43,31.48]]
 else if(a.n==='该撒利亚'&&b.n==='大数')via=[[34.7,33.35],[35.2,35.48]]
 return [x,...(west?via.reverse():via),y]
}
function lifeBounds(p,s,w,h,small=false){
 const pts=[]
 for(let [a,j] of lifeRows(p,s)){
  if(a.loc)pts.push(geoXY(a.loc))
  if(j&&(s<0||p.rows[j-1].s===s))for(let q of lifeRoute(p,j))pts.push(geoXY(q))
 }
 if(!pts.length)for(let a of p.rows)if(a.loc)pts.push(geoXY(a.loc))
 let xs=pts.map(a=>a[0]),ys=pts.map(a=>a[1]),l=Math.min(...xs),r=Math.max(...xs),u=Math.min(...ys),b=Math.max(...ys)
 const dx=small?56:w<560?88:150,dy=small?42:h<340?92:h<500?115:148
 const z=Math.min((w-dx)/Math.max(75,r-l),(h-dy)/Math.max(80,b-u),small?1.3:4.8)
 return {x:(l+r)/2,y:(b+u)/2+(small?0:9)/Math.max(.02,z),z:Math.max(.019,z)}
}
function lifePaint(c,p,s,at,mini=false){
 if(!c||!p||!land.width)return
 let w=c.clientWidth,h=c.clientHeight
 if(!w||!h)return
 let d=Math.min(2,devicePixelRatio||1)
 if(c.width!==Math.round(w*d))c.width=Math.round(w*d)
 if(c.height!==Math.round(h*d))c.height=Math.round(h*d)
 let g=c.getContext('2d');g.setTransform(d,0,0,d,0,0)
 let f=mini?lifeBounds(p,s,w,h,true):lifeViewbox||lifeBounds(p,s,w,h)
 let z=f.z,screen=q=>{let [x,y]=geoXY(q);return [w/2+(x-f.x)*z,h/2+(y-f.y)*z]}
 g.fillStyle='#e9d9b4';g.fillRect(0,0,w,h)
 let [x,y]=screen([-15,59])
 g.drawImage(land,x,y,15520*z,8280*z)
 let tx=w/2-f.x*z,ty=h/2-f.y*z
 if(z>.18&&tx<w&&ty<h&&tx+1200*z>0&&ty+900*z>0&&needLocalTerrain()){g.globalAlpha=Math.min(1,(z-.18)/.32);g.drawImage(localTerrain(),tx,ty,1200*z,900*z);g.globalAlpha=1}
 if(!mini&&landUnder(c,g,screen,z,32.35-f.y/184))return
 if(!mini&&realmOn)paintLifeRealm(g,screen,tx,ty,z)
 const subset=lifeRows(p,s),tiny=mini||w<550||h<360,grouped=new Map(),blocked=[],targets=[]
 function label(t,x,y,size,color,halo='#fff3d9',bold=true){
  g.font=(bold?'bold ':'')+size+'px "Microsoft YaHei",sans-serif';g.textAlign='center';g.textBaseline='middle';g.lineWidth=3.3;g.strokeStyle=halo;g.lineJoin='round';g.strokeText(t,x,y);g.fillStyle=color;g.fillText(t,x,y)
 }
 function circle(x,y,r,fill,stroke,sw=1.4){
  g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fillStyle=fill;g.fill();g.strokeStyle=stroke;g.lineWidth=sw;g.stroke()
 }
 function line(a,j){
  if(j===subset[0][1])return
  let pts=lifeRoute(p,j).map(screen)
  if(pts.length<2)return
  const now=j===at||at===subset[0][1]&&j===at+1
  const muted=!mini&&s<0&&a.s!==p.rows[at].s&&!now
  const col=lifeColor(a.s),thick=mini?1.75:now?3.9:muted?1.95:tiny?2.3:2.85
  g.save();g.lineCap='round';g.lineJoin='round';g.beginPath()
  for(let [u,v] of pts)g.lineTo(u,v)
  g.globalAlpha=now?1:muted?.57:.85;g.lineWidth=thick+2;g.strokeStyle='#fff8db';g.stroke()
  g.setLineDash(mini?[4,3]:[7,4]);g.strokeStyle=col;g.lineWidth=thick;g.stroke()
  let best=0,seg
  for(let l=1;l<pts.length;l++){
   let [ax,ay]=pts[l-1],[bx,by]=pts[l],len=Math.hypot(ax-bx,ay-by)
   if(len>best){best=len;seg=[ax,ay,bx,by]}
  }
  if(best>(mini?42:38)){
   let [ax,ay,bx,by]=seg
   g.translate(ax*.42+bx*.58,ay*.42+by*.58);g.rotate(Math.atan2(by-ay,bx-ax))
   g.beginPath();g.moveTo(5,0);g.lineTo(-4,-4);g.lineTo(-2,0);g.lineTo(-4,4);g.closePath()
   g.fillStyle=col;g.setLineDash([]);g.lineWidth=1;g.strokeStyle='#fff5de';g.stroke();g.fill()
  }
  g.restore()
 }
 for(let [a,j] of subset)if(a.s!==p.rows[at].s&&j!==at)line(a,j)
 for(let [a,j] of subset)if(a.s===p.rows[at].s&&j!==at)line(a,j)
 if(at>=0&&p.rows[at])line(p.rows[at],at)
 let active=p.rows[at],prior=-1
 for(let [a,j] of subset){
  if(!a.loc)continue
  if(!grouped.has(a.n))grouped.set(a.n,{a,j,ids:[],xy:screen(a.loc),first:a.s!==prior})
  let b=grouped.get(a.n);b.ids.push(j);prior=a.s
  if(j===at)Object.assign(b,{a,j,active:true})
 }
 let pins=[...grouped.values()],end=subset.at(-1)[1]
 // 稀疏地带优先保留醒目的孤立地名，避免所有文字集中在城市密集处。
 for(let a of pins)a.space=Math.min(100,...pins.filter(b=>a!==b).map(b=>Math.hypot(b.xy[0]-a.xy[0],b.xy[1]-a.xy[1])))
 pins.sort((a,b)=>score(b)-score(a))
 function score(v){return (v.active?10000:0)+(v.ids.includes(end)?400:0)+(v.first?75:0)+(v.ids.some(i=>Math.abs(i-at)===1)?160:0)+Math.min(6,v.ids.length)*21+(v.a.s===active.s?35:0)+v.space*.92-v.j*.02}
 const pad=tiny?3:5,bottom=mini?0:37
 const fitZ=lifeBounds(p,s,w,h,mini).z
 const room=Math.max(6,Math.min(23,Math.round(w*h/29000)))
 const limit=mini?6:Math.max(6,Math.ceil(room*Math.max(.55,Math.min(4,z/fitZ))))
 const touches=(x,y,r,t)=>blocked.some(([u,v,a,b])=>Math.abs(u-x)<a+r&&Math.abs(v-y)<t+b)
 for(let b of pins){
  let [u,v]=b.xy
  if(u<0||v<0||u>w||v>h||touches(u,v,mini?2:4,mini?2:4))continue
  b.shown=true
  let radius=b.active?(mini?6:8):mini?3.6:tiny?4:5.5
  blocked.push([u,v,radius+1,radius+1])
  targets.push({x:u,y:v,w:tiny?10:8,h:tiny?10:8,ids:b.ids})
 }
 // 为版图图例留出文字空间，不剔除行程节点。
 if(!mini&&realmOn&&c.getBoundingClientRect){
  const tag=by('lifeRealmInfo'),box=c.getBoundingClientRect()
  const r=tag.getBoundingClientRect()
  blocked.push([r.left-box.left+r.width/2,r.top-box.top+r.height/2,r.width/2+3,r.height/2+3])
 }
 for(let b of [...pins].reverse()){
  if(!b.shown)continue
  let [u,v]=b.xy,ink=lifeColor(b.a.s)
  if(b.active)circle(u,v,mini?7:11,'#ffedbdbc','#863215',1.6)
  circle(u,v,b.active?(mini?4.4:7):mini?3.3:tiny?4:5, b.a.approx?'#fff7de':ink,b.a.approx?ink:'#fff3d9',b.a.approx?2.2:1.6)
 }
 if(!mini)landBlockControls(c,blocked)
 let printed=0
 for(let b of pins){
  if(!b.shown||printed>=limit&&(mini||b.space<78||printed>=limit+4))continue
  let [u,v]=b.xy,t=(en&&!mini?b.a.en:b.a.n)||b.a.n,font=mini?11:b.active?(tiny?13:16):tiny?11:13
  let name=t
  g.font='bold '+font+'px "Microsoft YaHei",sans-serif'
  let r=g.measureText(name).width/2+pad,hh=font*.55+3,ex=b.active?13:7,ww=r+ex,ht=hh+ex
  const positions=[[ww,0],[-ww,0],[0,-ht],[0,ht],[ww,-ht],[ww,ht],[-ww,-ht],[-ww,ht]]
  if(!mini)for(let dy of [0,-21,21,-37,37])for(let sign of [1,-1])positions.push([sign*(ww+17),dy])
  for(let [dx,dy] of positions){
   let ix=u+dx,iy=v+dy
   if(ix-r<1||ix+r>w-1||iy-hh<2||iy+hh>h-bottom||touches(ix,iy,r,hh))continue
   if(!mini&&ix+r>w-51&&iy+hh>h-143)continue
   if(!mini&&lifeModal.classList?.contains?.('onlyMap')&&ix-r<114&&iy-hh<52)continue
   if(Math.abs(dx)>ww||Math.abs(dy)>ht){
    g.save();g.beginPath()
    let len=Math.hypot(dx,dy)
    g.moveTo(u+dx*6/len,v+dy*6/len);g.lineTo(ix-Math.sign(dx)*(r-1),iy)
    g.strokeStyle='#fffbebcc';g.lineWidth=2.4;g.stroke();g.strokeStyle='#5a452e';g.lineWidth=.9;g.stroke();g.restore()
   }
   if(b.active){
    g.fillStyle='#163f39';g.beginPath();g.roundRect(ix-r,iy-hh,r*2,hh*2,4);g.fill()
    label(name,ix,iy,font,'#fff5db','#163f39')
   }else label(name,ix,iy,font,'#183d39')
   printed++;blocked.push([ix,iy,r,hh]);targets.push({x:ix,y:iy,w:r,h:hh,ids:b.ids});break
  }
 }
 if(!mini){
  let base=z<.4?[[19,34.1,'地 中 海'],[28.6,34.1,'地 中 海'],[43,34.5,'两 河 流 域'],[31.5,38.7,'小 亚 细 亚'],[39.2,31.4,'叙 利 亚 沙 漠'],[32.3,28.8,'西 奈'],[35.9,25,'红 海'],[25.2,38,'爱 琴 海']]:[[34.42,32.35,'地 中 海'],[35.47,31.45,'死 海'],[35.58,32.8,'加利利海'],[35.99,31.4,'摩押山地'],[35.8,32.32,'基列地'],[35.52,32.06,'约但河'],[34.71,31.01,'南 地']]
  let seen=new Set()
  if(!en)for(let [a,b,t] of base){
   let [x,y]=screen([a,b]),r=t.length*7
   if(x>r&&x<w-r&&y>20&&y<h-52&&!(x+r>w-52&&y>h-150)&&!seen.has(t)&&!touches(x,y,r,9)){label(t,x,y,tiny?11:13,'#634a30','#f4e9caaf',false);seen.add(t);blocked.push([x,y,r,9])}
  }
  lifeHits=targets
 }
}
function lifeRedraw(){lifePaint(lifeMap,life,lifeStage,lifeAt)}
function lifeFit(){
 screenPan.life=false
 if(!life||!lifeMap.clientWidth)return
 lifeViewbox=lifeBounds(life,lifeStage,lifeMap.clientWidth,lifeMap.clientHeight);lifeRedraw()
}
function lifeZoom(factor,x=lifeMap.clientWidth/2,y=lifeMap.clientHeight/2){
 screenPan.life=true
 if(!lifeViewbox)return
 let a=lifeViewbox,z=Math.min(7,Math.max(lifeMap.clientWidth/15520,lifeMap.clientHeight/8280,a.z*factor))
 a.x+=(x-lifeMap.clientWidth/2)*(1/a.z-1/z);a.y+=(y-lifeMap.clientHeight/2)*(1/a.z-1/z);a.z=z;lifeClamp();lifeRedraw()
}
function lifeClamp(){
 let a=lifeViewbox,u=lifeMap.clientWidth/(2*a.z),v=lifeMap.clientHeight/(2*a.z)
 a.x=Math.max(-7120+u,Math.min(8400-u,a.x));a.y=Math.max(-4903.6+v,Math.min(3376.4-v,a.y))
}
function lifeHit(x,y){return lifeHits.find(t=>Math.abs(t.x-x)<=t.w&&Math.abs(t.y-y)<=t.h)}
let lifeDrag=null
lifeMap.onwheel=e=>{e.preventDefault();lifeZoom(Math.exp(-e.deltaY*.0016),e.offsetX,e.offsetY)}
lifeMap.onpointerdown=e=>{
 if(!lifeViewbox)return
 lifeDrag=[e.offsetX,e.offsetY,lifeViewbox.x,lifeViewbox.y]
 lifeMap.setPointerCapture?.(e.pointerId)
}
lifeMap.onpointermove=e=>{
 if(!lifeDrag){lifeMap.style.cursor=lifeHit(e.offsetX,e.offsetY)?'pointer':'grab';return}
 if(Math.hypot(e.offsetX-lifeDrag[0],e.offsetY-lifeDrag[1])>3)screenPan.life=true
 let a=lifeViewbox;a.x=lifeDrag[2]+(lifeDrag[0]-e.offsetX)/a.z;a.y=lifeDrag[3]+(lifeDrag[1]-e.offsetY)/a.z;lifeClamp();lifeRedraw()
}
lifeMap.onpointerup=e=>{
 let d=lifeDrag;lifeDrag=null
 if(!d||Math.hypot(d[0]-e.offsetX,d[1]-e.offsetY)>6)return
 if(landPick(lifeMap,e.offsetX,e.offsetY))return
 let hit=lifeHit(e.offsetX,e.offsetY)
 if(hit&&landUI)landClose()
 if(hit)lifeSelect(hit.ids[(hit.ids.indexOf(lifeAt)+1)%hit.ids.length])
}
lifeMap.onpointercancel=()=>lifeDrag=null
lifeMap.ondblclick=e=>lifeZoom(1.6,e.offsetX,e.offsetY)


const lifeModal=by('lifeView')
let findType='auto',findLetter='',findReturnMode=''
const lifeCategories=[...new Set(lives.map(p=>p.group))]
const quotedID=id=>'&quot;'+id+'&quot;'
const lifeIdentities={jacob:'以撒的儿子',james:'西庇太的儿子','james-jerusalem':'主的兄弟',joseph:'雅各的儿子','joseph-mary':'马利亚的丈夫',judah:'雅各的儿子',mary:'耶稣的母亲',john:'使徒',saul:'以色列王',paul:'大数人扫罗',philip:'传福音者','philip-apostle':'使徒'}
function lifeLabel(p,short=false){
 const role=lifeIdentities[p.id]||(short?'':p.group)
 return role?p.name+' · '+role:p.name
}
function lifeChoice(p){
 const narrow=window.innerWidth<=510
 const name=narrow&&!lives.some(other=>other!==p&&other.name===p.name)?p.name:lifeLabel(p)
 return '<option value="'+p.id+'">'+name+'</option>'
}
by('lifeWho').innerHTML=lifeCategories.map(g=>'<optgroup label="'+g+'">'+lives.filter(p=>p.group===g).map(lifeChoice).join('')+'</optgroup>').join('')
function showLife(id,j=0){
 const p=peopleById.get(id);if(!p||!p.rows[j])return
 halt();lifePause()
 if(!lifeModal.open){
  lifeFromFind=!!finder.open;lifeHash=location.hash
  if(finder.open){findLetter=q.value;findReturnMode=findType;finder.close()}
 }
 if(life!==p)personSheet=0
 life=p;lifeAt=j;lifeStage=-1
 by('lifeWho').value=id;by('lifeBack').textContent=kinResume?'‹ 人物志':window.innerWidth<=415?'‹ 返回':lifeFromFind?'‹ 返回查找':'‹ 人物目录'
 by('lifeHead').innerHTML='<div class="lifeEyebrow">'+p.group+'　·　'+p.rows.length+' 条记载</div><h1>'+p.name+' <small>'+p.en+'</small></h1><p>'+p.desc+'</p>'
 if(!lifeModal.open)lifeModal.showModal()
 try{history.replaceState(null,'','#life-'+id)}catch{}
 lifeRebuild();lifeFit();by('lifePane').scrollTop=0
}
function lifePause(){
 if(lifeClock!==null)clearInterval(lifeClock)
 lifeClock=null;by('lifePlay').textContent='播放'
}
lifeModal.onclose=()=>{
 if(lifeModal.open)return
 kinResume=null
 lifePause();lifeDrag=null;lifeModal.classList.toggle('onlyMap',false)
 if(location.hash.startsWith('#life-'))try{history.replaceState(null,'',lifeHash||'#all')}catch{}
 life=null
}
function returnToFind(){
 if(kinReturnLife())return
 lifeModal.close()
 if(lifeFromFind)search(findReturnMode==='people',findLetter,findReturnMode)
 else search(true)
}
function lifeRebuild(){
 let p=life,items=lifeRows(p,lifeStage)
 by('lifeTabs').innerHTML=['全部阶段',...p.stages].map((s,k)=>'<button aria-pressed="'+(k-1===lifeStage)+'" onclick="setLifeStage('+(k-1)+')">'+(k?'<i style="background:'+lifeColor(k-1)+'"></i>':'')+s+'</button>').join('')
 let keys=by('lifeTabs'),sel=keys.children[lifeStage+1]
 if(sel)keys.scrollLeft=Math.max(0,sel.offsetLeft-keys.clientWidth/2+sel.offsetWidth/2)
 by('lifeTrack').min=items[0][1];by('lifeTrack').max=items.at(-1)[1]
 let group=-1,html=''
 for(let [a,j] of items){
  if(a.s!==group){group=a.s;html+='<h3><i style="background:'+lifeColor(group)+'"></i>'+p.stages[group]+'</h3>'}
  html+='<button data-step="'+j+'" style="--route:'+lifeColor(a.s)+'" onclick="lifeSelect('+j+')"><span>'+pad(j+1)+'</span><b>'+a.n+'</b><small>'+lifeSource(a).r[0]+'</small><em>'+a.title+'</em></button>'
 }
 by('lifeRead').scrollTop=0;by('lifeStops').innerHTML=html;lifeRefresh()
}
function lifeRefresh(){
 syncLifeRealm()
 let a=life.rows[lifeAt],v=lifeSource(a),s=by('lifeTrack')
 s.value=lifeAt;s.disabled=+s.min===+s.max
 by('lifePrev').disabled=lifeAt<=+s.min;by('lifeNext').disabled=lifeAt>=+s.max
 by('lifePlay').disabled=s.disabled
 by('lifeCount').textContent=lifeStage<0?pad(lifeAt+1)+' / '+life.rows.length:'本段 '+(lifeAt-s.min+1)+' / '+(+s.max-s.min+1)
 s.setAttribute('aria-valuetext',a.n+'　'+a.title)
 const verses=[v.r,...(v.more||[])]
 by('lifeStory').innerHTML='<div class="lifeSnippet" style="--route:'+lifeColor(a.s)+'"><div><b>'+pad(lifeAt+1)+'　'+a.n+'</b>'+(a.loc?'':'<small>位置未定</small>')+'</div><p>'+a.title+'</p><div class="lifeReading">'+verses.map(passage).join('')+'</div></div>'
 document.querySelectorAll('#lifeStops button[data-step]').forEach(b=>{
  const on=+b.dataset.step===lifeAt;b.setAttribute('aria-current',String(on))
 })
 refreshPersonSheets()
}
function setLifeStage(s){
 if(!life||s< -1||s>=life.stages.length)return
 lifePause();lifeStage=s
 if(s>=0)lifeAt=life.rows.findIndex(a=>a.s===s)
 lifeRebuild();lifeFit()
}
function lifeSelect(j,auto=false){
 if(!life?.rows[j])return
 if(!auto)lifePause()
 if(lifeStage>=0&&life.rows[j].s!==lifeStage)return
 lifeAt=j;lifeRefresh()
 let pt=life.rows[j].loc,a=lifeViewbox
 if(pt&&a){
  let [x,y]=geoXY(pt)
  if(Math.abs(x-a.x)*a.z>lifeMap.clientWidth/2-20||Math.abs(y-a.y)*a.z>lifeMap.clientHeight/2-29){a.x=x;a.y=y}
 }
 lifeRedraw()
}
function lifeMove(n){lifeSelect(lifeAt+n)}
function lifePlay(){
 if(lifeClock!==null)return lifePause()
 let t=by('lifeTrack')
 if(t.disabled)return
 if(lifeAt>=+t.max)lifeSelect(+t.min)
 by('lifePlay').textContent='暂停'
 lifeClock=setInterval(()=>{lifeSelect(lifeAt+1,true);if(lifeAt>=+t.max)lifePause()},4800)
}
lifeModal.onkeydown=e=>{
 if(e.target.tagName==='SELECT'||e.target.type==='range'||e.target.classList?.contains('readHandle'))return
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();lifeMove(e.key==='ArrowRight'?1:-1)}
}
if(typeof ResizeObserver!=='undefined')new ResizeObserver(screenResizeLife).observe(lifeMap)
function search(people=false,term='',mode=''){
 halt();findType=mode||(people?'people':'auto');q.value=term
 if(!finder.open)finder.showModal()
 list()
 if(!people)q.focus()
}
function findSet(t,term){
 findType=t
 if(term!==undefined)q.value=term
 list()
}
function personMatches(k){
 let clean=k.replace(/(?:的一生|一生|的生平|生平|的足迹|足迹|的行程|行程|的轨迹|轨迹图|轨迹)$/,'')
 return lives.map(p=>{
  let n=norm(p.name),ali=[p.en,...p.aliases].map(norm)
  let score=!clean?1:n===clean?10:ali.includes(clean)?8:n.startsWith(clean)?6:n.includes(clean)?5:ali.some(a=>a.startsWith(clean))?4:ali.some(a=>a.includes(clean))?3:norm(p.group).includes(clean)?1:0
  return {p,score}
 }).filter(x=>x.score).sort((a,b)=>b.score-a.score).map(x=>x.p)
}
function lifeResult(p,feature=false){
 return kinLifeHit(p,feature,lifeResultBase(p,feature))
}
function lifeResultBase(p,feature=false){
 return '<button class="personResult'+(feature?' firstPerson':'')+'" onclick="showLife('+quotedID(p.id)+')"><b>'+lifeLabel(p,true)+' <small>'+p.group+'</small></b><strong>'+p.rows.length+' 条　↗</strong><span>'+p.desc+'</span>'+(feature?'<canvas id="lifePreview" aria-label="'+p.name+'的生平预览"></canvas><span class="lifeOpen">展开生平地图　→</span>':'')+'</button>'
}
function lifeReferenceResults(k){
 const m=k.match(/^(\D{1,3})(\d+)(?::(\d+)(?:[-–](\d+))?)?$/)
 if(!m)return []
 const [,book,ch,first,last]=m,rows=[]
 for(let p of lives)for(let [j,a] of p.rows.entries()){
  const source=lifeSource(a)
  const ref=[source.r,...(source.more||[])].find(([label,verses])=>{
   if(!label.startsWith(book+ch+':'))return false
   return !first||verses.some(([n])=>+n>=+first&&+n<=+(last||first))
  })
  if(ref)rows.push({p,j,a,ref})
 }
 return rows
}
function findShow(k,plain){
 const hits=k?kinMatches(k):[],all=k?kinMergeRoutes(k,hits):[],entries=lifeReferenceResults(k)
 const directPlace=k&&studyGazette.some(site=>site.words.includes(k))
 const asPerson=!k||hits.some(c=>kinScore(c,k)>=8)||!directPlace&&(all.length||hits.length||entries.length&&!plain)
 const mode=findType==='auto'?(asPerson?'people':'text'):findType
 const people=mode==='people'?all:[],top=k&&people.length?people[0]:null
 const el=by('results')
 let html=''
 by('findModes').innerHTML=[['people','人物'],['text','地点']].map(([id,n])=>'<button aria-pressed="'+(id===mode)+'" onclick="findSet('+quotedID(id)+')">'+n+'</button>').join('')
 if(mode==='people'&&entries.length){
  html+='<h3>经文中的人物足迹　·　'+entries.length+' 条</h3>'
  for(let {p,j,a,ref} of entries)html+='<button onclick="showLife('+quotedID(p.id)+','+j+')"><b>'+lifeLabel(p,true)+'　·　'+a.n+' ↗</b><small>'+ref[0]+'</small><span>'+a.title+'</span></button>'
 }
 if(top){
  html+='<h3>人物生平　·　'+people.length+' 人</h3>'
  if(people.length>1)html+='<div class="personOptions">'+people.slice(0,5).map(p=>'<button onclick="showLife('+quotedID(p.id)+')">'+lifeLabel(p)+'</button>').join('')+'</div>'
  html+=lifeResult(top,true)+people.slice(1).map(p=>lifeResult(p)).join('')
 }else if(!k&&mode==='people'){
  html+='<div class="lifeIntro">按时期浏览 '+lives.length+' 位人物，点姓名展开生平地图。</div>'
  for(let g of lifeCategories)html+='<h3>'+g+'</h3><div class="personGrid">'+lives.filter(p=>p.group===g).map(p=>'<button title="'+p.desc+'" onclick="showLife('+quotedID(p.id)+')">'+lifeLabel(p,true)+'</button>').join('')+'</div>'
 }else if(!k){
  html='<div class="lifeIntro">选择地点查看相关事件，也可以输入地名或经文章节。</div>'
  for(let [region,names] of [['迦南与周边',['耶路撒冷','希伯仑','伯利恒','示剑','耶利哥','示罗','撒玛利亚','拿撒勒','迦百农']],['埃及与古代近东',['西奈山','加低斯','吾珥','哈兰','大马色','尼尼微','巴比伦','书珊']],['地中海沿岸',['安提阿','居比路','以弗所','歌罗西','腓立比','帖撒罗尼迦','雅典','哥林多','罗马']]]){
   html+='<h3>'+region+'</h3><div class="personGrid">'+names.map(n=>'<button onclick="findSet(&quot;text&quot;,this.textContent)">'+n+'</button>').join('')+'</div>'
  }
 }
 if(mode==='text'&&k){
  const found=studySites(k)
  html=found.slice(0,4).map(a=>placeSearchLink(a)).join('')+plain
 }else if(!k&&mode==='text'){
  html='<button class="studyOffer" onclick="openPlace(studyByName.get(&quot;希伯仑&quot;)[0].id)">打开地点志　·　希伯仑等 '+studyGazette.length+' 处　→</button>'+html
 }else if(!k&&mode==='people'){
  html=kinShelf()+html
 }
 if(k&&mode==='people'){
  const more=hits.filter(c=>!kinRoute.has(c.id))
  if(more.length){
   const extra=kinSearchRows(more)
   html=top&&kinScore(more[0],k)>kinScore(kinById.get(kinCodes[top.id]),k)?extra+html:html+extra
  }
 }
 if(!html){
  const other=mode==='text'?'people':'text',possible=mode==='text'?all.length||hits.length||entries.length:plain
  html='<p>没有找到相关'+(mode==='text'?'地点':'人物')+'。</p>'+(possible?'<button onclick="findSet('+quotedID(other)+')">查看相关'+(other==='text'?'地点':'人物')+'　→</button>':'')
 }
 el.innerHTML=html
 el.scrollTop=0
 if(top&&finder.open&&typeof document.querySelector==='function'){
  let c=document.querySelector('#lifePreview')
  if(c)lifePaint(c,top,-1,0,true)
 }
}


const ntBookPattern=RegExp('('+Object.keys(ntBooks).join('|')+')(?=\\d)','g')
function norm(t){return t.toLowerCase().replaceAll('啟','启').replaceAll('約','约').replaceAll('约一','约壹').replaceAll('约二','约贰').replaceAll('约三','约叁').replaceAll('马耳他','米利大').replaceAll('克里特','革哩底').replaceAll('拔摩岛','拔摩海岛').replaceAll('大马士革','大马色').replaceAll('第一次传道','初次传道').replace(/[\s.·、]/g,'').replaceAll('：',':').replaceAll('西奈','西乃').replaceAll('约旦','约但').replaceAll('创世记','创').replaceAll('创世纪','创').replaceAll('使徒行传','徒').replaceAll('民数记','民').replaceAll('出埃及记','出').replaceAll('约书亚记','书').replaceAll('申命记','申').replaceAll('士师记','士').replaceAll('路得记','得').replaceAll('撒母耳记上','撒上').replaceAll('撒母耳记下','撒下').replaceAll('列王记下','王下').replaceAll('列王纪下','王下').replaceAll('耶利米书','耶').replaceAll('列王纪上','王上').replaceAll('列王记上','王上').replaceAll('以斯拉记','拉').replaceAll('尼希米记','尼').replaceAll('以斯帖记','斯').replaceAll('以斯贴记','斯').replaceAll('以西结书','结').replaceAll('但以理书','但').replaceAll('哈该书','该').replaceAll('撒迦利亚书','亚').replaceAll('马太福音','太').replaceAll('马可福音','可').replaceAll('路加福音','路').replaceAll('约翰福音','约').replaceAll('凯撒利亚','该撒利亚').replaceAll('亚历山太','亚力山太').replaceAll('三迦','珊迦').replace(/(\d+)章(?=\d)/g,'$1:').replace(/[章节]/g,'')}
function matches(x,k){
 let [r,j,n,ref,t,words]=x
 if(!k)return true
 if(r>=17&&/^\D{1,2}\d+(:\d+)?$/.test(k))return (' '+words+' ').includes(' '+k+' ')
 if(/^\d+$/.test(k))return (r<4||r>=17)&&+k===j+1
 if(/^(?:撒上|撒下|王上|王下|[耶士得民书申创徒出拉尼斯结但该亚太可路约])\d+(:\d+)?$/.test(k))return (' '+words+' ').includes(' '+k+' ')||(' '+words+' ').includes(' '+k+':')
 return norm((names[r]||scenes[r-6]?.[0]||'')+n+ref+t+words).includes(k)
}
function list(){
 let k=norm(q.value).replace(ntBookPattern,a=>ntBooks[a]),s='',start=ntPart>=0?ntPart+17:betweenIndex>=0?16:exileIndex>=0?14:splitYear?13:reign>=0?reign+6:estate>=0?4:current
 if(!k)return findShow(k,'')
 let when=k.match(/^(?:公元)?前?(\d{2,3})年?$/)
 if(when&&+when[1]>=586&&+when[1]<=931)s+='<button onclick="jumpDivYear('+Number(when[1])+')"><b>前 '+Number(when[1])+' 年　·　两国对照</b></button>'
 if(when)for(let [n,a] of exileEvents.entries())if(a.year===+when[1])s+='<button onclick="openExile('+n+')"><b>前 '+a.year+' 年　·　'+a.title+'</b><small>'+a.r[0]+'</small></button>'
 if(when)for(let [n,a] of betweenEvents.entries())if(a.year===+when[1])s+='<button onclick="openBetween('+n+')"><b>前 '+a.year+' 年　·　'+a.title+'</b><small>两约之间</small></button>'
 const direct=/\d/.test(k)?null:new Set(index.filter(x=>norm(x[2])===k))
 let related=''
 for(let r of [start,...[0,1,3,4,5,6,7,8,9,10,11,12,13,14,15,16,...ntParts.map((_,n)=>17+n)].filter(x=>x!==start)]){
 let matching=index.filter(x=>x[0]===r&&matches(x,k))
 for(let secondary of direct?.size?[false,true]:[false]){
 let found=direct?.size?matching.filter(x=>direct.has(x)!==secondary):matching
 if(!found.length)continue
 let block='<h3>'+(ntParts[r-17]?.name||names[r]||scenes[r-6]?.[0]||['北国 · 以色列','南国 · 犹大','南北国大事记','被掳与归回','归回 · 犹大诸城','两约之间'][r-11]||['十二支派分地与利未城','六座逃城'][r-4])+'　·　'+found.length+' 项</h3>'
 for(let [a,j,n,ref,t] of found){
 let cmd=r>=17?'openNT('+(r-17)+','+j+')':r===16?'openBetween('+j+')':r===15?'openExile(exileKeys.wall,&quot;judah&quot;,'+j+')':r===14?'openExile('+j+')':r===13?'jumpDivYear('+newsfeed[j].year+')':r>=11?'openMonarch('+(r-11)+','+j+')':r>=6?'enterReign('+(r-6)+','+j+')':r===5?'showLots(3,12,'+j+')':r===4?'showLots('+Math.max(2,tribes[j].phase)+','+j+')':'openRoute('+a+','+j+')'
 block+='<button class="'+((a>=17?ntPart===a-17&&ntRow===j:a===16?betweenIndex===j:a===14?exileIndex===j:a===15?exileTown===j:a>=6?reign===a-6&&episode===j:ntPart<0&&reign<0&&current===a&&j===at[a])?'picked':'')+'" onclick="'+cmd+'"><b>'+(r<4?pad(j+1)+'　':'')+(r===23?t:n)+'</b><small>'+ref+'</small><span>'+(r===23?n:t)+'</span></button>'}
 if(secondary)related+=block
 else s+=block
 }}
 if(related)s+='<details class="relatedPlaces"><summary>另有 '+(related.match(/<button/g)||[]).length+' 条记载提及这个地点</summary>'+related+'</details>'
 findShow(k,s)
}
q.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)$('results').querySelector('button')?.click()}
// 总轴按叙事分段。每个条目引用原来的行程、分地、王国或列王记录。
const historySections=[],historyStops=[],historyById=new Map()
const historySlider=by('historySlider'),historyDock=by('historyDock'),historyPath=by('historyPath')
let historyMode='',historyTimer=null,historyFrame=null,historyPending=null,historyPointer=false
function historySection(name,short,width,entries){
 const band=historySections.length,start=historySections.at(-1)?.end||0,end=start+width*100
 let first=historyStops.length
 historySections.push({name,short,width,start,end,first})
 for(let [n,item] of entries.entries()){
  let pos=Math.round(start+width*100*(n+.5)/entries.length)
  if(!first&&!n)pos=0
  if(end===10000&&n===entries.length-1)pos=end
  let stop={...item,band,pos,idx:historyStops.length}
  historyStops.push(stop)
  historyById.set(item.key,stop)
 }
}
function routeHistory(r){
 return routes[r].map((a,j)=>({key:'route'+r+'/'+j,title:a.n,ref:pad(j+1)+' / '+routes[r].length+'　'+a.r[0],go:()=>openRoute(r,j)}))
}
function crownHistory(r){
 return [-1,...chronicles[r].keys()].map(j=>{
  let a=chronicles[r][j]
  return {key:'age'+r+'/'+j,title:a?(r?a.n:a.person):scenes[r][1],ref:scenes[r][0]+'　'+(a?a.r[0]:scenes[r][2]),go:()=>enterReign(r,j)}
 })
}
historySection('亚伯拉罕','列祖',6,routeHistory(0))
historySection('出埃及与旷野','旷野',9,routeHistory(1))
// 书 13 至 21 的分地与行程合读，书 24 的示剑之约收束全段。旧的深链接不变。
const joshuaRoutes=routeHistory(3)
const joshuaLands=turnNames.map((a,j)=>({key:'lot'+j,title:a,ref:turnRefs[j],go:()=>showLots(j)}))
const joshuaArc=[...joshuaRoutes.slice(0,13),joshuaLands[0],joshuaRoutes[13],joshuaLands[1],joshuaRoutes[14],...joshuaLands.slice(2),joshuaRoutes[15]]
historySection('约书亚时期','约书亚',10,joshuaArc)
function joshuaStrip(){
 document.querySelectorAll('#card .joshSwitch').forEach(b=>b.remove())
 const t=currentHistory(),start=historyById.get('route3/0').idx
 const buttons=joshuaArc.map((a,n)=>'<button class="period '+(n===t.idx-start?'here':'')+'" style="--c:'+(a.key.startsWith('lot')?'#93642c':'#a32745')+'" title="'+a.ref+'" onclick="historySeek('+(start+n)+')">'+pad(n+1)+' '+a.title+'</button>').join('')
 timeStrip(buttons,t.idx-start)
 by('card').insertAdjacentHTML('afterbegin','<div class="joshSwitch"><button aria-pressed="'+(estate<0)+'" onclick="openRoute(3)">进入迦南</button><button aria-pressed="'+(estate>=0)+'" onclick="showLots()">支派分地</button><button onclick="showLife(&quot;joshua&quot;)">约书亚生平 ↗</button></div>')
}
function joshuaPlay(){
 const end=historyById.get('route3/15').idx
 if(currentHistory().idx===end)historySeek(historyById.get('route3/0').idx)
 timer=setInterval(()=>{historyStep(1,'play');if(currentHistory().idx>=end)halt()},7200)
 by('play').textContent='暂停'
}
historySection('士师','士师',5,crownHistory(0))
historySection('联合王国','三王',7,[1,2,3,4].flatMap(crownHistory))
historySection('南北国','两国',7,newsfeed.map(a=>({key:'year'+a.year,title:a.title,ref:'前 '+a.year+' 年　'+a.r[0],go:()=>showSplit(a.year)})))
historySection('被掳与归回','归回',7,exileEvents.map((a,j)=>({key:'exile/'+j,title:a.title,ref:(a.year?'约前 '+a.year+' 年':a.n)+'　'+a.r[0],go:()=>openExile(j)})))
historySection('两约之间','两约',6,betweenEvents.map((a,j)=>({key:'between/'+j,title:a.title,ref:a.when,go:()=>openBetween(j)})))
ntParts.slice(0,6).forEach((part,p)=>historySection(
 ['福音书','初期教会','初行','二行','三行','往罗马'][p],
 ['福音','教会','初行','二行','三行','罗马'][p],
 [11,7,6,6,6,7][p],
 part.rows.map((a,j)=>({key:ntKey(p,j),title:a.title,ref:(a.sites.length?a.n+'　':'')+a.r[0],go:()=>openNT(p,j)}))
))
const historyEnd=historyStops.length-1
function currentHistory(){
 if(wide)return null
 if(ntPart>=0)return historyById.get(ntKey(ntPart,ntRow))
 if(betweenIndex>=0)return historyById.get('between/'+betweenIndex)
 if(exileIndex>=0)return historyById.get('exile/'+exileIndex)
 if(splitYear)return historyById.get('year'+chronicleAt(splitYear).year)
 if(reign>=0)return historyById.get('age'+reign+'/'+episode)
 if(estate>=0)return historyById.get('lot'+estate)
 return historyById.get('route'+current+'/'+i)
}
function historyPosition(t){
 if(!t)return 0
 if(!splitYear)return t.pos
 // 局部年表选到两个大事节点之间时，保持总轴上的相对位置。
 const prev=chronicleAt(splitYear),next=newsfeed[newsfeed.indexOf(prev)+1]
 if(!next||prev.year===splitYear)return t.pos
 return Math.round(t.pos+(historyStops[t.idx+1].pos-t.pos)*(prev.year-splitYear)/(prev.year-next.year))
}
function historyAt(v){
 let band=historySections.findIndex(s=>v<s.end)
 if(band<0)return historyStops[historyEnd]
 let lo=historySections[band].first,hi=(historySections[band+1]?.first||historyStops.length)-1
 while(lo<hi){
  let m=(lo+hi)>>1
  if(v*2<historyStops[m].pos+historyStops[m+1].pos)hi=m
  else lo=m+1
 }
 return historyStops[lo]
}
function historyInk(v){
 historyPath.style.setProperty('--elapsed',v/100+'%')
 historyPath.style.setProperty('--tip-x',Math.max(0,Math.min(100,v/100))+'%')
}
function syncHistory(){
 const t=currentHistory(),v=historyPosition(t)
 updateRealmPanel()
 historySlider.disabled=false
 historyDock.classList.toggle('atOverview',wide)
 let title=t?.title||'历史全景',ref=t?.ref||'拖动金色滑块，按经文顺序读图'
 if(exileIndex>=0&&exileTown>=0){
  let a=returnTowns[exileTown];title=a.n;ref='犹大诸城　'+a.r[0]
 }else if(exileIndex>=0&&exileView==='compare'){title='三次归回';ref='巴比伦、书珊 → 耶路撒冷'}else if(splitYear){
  if(royalsSide>=0){
   let king=thrones[royalsSide][kingId]
   title=king.n;ref='前 '+splitYear+' 年　'+king.r[0]
  }else if(chronicleAt(splitYear).year!==splitYear){
   title='前 '+splitYear+' 年';ref='南北国列王对照'
  }
 }else if(estate>=0&&picked>=0){
  let a=town>=0?refuges[town]:tribes[picked]
  title=a.n;ref=t.title+'　'+a.r[0]
 }
 let label=t?historySections[t.band].name+' · '+title:'历史全景'
 by('historyNow').textContent=title
 by('historyRef').textContent=ref
 by('historyReadout').title=label+'　'+ref
 historySlider.setAttribute('aria-valuetext',label+'　'+ref)
 if(!historyPointer&&historyMode!=='scrub'){
  historySlider.value=v
  historyInk(v)
 }
 document.querySelectorAll('#historyNames button').forEach((b,n)=>b.setAttribute('aria-current',String(n===t?.band)))
 if(!wide){
  by('back').disabled=t.idx===0
  by('forward').disabled=t.idx===historyEnd
 }
}
function setHistoryPlay(active){
 by('historyPlay').setAttribute('aria-label',active?'暂停通史连播':'通史连播')
 by('historyAction').textContent=active?'暂停连播':'通史连播'
 by('historyGlyph').textContent=active?'Ⅱ':'▶'
 by('historyPlay').title=active?'暂停通史连播':'从当前位置连续播放各时期'
 by('historyPlay').setAttribute('aria-pressed',String(active))
}
function stopHistory(){
 if(historyMode)return
 if(historyTimer!==null){
  clearInterval(historyTimer);historyTimer=null;setHistoryPlay(false)
 }
 if(historyFrame!==null){cancelAnimationFrame(historyFrame);historyFrame=null}
 historyPending=null
}
function historySeek(index,mode='jump'){
 let t=historyStops[index]
 if(!t||historySlider.disabled)return
 if(mode!=='play')halt()
 historyMode=mode
 try{
  if(mode==='scrub'||mode==='key'||mode==='play'&&holdScale)timelineMove(t.go)
  else t.go()
 }finally{historyMode=''}
}
function historyStep(delta,mode='jump'){
 const t=currentHistory()
 let idx=t?t.idx+delta:0
 if(delta<0&&splitYear&&splitYear!==chronicleAt(splitYear).year)idx=t.idx
 historySeek(Math.max(0,Math.min(historyEnd,idx)),mode)
}
function toggleHistory(){
 let active=historyTimer!==null
 halt()
 if(active||historySlider.disabled)return
 if(wide||currentHistory().idx===historyEnd)historySeek(0,'play')
 historyTimer=setInterval(()=>{
  historyStep(1,'play')
  if(currentHistory()?.idx===historyEnd)halt()
 },6800)
 setHistoryPlay(true)
}
function historyApply(){
 historyFrame=null
 let t=historyPending
 historyPending=null
 if(!t)return
 if(currentHistory()!==t||betweenCompare||exileIndex>=0&&(exileTown>=0||exileView!==(exileEvents[exileIndex].close?'judah':'world'))||splitYear&&(royalsSide>=0||splitYear!==chronicleAt(splitYear).year)||estate>=0&&picked>=0)
  historySeek(t.idx,'scrub')
}
function historyInput(){
 let v=+historySlider.value,t=historyAt(v)
 historyInk(v)
 by('historyTip').textContent=historySections[t.band].name+' · '+t.title
 by('historyTip').hidden=false
 historyPending=t
 if(historyFrame===null)historyFrame=requestAnimationFrame(historyApply)
}
function historyFinish(){
 if(historyFrame!==null)cancelAnimationFrame(historyFrame)
 if(historyPointer&&!historyPending&&wide)historyPending=historyAt(+historySlider.value)
 historyApply()
 historyPointer=false
 by('historyTip').hidden=true
 syncHistory()
}
function historyKey(e){
 if(!['ArrowRight','ArrowLeft','ArrowUp','ArrowDown','Home','End','PageUp','PageDown',' '].includes(e.key))return
 e.preventDefault();e.stopPropagation()
 if(e.key===' ')return toggleHistory()
 if(e.key==='Home'||e.key==='End')return historySeek(e.key==='Home'?0:historyEnd,'key')
 if(e.key.startsWith('Page')){
  let band=(currentHistory()?.band??-1)+(e.key==='PageDown'?1:-1)
  return historySeek(historySections[Math.min(historySections.length-1,Math.max(0,band))].first,'key')
 }
 historyStep(['ArrowRight','ArrowUp'].includes(e.key)?1:-1,'key')
}
function initHistory(){
 by('historyNames').innerHTML=historySections.map((s,n)=>
  '<button type="button" aria-label="'+s.name+'" title="'+s.name+' · 跳到本段开头" style="width:'+s.width+'%" onclick="historySeek('+s.first+')"><span>'+s.name.replace('初次','<span class="historyLong">初次</span>')+'</span><small>'+s.short+'</small></button>').join('')
 by('historyTicks').innerHTML=historySections.map(s=>'<i style="left:'+s.start/100+'%"></i>').join('')+'<i style="left:100%"></i>'
 historySlider.onpointerdown=()=>{beginTimeline();historyPointer=true}
 historySlider.oninput=historyInput
 historySlider.onchange=historyFinish
 historySlider.onpointerup=()=>{if(historyPointer)historyFinish()}
 historySlider.onpointercancel=historyFinish
 historySlider.onblur=()=>{if(historyPointer||historyPending)historyFinish()}
 historySlider.onkeydown=historyKey
}
initHistory()

// 阅读栏的三个视图共用原有条目和经文，保留年表、跳转与各专题的专用控件。
let mainSheet=0,personSheet=0,readerBand=-1,readWidth=0
const readLabels=['事件','经文','背景']
const chapterNames=['亚伯拉罕','出埃及与旷野','约书亚与分地','士师时代','联合王国','南北国','被掳与归回','两约之间','福音书','初期教会','保罗第一次传道','保罗第二次传道','保罗第三次传道','保罗往罗马']
function enterChapter(n){
 by('journeys').close();mainSheet=0
 historySeek(historySections[n].first)
}
function menuOpen(id){
 halt()
 const dialog=by(id)
 if(id==='journeys'){
  let now=currentHistory()?.band
  by('chapterList').innerHTML=[['旧约与两约之间',0,8],['新约 · 福音书与使徒行传',8,14]].map(([label,start,end])=>
   '<section><b>'+label+'</b>'+chapterNames.slice(start,end).map((name,m)=>{
    let n=start+m
    return '<button aria-current="'+(n===now)+'" onclick="enterChapter('+n+')"><small>'+pad(n+1)+'</small>'+name+'</button>'
   }).join('')+'</section>').join('')
 }
 dialog.showModal()
 dialog.scrollTop=0
}
function changeLabels(){
 en=!en;by('lang').setAttribute('aria-pressed',String(en))
 by('atlasSettings').close();draw()
}
function toggleFull(){
 if(document.fullscreenElement)document.exitFullscreen()
 else document.documentElement.requestFullscreen?.().catch(()=>{})
}
function onlyMap(value){
 const person=lifeModal.open,host=person?lifeModal:document.body
 let active=value===undefined?!host.classList.contains('onlyMap'):value
 host.classList.toggle('onlyMap',active)
 if(active)by(person?'restoreLife':'restoreMain').focus({preventScroll:true})
 else (person?lifeModal.querySelector('.lifeOnly'):document.querySelector('.onlyMapBtn')).focus({preventScroll:true})
}
function fillTabs(el,forLife){
 el.innerHTML=readLabels.map((s,n)=>'<button onclick="'+(forLife?'personRead':'mainRead')+'('+n+')">'+s+'</button>').join('')
}
function selectTab(el,n){
 for(let [j,b] of [...el.children].entries())b.setAttribute('aria-pressed',String(j===n))
}
function mainRead(n){
 let card=by('card'),tabs=by('mainTabs')
 mainSheet=tabs.children[n].disabled?0:n
 card.dataset.page=mainSheet
 selectTab(tabs,mainSheet)
 card.scrollTop=0
}
function centerStep(){
 let line=by('line'),b=line.querySelector?.('.here')
 if(!b||!b.offsetWidth||!line.clientWidth)return
 line.scrollLeft=b.offsetLeft+(b.offsetWidth-line.clientWidth)/2
}
function refreshMainSheets(){
 if(!document.createElement)return
 const card=by('card'),tabs=by('mainTabs'),h=currentHistory(),band=h?.band??-1
 by('showChapters').setAttribute('aria-pressed',String(!wide))
 by('showAll').setAttribute('aria-pressed',String(wide))
 by('showChapters').title=wide?'选择历史阶段':chapterNames[band]
 by('mast').dataset.route=wide?'全景':chapterNames[band]
 if(band!==readerBand)mainSheet=0
 readerBand=band
 tabs.hidden=wide
 card.querySelectorAll('.readerContext,.readerVerseTitle,.readCite,.siteCite').forEach(x=>x.remove())
 if(wide){card.dataset.page='0';return}
 // 讲稿中的纯文字说明也属于事件页。
 for(let child of Array.from(card.childNodes))if(child.nodeType===3&&child.textContent.trim()){
  let p=document.createElement('p');p.textContent=child.textContent;child.replaceWith(p)
 }
 let first=null
 for(let node of card.children){
  let page=0
  if(node.querySelector('.verse')||node.matches('.periodReading')){
   page=1
   if(!first)first=node
  }else if(node.matches('.muted,.dateHelp,.periodSources,.periodLook,.chartNote')||node.matches('details')&&node.querySelector('summary')?.textContent.includes('人物与关系'))page=2
  node.dataset.sheet=page
 }
 let head=card.querySelector('h1')?.textContent||h?.title||''
 if(first){
  const ref=first.querySelector('.brass')?.firstChild?.textContent?.trim()||'经文'
  first.insertAdjacentHTML('beforebegin','<button data-sheet="0" class="readCite" onclick="mainRead(1)"><span>'+ref+'</span> 阅读经文　→</button>')
  card.insertAdjacentHTML('afterbegin','<h2 data-sheet="1" class="readerVerseTitle">'+head+'</h2>')
  if(first.tagName==='DETAILS')first.open=true
 }
 let here=studyHere()
 if(here){
  const anchor=card.querySelector('.readCite,h1')
  anchor?.insertAdjacentHTML('afterend','<button data-sheet="0" class="siteCite" onclick="openCurrentPlace()">地点志　·　'+here.site.n+'　↗</button>')
 }
 let [name,note]=dynasties[realmKey()]
 let place=card.querySelector('.ntWhere,.returnBy,.eventStamp,.where')?.firstChild?.textContent.trim().replace(/\s*·\s*$/,'')
 let heading=chapterNames[band]+(place?'　·　'+place:'')
 let ctxHTML='<div class="readerContext" data-sheet="2"><div class="brass">'+heading+'</div><h2>'+head+'</h2><h3>'+name+'</h3><p>'+note+'</p>'
 card.insertAdjacentHTML('afterbegin',ctxHTML+'</div>')
 tabs.children[1].disabled=!first;tabs.children[1].title=first?'和合本与平行经文':'本页没有独立经文，请先选择具体事件'
 mainRead(mainSheet)
 centerStep()
}
function personRead(n){
 const view=by('lifeRead')
 personSheet=n;view.dataset.page=n;selectTab(by('personTabs'),n)
 view.scrollTop=0
 if(n===0){
  let b=by('lifeStops').querySelector('[aria-current=true]')
  if(!b)return
  let y=b.getBoundingClientRect().top-view.getBoundingClientRect().top
  if(y+b.offsetHeight>view.clientHeight||y>view.clientHeight*.55)view.scrollTop=Math.max(0,y-38)
 }
}
function personStop(j){
 if(lifeStage!==-1&&life.rows[j].s!==lifeStage)setLifeStage(-1)
 lifeSelect(j);personRead(0)
}
function refreshPersonSheets(){
 if(!document.createElement)return
 const a=life.rows[lifeAt],ref=lifeSource(a),scroll=by('lifeRead'),old=scroll.scrollTop
 const current=by('lifeStops').querySelector('button[aria-current=true]')
 by('lifeStops').querySelector('.placeActions')?.remove()
 current?.insertAdjacentHTML('afterend','<div class="placeActions" style="--route:'+lifeColor(a.s)+'"><button onclick="personRead(1)">读经 →</button>'+(a.loc?'<button onclick="openBioPlace()">地点志 →</button>':'<small>地点未定</small>')+'</div>')
 const info=life.rows.map((b,j)=>[b,j]).filter(([b])=>a.n===b.n)
 let label=!a.loc?'地点未定，未在图上标点':a.approx?'空心标记表示约址或区域':'实心标记表示地图上的地点'
 by('lifeContext').innerHTML='<div class="brass">'+life.stages[a.s]+'</div><h2>'+a.n+'</h2><p>'+label+'。'+(info.length>1?'此处共 '+info.length+' 条记载，点选即可切换。':'')+'</p>'+info.map(([b,j])=>'<button aria-current="'+(j===lifeAt)+'" onclick="personStop('+j+')"><b>'+pad(j+1)+'　'+lifeSource(b).r[0]+'</b>'+b.title+'</button>').join('')
 const tab=by('personTabs')
 tab.children[1].title=[ref.r,...(ref.more||[])].map(v=>v[0]).join(' · ')
 personRead(personSheet)
 if(!personSheet){
  const b=by('lifeStops').querySelector('[aria-current=true]')
  if(!b)return
  scroll.scrollTop=old
  let pos=b.getBoundingClientRect(),box=scroll.getBoundingClientRect()
  if(pos.top<box.top||pos.bottom+32>box.bottom)scroll.scrollTop+=pos.top-box.top-36
 }
}
// 根据当前地图上实际可见的工具、图例和还原按钮留出标注空间。
function mapExclusions(fallback){
 if(!map.getBoundingClientRect)return fallback
 let box=map.getBoundingClientRect(),out=[]
 for(let control of document.querySelectorAll('#tools,#key,.scale,#layerLegend,#drift,#restoreMain,#map .landSwitch,#map .landRuler')){
  let r=control.getBoundingClientRect()
  if(r.width&&r.height)out.push([r.left-box.left-5,r.top-box.top-5,r.width+10,r.height+10])
 }
 return out
}
function adjustWidth(w){
 let max=Math.min(750,Math.floor(window.innerWidth*.55))
 readWidth=w===0?0:Math.round(Math.max(288,Math.min(max,w)))
 document.documentElement.style.setProperty('--reader-width',readWidth?readWidth+'px':'clamp(320px,29vw,480px)')
 for(let name of ['mainHandle','lifeHandle']){
  let bar=by(name);bar.setAttribute('aria-valuemin','288');bar.setAttribute('aria-valuemax',max)
  bar.setAttribute('aria-valuenow',readWidth||Math.max(320,Math.min(480,Math.round(innerWidth*.29))))
 }
}
function setupHandle(bar){
 let from=null
 bar.onpointerdown=e=>{
  if(e.button!==0)return
  from=[e.clientX,bar.parentElement.offsetWidth]
  bar.setPointerCapture(e.pointerId);bar.classList.add('dragging')
 }
 bar.onpointermove=e=>{if(from)adjustWidth(from[1]+from[0]-e.clientX)}
 bar.onlostpointercapture=bar.onpointercancel=()=>{from=null;bar.classList.remove('dragging')}
 bar.ondblclick=()=>adjustWidth(0)
 bar.onkeydown=e=>{
  if(!['ArrowLeft','ArrowRight','Home','Enter'].includes(e.key))return
  e.preventDefault();e.stopPropagation()
  adjustWidth(e.key==='Home'||e.key==='Enter'?0:bar.parentElement.offsetWidth+(e.key==='ArrowLeft'?24:-24))
 }
}
if(document.createElement&&document.body){
 fillTabs(by('mainTabs'),false);fillTabs(by('personTabs'),true)
 by('personTabs').innerHTML+='<button class="kinJump" title="人物简介与关系图谱" onclick="openKin(kinCodes[life.id])">人物志 ↗</button>'
 setupHandle(by('mainHandle'));setupHandle(by('lifeHandle'));adjustWidth(0)
 for(let d of document.querySelectorAll('.atlasPop'))d.onclick=e=>{
  let r=d.getBoundingClientRect()
  if(e.target===d&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))d.close()
 }
 window.addEventListener('resize',()=>{adjustWidth(readWidth);requestAnimationFrame(centerStep)})
 document.addEventListener('keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||e.isComposing||e.target.matches('input:not([type=range]),textarea,select,[contenteditable]'))return
  if(document.querySelector('dialog[open]:not(#lifeView)'))return
  const host=lifeModal.open?lifeModal:document.body
  if(e.key==='Escape'&&host.classList.contains('onlyMap')||!e.repeat&&e.key.toLowerCase()==='m'){
   e.stopPropagation();e.preventDefault();onlyMap()
  }
 },true)
 lifeModal.addEventListener('cancel',e=>{if(lifeModal.classList.contains('onlyMap')){e.preventDefault();onlyMap(false)}})
}


// 同一个地点可以是行程节点和收信地。后者不参与时间轴，也不参与路线连线。
const churchGroups=[
 {title:'保罗写给众教会的信',label:'保罗书信',ink:'#6e3679',on:true,part:6,rows:[0,1,2,3,4,5,6,7,8]},
 {title:'彼得前书所列五地',label:'彼得前书',ink:'#116767',on:false,part:6,rows:[15]},
 {title:'启示录七教会',label:'七教会',ink:'#994315',on:false,part:7,rows:[1,2,3,4,5,6,7]}
]
function churchPlaces(groups=churchGroups.filter(g=>g.on)){
 const places=new Map()
 for(let g of groups)for(let i of g.rows){
  const row=ntParts[g.part].rows[i]
  for(let n of row.sites){
   if(!places.has(n))places.set(n,{ink:g.ink,area:g===churchGroups[1]||n==='加拉太',entries:[]})
   places.get(n).entries.push({g,row,i})
  }
 }
 return places
}
function churchLegend(){
 if(!ntPaul.includes(ntPart))return ''
 const groups=churchGroups.filter(g=>g.on)
 return groups.map(g=>'<b style="color:'+g.ink+'">'+(g===churchGroups[1]?'◇':'◆')+' '+g.label+'</b>').join('')
}
function switchLetters(i,enabled){
 churchGroups[i].on=enabled
 by('churchGroup'+i).hidden=!enabled
 by('showChurches').disabled=!churchGroups.some(g=>g.on)
 ntTools();draw()
}
function churchDirectory(){
 halt()
 const dlg=by('ntSupplement')
 let list=churchGroups.map((g,i)=>{
  const items=Array.from(churchPlaces([g]),([n,t])=>{
   const names=t.entries.map(({row})=>g.part===7?row.r[0]:row.title).join('、')
   return '<button class="letterLink" onclick="readChurch('+quotedID(n)+')"><b style="color:'+g.ink+'">'+(t.area?'◇ ':'◆ ')+n+'</b><span>'+names+'　›</span></button>'
  }).join('')
  return '<section><label><input type="checkbox" '+(g.on?'checked':'')+' onchange="switchLetters('+i+',this.checked)">'+g.title+'</label><div id="churchGroup'+i+'" '+(g.on?'':'hidden')+'>'+items+'</div></section>'
 }).join('')
 dlg.innerHTML='<div class="row"><h2>收信教会</h2><button onclick="by(&quot;ntSupplement&quot;).close()">返回地图 ×</button></div><p>点地名读信，勾选要显示的地点。◆ 表示城市，◇ 表示区域。书信按收信地汇集，写作年代与当前行程未必相同。</p><div class="letterList">'+list+'</div><div class="letterActions"><button id="showChurches" '+(churchGroups.some(g=>g.on)?'':'disabled')+' onclick="fitChurches()">查看全部收信地</button><button onclick="by(&quot;ntSupplement&quot;).close();ntFit()">返回本段行程</button><button onclick="ntDirectory(6)">全部书信 ›</button></div>'
 if(!dlg.open)dlg.showModal()
 dlg.scrollTop=0
}
function readChurch(name){
 const t=churchPlaces().get(name)
 if(!t)return
 halt()
 const dlg=by('ntSupplement')
 dlg.innerHTML='<div class="row"><button onclick="churchDirectory()">‹ 收信教会</button><button onclick="by(&quot;ntSupplement&quot;).close()">返回地图 ×</button></div><h2>'+name+(t.area?' · 区域示意':'')+'</h2><div class="letterActions">'+t.entries.map(({row},j)=>'<button onclick="by(&quot;letterText'+j+'&quot;).scrollIntoView()">'+row.title+'</button>').join('')+'<button onclick="fitChurches('+quotedID(name)+')">在地图上定位</button></div>'+t.entries.map(({row},j)=>'<article id="letterText'+j+'"><h3>'+row.title+'</h3><p>'+row.note+'</p>'+compareScripture(row)+'</article>').join('')
 if(!dlg.open)dlg.showModal()
 dlg.scrollTop=0
}
function fitChurches(n){
 const pts=n?[ntSite(n)]:Array.from(churchPlaces().keys(),ntSite)
 if(!pts.length)return
 by('ntSupplement').close()
 let xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1])
 const l=Math.min(...xs),r=Math.max(...xs),t=Math.min(...ys),b=Math.max(...ys)
 const z=n?Math.max(k,.75):Math.min(1.3,Math.max(140,W-126)/Math.max(1,r-l),Math.max(90,H-156)/Math.max(1,b-t))
 camera((l+r)/2,(t+b)/2-7/z,z)
}
function letterDiamond(x,y,t,r){
 ctx.save();ctx.beginPath();ctx.moveTo(x,y-r);ctx.lineTo(x+r,y);ctx.lineTo(x,y+r);ctx.lineTo(x-r,y);ctx.closePath()
 ctx.fillStyle=t.ink;ctx.strokeStyle='#fff7df';ctx.lineWidth=3;ctx.stroke();ctx.fill()
 if(t.area){ctx.fillStyle='#fff7df';ctx.translate(x,y);ctx.rotate(Math.PI/4);ctx.fillRect(-r*.31,-r*.31,r*.62,r*.62)}
 ctx.restore()
}
// 双指缩放和单指拖动分开处理，松开第二指时不触发地点点击。
function bindPinch(canvas,scale,cancelDrag){
 if(!canvas.addEventListener)return
 const fingers=new Map()
 let pinching=false,last=0
 function handle(e){
  if(e.pointerType!=='touch')return
  const down=e.type==='pointerdown',up=e.type==='pointerup'||e.type==='pointercancel'||e.type==='lostpointercapture'
  if(!down&&!fingers.has(e.pointerId))return
  if(up)fingers.delete(e.pointerId)
  else fingers.set(e.pointerId,[e.offsetX,e.offsetY])
  if(fingers.size>=2)pinching=true
  if(!pinching)return
  e.stopImmediatePropagation()
  if(e.cancelable)e.preventDefault()
  if(down&&canvas.hasPointerCapture&&!canvas.hasPointerCapture(e.pointerId)){
   try{canvas.setPointerCapture(e.pointerId)}catch{}
  }
  cancelDrag()
  if(fingers.size===2){
   const [[x,y],[u,v]]=fingers.values(),d=Math.hypot(x-u,y-v)
   if(!down&&!up&&last>3&&d>3)scale(d/last,(x+u)/2,(y+v)/2)
   last=d
  }else last=0
  if(!fingers.size)pinching=false
 }
 for(let event of ['pointerdown','pointermove','pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(event,handle,{capture:true,passive:false})
}
bindPinch(map,zoom,()=>drag=null)
bindPinch(lifeMap,lifeZoom,()=>lifeDrag=null)

// 只收录明确关联到地图条目的记载，正文中提到的其他地名不自动归入当地。
const studyPeriods=['列祖','出埃及与旷野','约书亚与分地','士师','联合王国','南北国','被掳与归回','两约之间','福音书','初期教会','第一次传道','第二次传道','第三次传道','往罗马','书信与七教会']
const studyGazette=[],studyByName=new Map(),studyByRow=new WeakMap(),studyByHistory=new Map()
const siteNotes={
 '希伯仑':'从幔利的帐棚、麦比拉的墓地，到迦勒所得的地业，再到大卫受膏作王，可以沿着同一座城读下去。',
 '伯利恒':'路得在这里拾穗，撒母耳在耶西家膏立大卫。福音书又把读者带回耶稣降生的这座城。',
 '耶路撒冷':'从大卫取得锡安、所罗门建殿，到城陷、归回和修墙，再到耶稣受难与初期教会，可按时期选读。',
 '示剑':'亚伯拉罕在这里筑坛，约书亚在这里召聚百姓。后来，以色列众人来这里拥立罗波安，王国随之分裂。',
 '隐基底':'在旷野逃亡的记载中，扫罗和大卫的路线在这里交会。可对读《撒母耳记上》二十三、二十四章。',
 '书珊':'以斯帖与末底改的经历发生在这座王城。尼希米在这里听到了耶路撒冷城墙毁坏的消息。',
 '巴比伦':'从犹大人被掳，到但以理在王前事奉，再到归回的队伍启程，沿经文观察这座城的变化。',
 '以弗所':'这里有保罗在亚西亚的传道记载，也可对读以弗所书和启示录中给以弗所教会的信。',
 '哥林多':'保罗在这里与亚居拉、百基拉同住做工。可将《使徒行传》的记载与哥林多前后书对读。',
 '叙利亚的安提阿':'门徒初次被称为基督徒的地方，也是巴拿巴和扫罗受差遣的教会所在地。',
 '彼西底的安提阿':'保罗和巴拿巴从旁非利亚上行至此，在会堂讲道。请与叙利亚的安提阿区分。',
 '红海边':'过海的记载与民数记三十三章所列以琳之后的营地分开标注，两处位置都只能示意。',
 '亚哈瓦河':'以斯拉在河边招聚同行的人，宣告禁食。河流的位置有不同看法，图中仅标出大致方位。',
 '何珥山':'亚伦在这里把圣衣交给以利亚撒。此山有不同候选址，图中只标其中一处。',
 '吉甲':'这个地名见于不同阶段。部分记载的具体位置有争议，请结合上下文辨认。'
}
const studyAliases={'希伯仑':['基列亚巴','基列亚巴城','Hebron'],'耶路撒冷':['耶路撒冷城','Jerusalem'],'书珊':['苏萨','Susa','Shushan'],'西乃的旷野':['西奈旷野','西乃旷野'],'米利大':['马耳他','Malta'],'该撒利亚':['海滨的该撒利亚','Caesarea']}
const studyBooks='创 出 利 民 申 书 士 得 撒上 撒下 王上 王下 代上 代下 拉 尼 斯 伯 诗 箴 传 歌 赛 耶 哀 结 但 何 珥 摩 俄 拿 弥 鸿 哈 番 该 亚 玛 太 可 路 约 徒 罗 林前 林后 加 弗 腓 西 帖前 帖后 提前 提后 多 门 来 雅 彼前 彼后 约壹 约贰 约叁 犹 启'.split(' ')
function studyOrder(a){
 const m=a.r?.[0].match(/^(\D+)(\d+):(\d+)/)
 return m?studyBooks.indexOf(m[1])*1000000+(+m[2])*1000+(+m[3]):1e9
}
function studyPersonBand(p,a,j){
 if(a.src)return 8+Math.min(a.src[0],6)
 const ref=lifeSource(a).r[0],b=lifeRealmKey(p,j)
 if(ref.startsWith('启'))return 14
 if(p.id==='paul')return [9,10,11,12,13][a.s]
 if(p.id==='barnabas'&&a.s===1)return 10
 if(p.id==='mark'&&j>=2&&j<5)return 10
 if(p.id==='timothy')return j<4?11:j<6?12:14
 if(/^(太|可|路|约)\d/.test(ref))return 8
 if(p.group==='福音书'||p.group==='使徒与初期教会')return 9
 if(b==='early')return /^创/.test(ref)?0:/^书/.test(ref)?2:1
 if(Number.isInteger(b))return b===0?3:4
 if(p.group==='被掳与归回'||p.id==='jeremiah'&&a.s===1)return 6
 return 5
}
function studyAdd(n,loc,english,band,src,extra={}){
 if(!n||!loc||!Number.isFinite(loc[0])||!Number.isFinite(loc[1]))return
 if(n==='海滨的该撒利亚')n='该撒利亚'
 // 候选址相差较远时保留各自条目。不同经文中的同名城不凭名称强行合并。
 const list=studyByName.get(n)||[]
 let site=['埃及','汛的旷野','利非订','何珥山','亚哈瓦河'].includes(n)?list[0]:list.find(q=>Math.hypot(q.loc[0]-loc[0],q.loc[1]-loc[1])<.105)
 if(!site){
  site={id:studyGazette.length,n,loc:loc.slice(0,2),en:english||'',aliases:new Set(studyAliases[n]||[]),rows:[],people:new Set(),bands:[],approx:!!extra.approx}
  studyGazette.push(site);list.push(site);studyByName.set(n,list)
 }
 if(!site.en&&english)site.en=english
 if(english)site.aliases.add(english)
 if(!extra.approx&&!['埃及','汛的旷野','利非订','何珥山','亚哈瓦河','吉甲','米斯巴'].includes(n))site.approx=false
 const row={site,band,src,title:src.title||src.area||n,...extra}
 site.rows.push(row)
 if(row.person)site.people.add(row.person)
 if(row.raw)studyByRow.set(row.raw,row)
 if(row.key)studyByHistory.set(row.key,row)
 return row
}
function studyYearKey(year){
 for(const [y,key] of [[860,'core'],[733,'rise'],[723,'north'],[672,'assyria'],[656,'memphis'],[627,'assyria'],[613,'decline'],[606,'fall']])if(year>=y)return key
 return 'babylon'
}
function collectStudy(){
 for(const person of lives)person.rows.forEach((a,j)=>{
  const src=lifeSource(a)
  studyAdd(a.n,a.loc,a.en,studyPersonBand(person,a,j),src,{person,j,raw:a,approx:a.approx,title:a.title,layer:lifeRealmKey(person,j)})
 })
 for(const r of [0,1,3])routes[r].forEach((a,j)=>{
  const loc=r===0?sites[a.key]:r===1?a.pos?.[0]:a.loc
  studyAdd(a.n,loc,a.en,r===3?2:r,a,{key:'route'+r+'/'+j,layer:'early',approx:r===1||!!a.approx})
 })
 refuges.forEach((a,j)=>studyAdd(a.n,a.loc,a.en,2,a,{title:'逃城 · '+a.area,layer:'early',go:()=>showLots(3,12,j)}))
 chronicles.forEach((l,r)=>l.forEach((a,j)=>studyAdd(a.n,a.loc,a.en,r?4:3,a,{key:'age'+r+'/'+j,layer:r,approx:a.kind==='region'})))
 newsfeed.forEach(a=>studyAdd(a.n,divPlaces[a.n],divPlaces[a.n]?.[2],5,a,{key:'year'+a.year,layer:studyYearKey(a.year),year:a.year}))
 thrones.forEach((l,r)=>l.forEach((a,j)=>studyAdd(a.site,divPlaces[a.site],divPlaces[a.site]?.[2],5,a,{title:(r?'犹大':'以色列')+' · '+a.n+'在位',go:()=>openMonarch(r,j),layer:studyYearKey(a.begin),year:a.begin})))
 exileEvents.forEach((a,j)=>studyAdd(a.n,exileSites[a.n],exileSites[a.n]?.[2],6,a,{key:'exile/'+j,layer:j<5?'babylon':j<12?'cyrus':'persia',year:a.year}))
 returnTowns.forEach((a,j)=>studyAdd(a.n,a.loc,a.en,6,a,{go:()=>openExile(exileKeys.wall,'judah',j),layer:'persia'}))
 betweenEvents.forEach((a,j)=>studyAdd(a.n,betweenSites[a.n],betweenSites[a.n]?.[2],7,a,{key:'between/'+j,layer:betweenRealmKey(j),period:j,year:a.year}))
 ntParts.forEach((part,p)=>part.rows.forEach((a,j)=>{
  for(const name of a.sites){
   const loc=ntPlaces[name]
   studyAdd(name,loc,loc?.[2],8+Math.min(p,6),a,{key:p<6&&name===a.n?ntKey(p,j):null,go:p<6?()=>openNT(p,j):null,approx:loc?.[3],layer:p===0&&j<6?'herod':p===0||p===1&&j<20?'gospel':'apostle',title:p===6&&j>8?a.title+' · 地理背景':a.title})
  }
 }))
 for(const site of studyGazette){
  site.rows.sort((a,b)=>a.band-b.band||(a.band===7?a.period-b.period:a.band===14?studyOrder(a.src)-studyOrder(b.src):a.year&&b.year?b.year-a.year:studyOrder(a.src)-studyOrder(b.src)))
  site.bands=[...new Set(site.rows.map(a=>a.band))]
  const groups=new Map()
  for(const a of site.rows){
   const key=a.band+'_'+(a.src.r?.[0]||a.title)+(a.band===7?a.title:'')
   if(!groups.has(key))groups.set(key,[])
   groups.get(key).push(a)
  }
  site.entries=[...groups.values()]
  site.words=[site.n,site.en,...site.aliases].filter(Boolean).map(norm)
  site.label=site.n==='红海边'?(site.rows.some(a=>a.key==='route1/5')?'红海边 · 以琳之后的营地':'红海边 · 过海记载'):site.n+((studyByName.get(site.n)||[]).length>1?' · '+studyPeriods[site.bands[0]]:'')
 }
}
function studySites(term){
 const k=norm(term)
 return studyGazette.filter(s=>s.words.some(t=>t.includes(k))).sort((a,b)=>Number(b.words.includes(k))-Number(a.words.includes(k))||b.bands.length-a.bands.length||b.entries.length-a.entries.length||a.n.localeCompare(b.n,'zh'))
}
function studyHere(){
 if(wide)return null
 if(exileIndex>=0&&exileView==='judah'&&exileTown>=0)return studyByName.get(returnTowns[exileTown].n)?.[0]?.rows.find(a=>a.src===returnTowns[exileTown])
 if(splitYear&&royalsSide>=0){
  const a=thrones[royalsSide][kingId]
  return studyByName.get(a.site)?.[0]?.rows.find(r=>r.src===a)
 }
 if(estate===3&&town>=0)return studyByName.get(refuges[town].n)?.[0]?.rows.find(a=>a.src===refuges[town])
 return studyByHistory.get(currentHistory()?.key)
}
collectStudy()

const studyCanvas=by('studyMap'),studyColors=['#00645e','#a53a24']
let studyBox,studyHits=[],studyDrag=null
function studyFit(){
 screenPan.study=false
 if(!study)return
 const w=studyCanvas.clientWidth,h=studyCanvas.clientHeight
 if(!w||!h)return
 if(study.mode==='place'){
  const [x,y]=geoXY(study.site.loc)
  studyBox={x,y,z:Math.min(w/415,h/340,2.3)}
 }else{
  const points=[]
  for(const r of study.roads)for(const xy of r.path)points.push(geoXY(xy))
  for(const m of study.pins)points.push(geoXY(m.site.loc))
  if(!points.length)points.push(geoXY([35.2,31.8]))
  let x=points.map(v=>v[0]),y=points.map(v=>v[1]),l=Math.min(...x),r=Math.max(...x),t=Math.min(...y),b=Math.max(...y)
  studyBox={x:(l+r)/2,y:(t+b)/2,z:Math.min(Math.max(120,w-(w<500?98:150))/Math.max(90,r-l),Math.max(85,h-(h<350?92:130))/Math.max(105,b-t),3.8)}
 }
 drawStudy()
}
function studyZoom(ratio,x=studyCanvas.clientWidth/2,y=studyCanvas.clientHeight/2){
 screenPan.study=true
 if(!studyBox)return
 const {clientWidth:w,clientHeight:h}=studyCanvas
 const f=studyBox,z=Math.min(7,Math.max(w/15520,h/8280,f.z*ratio))
 f.x+=(x-w/2)*(1/f.z-1/z);f.y+=(y-h/2)*(1/f.z-1/z);f.z=z
 drawStudy()
}
function revealStudySite(site){
 const [x,y]=geoXY(site.loc),f=studyBox
 if(Math.abs(x-f.x)*f.z>studyCanvas.clientWidth/2-58||Math.abs(y-f.y)*f.z>studyCanvas.clientHeight/2-58){f.x=x;f.y=y}
}
function drawStudy(){
 if(!study||!studyBox||!by('studyView').open)return
 const c=studyCanvas,w=c.clientWidth,h=c.clientHeight,g=c.getContext('2d'),d=Math.min(2,devicePixelRatio||1)
 if(!w||!h||!land.width)return
 if(c.width!==Math.round(w*d))c.width=Math.round(w*d)
 if(c.height!==Math.round(h*d))c.height=Math.round(h*d)
 g.setTransform(d,0,0,d,0,0)
 const f=studyBox
 f.z=Math.max(f.z,w/15520,h/8280)
 const z=f.z,a=w/2/z,b=h/2/z
 f.x=Math.max(-7120+a,Math.min(8400-a,f.x));f.y=Math.max(-4903.6+b,Math.min(3376.4-b,f.y))
 const tx=w/2-f.x*z,ty=h/2-f.y*z,pos=ll=>{let [x,y]=geoXY(ll);return [tx+x*z,ty+y*z]}
 const small=w<580||h<365,pair=study.mode==='pair',focus=study.site,mask=study.mask
 g.fillStyle='#efe5c9';g.fillRect(0,0,w,h)
 g.drawImage(land,...pos([-15,59]),15520*z,8280*z)
 if(z>.18&&tx<w&&ty<h&&tx+1200*z>0&&ty+900*z>0&&needLocalTerrain()){g.globalAlpha=Math.min(1,(z-.18)/.32);g.drawImage(localTerrain(),tx,ty,1200*z,900*z);g.globalAlpha=1}
 if(landUnder(c,g,pos,z,32.35-f.y/184))return
 if(realmOn&&study.layer){
  let {key,groups}=study.layer
  if(Number.isInteger(key))drawReignLands(key,1,g,pos)
  else paintBlocs(groups,g,pos,tx,ty,z)
 }
 studyHits=[]
 const used=[],box=c.getBoundingClientRect()
 for(let id of ['studyZoom','studyLegend','studyLayer']){
  const r=by(id).getBoundingClientRect()
  if(r.width&&r.height)used.push([r.x-box.x+r.width/2,r.y-box.y+r.height/2,r.width/2+3,r.height/2+3])
 }
 landBlockControls(c,used)
 const free=(x,y,r,t)=>x-r>1&&y-t>1&&x+r<w-1&&y+t<h-1&&!used.some(([u,v,l,m])=>Math.abs(u-x)<l+r&&Math.abs(v-y)<m+t)
 function line(pts,col,width,dashes=[]){
  g.beginPath();pts.forEach(([x,y],j)=>j?g.lineTo(x,y):g.moveTo(x,y))
  g.setLineDash(dashes);g.lineWidth=width;g.strokeStyle=col;g.stroke();g.setLineDash([])
 }
 function dot(x,y,r,col,edge='#fff7d9',lw=1.6){
  g.beginPath();g.arc(x,y,r,0,2*Math.PI);g.fillStyle=col;g.fill();g.lineWidth=lw;g.strokeStyle=edge;g.stroke()
 }
 function label(x,y,t,sz,color,edge){
  g.font='bold '+sz+'px "Microsoft YaHei",sans-serif';g.fillStyle=color
  if(edge){g.lineWidth=3.4;g.strokeStyle=edge;g.strokeText(t,x,y)}
  g.fillText(t,x,y)
 }
 g.lineJoin='round';g.lineCap='round';g.textAlign='center';g.textBaseline='middle'
 if(pair){
  // 每条线只连接同一人物同一段记载的先后位置。
  for(let base of [true,false])for(let {side,path,from,to} of study.roads){
   if(mask!==-1&&mask!==side)continue
   const pts=path.map(pos),near=focus&&(from===focus||to===focus)
   g.globalAlpha=!focus||near?.94:.39
   line(pts,base?'#fff2d7':studyColors[side],(near?3.4:small?1.8:2.4)+(base?2.1:0),side?[7,5]:[])
   if(!base&&near){
    let [x,y]=pts.at(-2),[u,v]=pts.at(-1)
    if(Math.hypot(x-u,y-v)>46){
     g.save();g.translate(.4*x+.6*u,.4*y+.6*v);g.rotate(Math.atan2(v-y,u-x))
     line([[-4,-3],[2,0],[-4,3]],studyColors[side],2.6);g.restore()
    }
   }
  }
  g.globalAlpha=1
 }
 const pins=pair?study.pins.map(m=>({...m})):studyGazette.map(site=>({site}))
 const shown=[]
 for(const pin of pins){
  const [x,y]=pos(pin.site.loc)
  pin.x=x;pin.y=y;pin.hot=pin.site===focus
  pin.rank=(pin.hot?100000:0)+(pin.both?10000:0)+(pin.end?3000:0)+pin.site.bands.length*30+Math.min(60,pin.site.entries.length)
 }
 pins.sort((a,b)=>b.rank-a.rank)
 for(let m of pins){
  const {site,x,y,both,hot}=m
  if(pair&&mask!==-1&&!m.sides[mask].length)continue
  const r=hot?8:both?6:small?3.3:4.4
  if(!hot&&(!free(x,y,r+(both?1:3),r+(both?1:3))||!pair&&shown.length>(small?22:50)))continue
  if(x<0||x>w||y<0||y>h)continue
  let color=pair?(both?'#864d12':studyColors[m.sides[0].length?0:1]):'#174f46'
  if(hot)dot(x,y,r+5,'#fee9a2b8','#703812',1.5)
  if(both){
   dot(x,y,r+1.5,'#ffd881','#633b1c',1.3)
   dot(x,y,r-2.1,hot?'#86430e':'#fff8da','#8a4e11',1.1)
  }else dot(x,y,r,site.approx&&!hot?'#fff9df':color,site.approx&&!hot?color:'#fff9df',1.7)
  used.push([x,y,r+2,r+2]);studyHits.push({x,y,w:11,h:11,site});shown.push({...m,r,color})
 }
 let total=0
 for(let {site,x,y,r,color,hot,both} of shown){
  if(!hot&&!both&&total>Math.max(9,w*h/19000))break
  let str=en&&site.en?site.en:site.n,sz=hot?(small?14:17):small?11:both?14:13
  g.font='bold '+sz+'px "Microsoft YaHei",sans-serif'
  const rw=g.measureText(str).width/2+(hot?8:4),rh=sz*.5+(hot?6:4),dx=rw+r+(hot?8:4),dy=r+rh+5
  let options=[[dx,0],[-dx,0],[0,-dy],[0,dy],[dx,-dy],[-dx,-dy],[dx,dy],[-dx,dy]]
  if(hot||both)for(let sy of [-44,44,-66,66])for(let sx of [0,dx,-dx])options.push([sx,sy])
  for(let [u,v] of options){
   let X=x+u,Y=y+v
   if(!free(X,Y,rw,rh))continue
   if(Math.abs(v)>dy||u&&v)line([[x+Math.sign(u)*r,y+Math.sign(v)*r],[X-Math.sign(u)*(rw-2),Y]],'#49452caf',1)
   if(hot){g.fillStyle=color;g.beginPath();g.roundRect(X-rw,Y-rh,2*rw,2*rh,4);g.fill()}
   label(X,Y,str,sz,hot?'#fff8df':color,hot?null:'#fff4d8')
   used.push([X,Y,rw,rh]);studyHits.push({x:X,y:Y,w:rw,h:rh,site});total++;break
  }
 }
 const drawn=new Set(shown.map(m=>m.site.n))
 for(const [lng,lat,cn,eng,water,rot=0] of terrainLabels){
  if(drawn.has(cn)||z<.34&&lng>33&&lng<37&&lat<34&&lat>28)continue
  const [x,y]=pos([lng,lat]),str=en?eng:cn,sz=small?10:13,r=str.length*sz*.53,t=sz*.7
  const ww=Math.abs(r*Math.cos(rot))+Math.abs(t*Math.sin(rot)),hh=Math.abs(t*Math.cos(rot))+Math.abs(r*Math.sin(rot))
  if(!free(x,y,ww,hh))continue
  used.push([x,y,ww,hh]);drawn.add(cn);g.save();g.translate(x,y);g.rotate(rot)
  label(0,0,str,sz,water===1?'#fffce7':water?'#1d5a70':'#764e2a',water===1?'#15516c89':'#fff2c798');g.restore()
 }
}
function studyHit(x,y){return studyHits.find(t=>Math.abs(x-t.x)<=t.w&&Math.abs(y-t.y)<=t.h)}
if(document.createElement){
 studyCanvas.onwheel=e=>{e.preventDefault();studyZoom(Math.exp(-e.deltaY*.0016),e.offsetX,e.offsetY)}
 studyCanvas.onpointerdown=e=>{
  if(!studyBox)return
  studyDrag=[e.offsetX,e.offsetY,studyBox.x,studyBox.y]
  studyCanvas.setPointerCapture?.(e.pointerId)
 }
 studyCanvas.onpointermove=e=>{
  if(!studyDrag){studyCanvas.style.cursor=studyHit(e.offsetX,e.offsetY)?'pointer':'grab';return}
  if(Math.hypot(e.offsetX-studyDrag[0],e.offsetY-studyDrag[1])>3)screenPan.study=true
  studyBox.x=studyDrag[2]+(studyDrag[0]-e.offsetX)/studyBox.z;studyBox.y=studyDrag[3]+(studyDrag[1]-e.offsetY)/studyBox.z;drawStudy()
 }
 studyCanvas.onpointerup=e=>{
  const d=studyDrag;studyDrag=null
  if(!d||Math.hypot(d[0]-e.offsetX,d[1]-e.offsetY)>6)return
  if(landPick(studyCanvas,e.offsetX,e.offsetY))return
  const hit=studyHit(e.offsetX,e.offsetY)
  if(hit&&landUI)landClose()
  if(hit)selectStudySite(hit.site.id)
 }
 studyCanvas.onpointercancel=()=>studyDrag=null
 bindPinch(studyCanvas,studyZoom,()=>studyDrag=null)
 new ResizeObserver(screenResizeStudy).observe(studyCanvas)
}

let study=null,studyTrail=[],studyItems=[]
const studyView=by('studyView')
function placeSearchLink(site){
 return '<button class="studyOffer" onclick="openPlace('+site.id+')"><b>地点志　·　'+site.label+'　↗</b><small>'+site.bands.length+' 个时期</small><span>'+(site.modern?landAlias(site.modern)+'<br>':'')+site.bands.map(t=>studyPeriods[t]).join(' · ')+'</span></button>'
}
function studyPush(){
 if(!study)return
 studyTrail.push({state:{...study},box:{...studyBox},top:by('studyRead').scrollTop,left:by('studyFilters').scrollLeft})
 if(studyTrail.length>45)studyTrail.shift()
}
function closeStudy(){
 if(studyView.classList.contains("mapSolo"))screenStudyOnly(false)
 studyView.close()
 study=null;studyTrail=[];studyItems=[];studyBox=null;studyDrag=null;studyHits=[]
}
function studyBack(){
 const old=studyTrail.pop()
 if(old?.rootKin){closeStudy();kinRestore(old.rootKin);return}
 if(!old)return closeStudy()
 study=old.state;studyBox=old.box
 renderStudy(false)
 by('studyRead').scrollTop=old.top;by('studyFilters').scrollLeft=old.left
 if(old.kin)kinRestore(old.kin)
}
function launchStudy(state){
 halt();lifePause();studyPush();study=state
 if(!studyView.open)studyView.showModal()
 renderStudy(true)
}
function openPlace(id,hint){
 const site=studyGazette[id]
 if(site)launchStudy({mode:'place',site,band:hint?.band??-1,record:null,hint:hint||site.entries[0][0]})
}
function openBioPlace(){
 const row=studyByRow.get(life.rows[lifeAt])
 if(row)openPlace(row.site.id,row)
}
function openCurrentPlace(){
 const row=studyHere()
 if(!wide&&!row){chooseSite();return}
 openPlace((row?.site||studyByName.get('希伯仑')[0]).id,row)
}
function chooseSite(){
 by('siteQuery').value='';listStudySites()
 by('sitePicker').showModal();by('siteQuery').focus()
}
function listStudySites(){
 const root=by('pickSites'),key=by('siteQuery').value.trim()
 const found=studySites(key)
 root.innerHTML=(key?'':'<div class="suggestSites">'+['希伯仑','耶路撒冷','示剑','伯利恒','书珊','哥林多'].map(n=>'<button onclick="pickSite('+studyByName.get(n)[0].id+')">'+n+'</button>').join('')+'</div>')+found.map(a=>'<button class="siteListRow" onclick="pickSite('+a.id+')"><b>'+a.label+'</b><span>'+(a.modern?a.modern.cn:a.en)+'</span><small>'+a.bands.length+' 个时期</small></button>').join('')||'<p>没有匹配地点，请换一个地名或英文拼写。</p>'
 root.scrollTop=0
}
function pickSite(id){by('sitePicker').close();if(study?.site?.id!==id)openPlace(id)}
function matchPeople(pair,stages){
 const pins=new Map(),roads=[],unmapped=[]
 pair.forEach((p,side)=>{
  const list=lifeRows(p,stages[side])
  for(let [a,j] of list){
   const row=studyByRow.get(a)
   if(!row){unmapped.push({person:p,j,raw:a,src:lifeSource(a),title:a.title,layer:lifeRealmKey(p,j)});continue}
   const site=row.site
   if(!pins.has(site))pins.set(site,{site,sides:[[],[]],both:false,end:false})
   const pin=pins.get(site)
   pin.sides[side].push(row);pin.both=pin.sides.every(v=>v.length>0)
   if(j===list[0][1]||j===list.at(-1)[1])pin.end=true
   if(j>list[0][1]){
    const path=lifeRoute(p,j)
    if(path.length>1)roads.push({side,path,from:studyByRow.get(p.rows[j-1])?.site,to:site})
   }
  }
 })
 const arr=[...pins.values()]
 const shared=arr.filter(m=>m.both)
 // 优先展示两份记载都较早涉及的地点，不假设双方同步到访。
 const first=m=>Math.max(...m.sides.map((rows,i)=>rows[0].j/pair[i].rows.length))
 shared.sort((a,b)=>first(a)-first(b))
 return {pins:arr,common:shared,roads,unmapped}
}
function preferredPartner(p){
 const defaults=[['saul','david'],['abraham','jacob'],['moses','joshua'],['elijah','elisha'],['daniel','nehemiah'],['ezra','nehemiah'],['paul','barnabas'],['peter','john'],['jesus','peter'],['ruth','naomi'],['esther','mordecai'],['david','jonathan']]
 const named=defaults.find(([a,b])=>p.id===a||p.id===b)
 if(named)return peopleById.get(named.find(k=>k!==p.id))
 const score=q=>new Set(q.rows.map(r=>studyByRow.get(r)?.site).filter(site=>site?.people.has(p))).size*10+(p.group===q.group?1:0)
 return lives.filter(q=>q!==p).sort((a,b)=>score(b)-score(a))[0]
}
function pairState(pair,stages){
 const matches=matchPeople(pair,stages)
 return {mode:'pair',pair,stages,...matches,onlyCommon:!!matches.common.length,mask:-1,site:null,record:null}
}
function openPair(id='saul',other){
 const p=peopleById.get(id),q=peopleById.get(other)||preferredPartner(p)
 if(!p||!q||p===q)return
 const state=pairState([p,q],[!study&&lifeModal.open&&life===p?lifeStage:-1,-1])
 if(study?.mode==='place'&&state.common.some(x=>x.site===study.site))state.site=study.site
 launchStudy(state)
}
function changePair(side,id,stage=-1){
 const pair=study.pair.slice(),stages=study.stages.slice()
 if(id){
  const p=peopleById.get(id)
  if(!p||p===pair[1-side])return
  pair[side]=p
 }
 stages[side]=stage;studyPush()
 study=pairState(pair,stages);renderStudy(true)
}
function pairChoice(p,side){
 const opts=lifeCategories.map(g=>'<optgroup label="'+g+'">'+lives.filter(q=>q.group===g).map(q=>'<option value="'+q.id+'" '+(p===q?'selected':study.pair[1-side]===q?'disabled':'')+'>'+(innerWidth<=510&&!lives.some(a=>a!==q&&a.name===q.name)?q.name:lifeLabel(q,true))+'</option>').join('')+'</optgroup>').join('')
 return '<select aria-label="对照人物'+(side+1)+'" onchange="changePair('+side+',this.value)">'+opts+'</select>'
}
function setStudyPeriod(band){
 study.band=band;study.record=null
 study.hint=study.site.rows.find(a=>band===-1||a.band===band)
 renderStudyPanel();syncStudyLayer()
 by('studyFilters').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.value)===band)))
}
function selectStudySite(id){
 if(study.mode==='place'){if(study.site.id!==id)openPlace(id);return}
 const site=studyGazette[id]
 if(!site||site===study.site)return
 studyPush();study.site=site;study.record=null;study.mask=-1;revealStudySite(site);renderStudy(false)
}
function focusPairSite(id){
 if(study.site?.id!==id)return selectStudySite(id)
 const [x,y]=geoXY(study.site.loc)
 studyBox.x=x;studyBox.y=y;drawStudy()
}
function studyList(common){
 study.site=null;study.record=null;study.onlyCommon=common;study.mask=-1
 renderStudy(false)
}
function studyMask(n){
 study.mask=study.mask===n?-1:n
 renderStudyLegend();syncStudyLayer()
}
function studyToggle(){toggleRealm();syncStudyLayer()}
function studyActive(){
 if(study.mode==='pair'&&study.mask>=0){
  const side=study.mask,person=study.pair[side]
  if(study.record?.person===person)return study.record
  const pin=study.pins.find(m=>m.site===study.site&&m.sides[side].length)||study.common[0]||study.pins.find(m=>m.sides[side].length)
  return pin?.sides[side][0]||study.unmapped.find(a=>a.person===person)
 }
 if(study.record)return study.record
 if(study.mode==='place')return study.hint
 const pin=study.pins.find(m=>m.site===study.site)||study.common[0]||study.pins[0]
 return pin?.sides.flat()[0]||study.unmapped[0]
}
function syncStudyLayer(){
 const a=studyActive(),info=by('studyLayer')
 by('studyToggle').setAttribute('aria-pressed',String(realmOn))
 info.hidden=!realmOn||!a
 if(!info.hidden){
  const layer=describeRealm(a.layer,a.person,a.j)
  if(a.year||a.period!==undefined)layer.groups=currentBlocs(a.layer,a.year||0,a.period??-1)
  study.layer=layer
  writeRealmInfo(info,layer)
  if(study.mode==='pair'&&a.person)info.querySelector('b').prepend(a.person.name+' · ')
  info.title='着色依据　'+(a.src.r?.[0]||a.src.when||'所选记载')+'　'+info.title
 }
 drawStudy()
}
function renderStudyLegend(){
 by('studyLegend').innerHTML=study.mode==='place'?'<span>● 所选地点　○ 约址或区域</span>':study.pair.map((p,j)=>'<button style="--ink:'+studyColors[j]+'" aria-pressed="'+(study.mask===j)+'" onclick="studyMask('+j+')" title="单看或恢复两条路线"><i></i>'+p.name+'</button>').join('')+'<span>◉ 共同地点</span>'
}
function renderStudy(fit){
 const pair=study.mode==='pair'
 studyView.dataset.mode=study.mode
 by('studyTitle').textContent=pair?'人物对照':'地点志'
 by('studyChoose').innerHTML=pair?pairChoice(study.pair[0],0)+'<span>与</span>'+pairChoice(study.pair[1],1):'<button id="placeChoice" onclick="chooseSite()">'+study.site.label+'　⌕</button>'
 const filters=by('studyFilters')
 filters.innerHTML=pair?study.pair.map((p,side)=>'<label style="--ink:'+studyColors[side]+'"><i></i><select aria-label="'+p.name+'的生平阶段" onchange="changePair('+side+',null,+this.value)">'+['全部阶段',...p.stages].map((t,j)=>'<option value="'+(j-1)+'" '+(j-1===study.stages[side]?'selected':'')+'>'+p.name+' · '+t+'</option>').join('')+'</select></label>').join(''):[-1,...study.site.bands].map(b=>'<button value="'+b+'" aria-pressed="'+(study.band===b)+'" onclick="setStudyPeriod('+b+')">'+(b<0?'全部时期':studyPeriods[b])+'</button>').join('')
 filters.scrollLeft=0
 const active=filters.querySelector('[aria-pressed=true]')
 if(active)filters.scrollLeft=Math.max(0,active.offsetLeft-filters.offsetLeft-filters.clientWidth/2+active.offsetWidth/2)
 renderStudyLegend();renderStudyPanel()
 if(fit)studyBox=null
 syncStudyLayer()
 if(fit)studyFit()
}
function studyRecord(i){
 const rec=studyItems[i]
 if(!rec)return
 studyPush();study.record=rec.a;study.group=rec.list
 if(study.mode==='pair'&&rec.a.site){study.site=rec.a.site;study.mask=-1;revealStudySite(study.site);renderStudyLegend()}
 renderStudyPanel();syncStudyLayer()
}
function studyRow(a,list=[a],color=''){
 const idx=studyItems.push({a,list})-1
 const names=[...new Set(list.filter(b=>b.person).map(b=>lifeLabel(b.person,true)))]
 const head=names.length?names.join('、'):a.src.when||a.src.tag||studyPeriods[a.band]
 return '<button class="studyRow" onclick="studyRecord('+idx+')" style="--ink:'+(color||'#206252')+'"><small><b>'+head+'</b><em>'+(a.src.r?.[0]||'背景')+'</em></small><span>'+a.title+'</span></button>'
}
function siteEntries(site){
 let html='',last=-1
 for(const list of site.entries){
  const a=list.find(a=>a.key)||list[0]
  if(study.band!==-1&&a.band!==study.band)continue
  if(a.band!==last){last=a.band;html+='<h3 class="periodHeading">'+studyPeriods[last]+'</h3>'}
  html+=studyRow(a,list)
 }
 return html
}
function studyPairCard(pin){
 const {site,sides}=pin
 return '<section class="pairPlace"><div><button class="focusPlace" title="在地图上定位" onclick="focusPairSite('+site.id+')">'+(pin.both?'◉ ':'')+site.n+'</button><button class="studyJump" onclick="openPlace('+site.id+')">地点志 ↗</button></div>'+sides.map((rows,j)=>rows.map(a=>studyRow(a,[a],studyColors[j])).join('')).join('')+'</section>'
}
function goStudySource(i){
 const a=study.group[i]
 if(a.person&&studyTrail[0]?.rootKin){
  const prior=studyTrail[0].rootKin
  closeStudy();kinRestore(prior);kinGoLife(kinCodes[a.person.id],a.j)
  return
 }
 closeStudy()
 if(a.person){
  if(lifeModal.open&&life===a.person)personStop(a.j)
  else showLife(a.person.id,a.j)
  return
 }
 if(lifeModal.open)lifeModal.close()
 if(finder.open)finder.close()
 if(a.key)historySeek(historyById.get(a.key).idx)
 else a.go?.()
}
function fullStudyReading(){
 const a=study.record,src=a.src,links=[],seen=new Set()
 for(let [i,b] of study.group.entries()){
  const txt=b.person?b.person.name+'生平':b.key||b.go?'回看历史事件':''
  if(b.person&&!seen.has(b.person)){seen.add(b.person);links.push(kinLocalLink(b.person,true))}
  if(txt&&!seen.has(txt)){links.push('<button onclick="goStudySource('+i+')">'+txt+' ↗</button>');seen.add(txt)}
 }
 const refs=[],parts=[]
 for(const b of study.group){
  for(let r of [b.src.r,...(b.src.more||[])])if(r&&!refs.includes(r[0])){refs.push(r[0]);parts.push(r)}
 }
 const lead=a.person?lifeLabel(a.person,true)+'　·　'+a.person.stages[a.raw.s]:src.when||studyPeriods[a.band]
 return '<div class="studyKicker">'+lead+'</div><h2>'+a.title+'</h2>'+(src.note?'<p>'+src.note+'</p>':'')+'<div class="studyLinks">'+links.join('')+'</div>'+parts.map((r,j)=>j?'<details><summary>'+r[0]+'</summary>'+passage(r)+'</details>':passage(r)).join('')
}
function renderStudyPanel(){
 const head=by('studyPanelTop'),read=by('studyRead'),site=study.site
 studyItems=[]
 if(study.record){
  head.innerHTML='<button onclick="studyBack()">‹ 返回列表</button><b>'+(site?.n||study.record.raw?.n||'经文')+'</b>'
  read.innerHTML=fullStudyReading()
 }else if(study.mode==='place'){
  head.innerHTML='<div><h2>'+site.label+'</h2><small>'+site.en+'</small></div><button onclick="chooseSite()">换地点 ▾</button>'
  const people=[...new Set(site.rows.filter(a=>(study.band<0||a.band===study.band)&&a.person).map(a=>a.person))]
  const brief=siteNotes[site.n]||''
  const tag=site.approx?'　·　约址或区域':''
  const compare=people.length>1?'<button class="studyLink" onclick="openPair('+quotedID(people[0].id)+','+quotedID(people[1].id)+')">对照当地人物 ↗</button>':''
  read.innerHTML='<div class="studyKicker">'+(study.band<0?site.bands.length+' 个时期':studyPeriods[study.band])+(people.length?'　·　'+people.length+' 位相关人物':'')+tag+'</div>'+(site.modern?'<div class="landModern">'+landAlias(site.modern)+'</div>':'')+(brief?'<p>'+brief+'</p>':'')+kinLocal(people)+compare+siteEntries(site)
 }else{
  const common=study.onlyCommon
  head.innerHTML=site?'<button onclick="studyList('+common+')">‹ 全部记载</button><b>'+site.n+'</b>':'<button aria-pressed="'+common+'" onclick="studyList(true)" '+(!study.common.length?'disabled':'')+'>共同地点 '+study.common.length+'</button><button aria-pressed="'+(!common)+'" onclick="studyList(false)">全部地点 '+study.pins.length+'</button>'
  const visible=site?study.pins.filter(m=>m.site===site):common?study.common:study.pins
  const note=study.common.length?'共同地点表示两份记录都提到此地，两人未必同时在场。':'所选阶段暂无共同地点，可分别查看两人的记载。'
  const unmapped=!site&&!common&&study.unmapped.length?'<h3 class="periodHeading">地点未定</h3>'+study.unmapped.map(a=>studyRow(a)).join(''):''
  const chips=!site&&common&&visible.length>1?'<div class="studyQuick">'+visible.slice(0,12).map(m=>'<button onclick="selectStudySite('+m.site.id+')">'+m.site.n+'</button>').join('')+'</div>':''
  read.innerHTML='<p class="studyNotice">'+note+'</p>'+kinLocal(study.pair)+chips+visible.map(studyPairCard).join('')+unmapped
 }
 read.insertAdjacentHTML('beforeend',"\u003cdiv class=\"infoTail\">\u003cbutton type=\"button\" onclick=\"infoShow('report')\">纠错反馈\u003c/button>\u003cbutton type=\"button\" onclick=\"infoShow('sources')\">资料与版权\u003c/button>\u003c/div>")
 read.scrollTop=0
}
if(document.createElement){
 studyView.addEventListener('cancel',e=>{e.preventDefault();if(studyView.classList.contains('mapSolo'))screenStudyOnly(false);else studyBack()})
 by('siteQuery').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)by('pickSites').querySelector('.siteListRow')?.click()}
}

// 图层与通史、人物行程分开。路网取代表性走向，海路只取使徒行传行程中的水路段。
const landRefs={
 grid:['全球地势 · NOAA / oce','https://search.r-project.org/CRAN/refmans/oce/html/topoWorld.html'],
 road:['古代交通走廊 · The Bible Journey','https://www.thebiblejourney.org/biblejourney2/22-the-world-of-the-old-testament-journeys/routes-across-palestine/'],
 king:['王道 · 约旦旅游局','https://jp.visitjordan.com/uploads/brochures/Biblical-English.pdf#page=24'],
 belt:['地理分区 · Posen Library','https://www.posenlibrary.com/guide/geography-hebrew-bible-where-did-ancient-israelites-live'],
 coast:['使徒行传地名 · OpenBible.info','https://www.openbible.info/geo/preview/acts'],
 relief:['山地与河谷高程 · Bible Maps 14','https://www.churchofjesuschrist.org/study/scriptures/bible-maps/map-14?lang=eng'],
 descent:['耶路撒冷至耶利哥 · 美国圣经公会','https://www.americanbible.org/engage/bible-resources/articles/from-jerusalem-to-jericho/'],
 nablus:['示剑两山 · 联合国教科文组织','https://whc.unesco.org/en/tentativelists/6956/'],
 valley:['谷地海拔 · 纳贾赫大学','https://www-cdn.najah.edu/media/filer_public/ab/65/ab6534e9-5229-40b1-81d7-80486ecfa5d0/international_handbook.pdf#page=6'],
 lake:['加利利海 · BiblePlaces','https://www.bibleplaces.com/download/SBA-Regional-Maps-Introduction.pdf#page=2'],
 atlas:['古地名辨识 · OpenBible.info','https://www.openbible.info/geo/'],
 ephesus:['以弗所古城 · 联合国教科文组织','https://whc.unesco.org/en/list/1018/']
}
const landSources=ids=>ids.split(' ').map(id=>'<a target="_blank" rel="noopener noreferrer" href="'+landRefs[id][1]+'">'+landRefs[id][0]+' ↗</a>').join(' ')
const landPoint=v=>typeof v==='string'?studyByName.get(v)[0].loc:v
const landRoads=[
 ['沿海大道','#983f21','沿地中海东岸，从埃及三角洲经迦萨、亚弗转入内陆，过米吉多、夏琐，通往大马色。沿海与内陆间有多条支路。','出 13:17　留意经文中非利士地的近路。',[[31.81,30.87],[32.55,31.01],[33.43,31.04],[33.83,31.1],[34.12,31.19],'迦萨',[34.57,31.61],'亚锁都',[34.78,31.91],'亚弗',[34.98,32.29],[35.03,32.45],'米吉多',[35.32,32.6],[35.43,32.72],[35.5,32.85],'夏琐',[35.63,33.01],[35.805,33.12],[36.08,33.31],'大马色'],[33.64,31.07],-.14],
 ['王道','#62428a','沿约但河与死海以东的高地南北延伸。民数记记载摩西请求借道，而以东王拒绝了请求。','民 20:14–21，21:21–23',['以旬迦别',[35.08,29.89],[35.47,30.2],[35.56,30.53],[35.61,30.82],[35.7,31.19],[35.78,31.44],[35.8,31.72],[35.81,31.8],'拉巴',[35.88,32.27],[36,32.55],[36.11,32.79],[36.17,33.12],'大马色'],[35.67,31.06],-1.33],
 ['中央山地路','#025f54','从别是巴往北上到希伯仑，沿山脊经伯利恒、耶路撒冷、伯特利、示罗一带到示剑。可对照列祖往来的地点。','创 12:6–9，13:3–4、18',['别是巴',[34.92,31.35],[35.01,31.42],'希伯仑',[35.14,31.6],'伯利恒','耶路撒冷',[35.22,31.855],'伯特利',[35.255,32.01],'示罗',[35.26,32.12],'示剑'],[35.11,31.583],-1.12],
 ['耶利哥山路','#a3691b','从耶路撒冷东坡穿过犹太旷野，下到约但河谷。山路随时代而变。可切换至海拔剖面观察落差。','路 10:30，19:1、28–29',['耶路撒冷',[35.251,31.774],'伯大尼',[35.29,31.777],[35.316,31.796],[35.35,31.81],[35.38,31.819],[35.405,31.834],'耶利哥'],[35.345,31.805],-.37]
].map(([name,color,info,verse,points,tag,angle])=>({name,color,info,verse,paths:[points.map(landPoint)],cities:points.filter(t=>typeof t==='string'),tag,angle}))
const landZones=[
 ['沿海平原','#478365','地中海岸与内陆丘陵之间的狭长地带。由南向北经过迦萨、亚实基伦和约帕，往迦密山一带逐渐收窄。','迦萨 亚实基伦 约帕 该撒利亚',[34.79,32.15],[[34.24,31.32],[34.5,31.27],[34.68,31.49],[34.82,31.78],[34.95,32.08],[35.02,32.47],[34.96,32.72],[34.92,32.72],[34.875,32.4],[34.75,32.03],[34.62,31.81],[34.53,31.66],[34.44,31.55]]],
 ['示非拉丘陵','#b88229','犹大山地以西、沿海平原以内，低丘与东西向的谷地交错。大卫迎战歌利亚的以拉谷位于这一区域。','拉吉 以拉谷 迦特 伯示麦',[34.92,31.62],[[34.68,31.49],[34.79,31.37],[34.97,31.42],[35.007,31.58],[35.024,31.78],[34.995,31.91],[34.85,31.84]]],
 ['中央山地','#8b4e30','包括北面的撒玛利亚山地和南面的犹大山地。沿分水岭分布着示剑、伯特利、耶路撒冷和希伯仑等城。','示剑 伯特利 耶路撒冷 伯利恒 希伯仑',[35.17,32.04],[[34.97,31.42],[35.05,31.32],[35.19,31.37],[35.23,31.57],[35.265,31.78],[35.385,32.03],[35.446,32.31],[35.38,32.49],[35.17,32.49],[35.02,32.37],[34.95,32.08],[35.024,31.78],[35.007,31.58]]],
 ['约但河谷','#227d8a','加利利海以南，约但河流经低于海平面的谷地，注入死海。耶利哥在河谷的西边。','加利利海 约但河 耶利哥 什亭',[35.535,32.29],[[35.42,31.76],[35.61,31.77],[35.65,32.09],[35.62,32.52],[35.6,32.71],[35.535,32.71],[35.49,32.56],[35.435,32.48],[35.446,32.31],[35.425,32.09],[35.39,31.95]]],
 ['河东高原','#80578e','约但河谷与死海以东，高地被多条深谷分隔。基列、摩押一带可与王道对看。','基列地 拉巴 尼波山 摩押高原 以东山地',[35.94,31.61],[[35.41,30.08],[35.74,30.01],[35.91,30.72],[36.06,31.25],[36.17,31.94],[36.25,32.62],[36.01,33.1],[35.76,33.12],[35.67,32.7],[35.62,32.52],[35.65,32.09],[35.61,31.77],[35.61,31.38],[35.48,31.03],[35.43,30.68]]],
 ['耶斯列平原','#6d852a','从迦密山与撒玛利亚山地之间向东展开，连接沿海与河谷。米吉多靠近从西面进入平原的隘口。','米吉多 耶斯列 哈律泉 基利波山',[35.29,32.598],[[35.09,32.66],[35.165,32.56],[35.27,32.51],[35.38,32.52],[35.44,32.5],[35.49,32.56],[35.386,32.61],[35.365,32.68],[35.275,32.655],[35.17,32.72]]],
 ['加利利山地','#31745c','耶斯列平原以北的山地，东面临近加利利海。对照拿撒勒与湖滨各城的地势。','拿撒勒 迦拿 他泊山 夏琐',[35.325,32.91],[[35.17,32.72],[35.275,32.655],[35.365,32.68],[35.49,32.7],[35.5,32.89],[35.57,33.1],[35.25,33.12],[35.13,33.02]]],
 ['南地','#b56b35','别是巴一带由山地过渡到干旱的南方。可沿中央山地路往北观察列祖所经过的城镇。','别是巴 南地 加低斯',[34.91,30.77],[[34.51,31.29],[34.79,31.37],[34.97,31.42],[35.05,31.32],[35.19,31.37],[35.3,31.16],[35.12,30.59],[34.99,30.01],[34.8,30.4],[34.63,30.66],[34.42,30.99]]]
].map(([name,color,info,sites,tag,pts])=>({name,color,info,cities:sites.split(' '),tag,paths:[pts]}))
const landSea=[
 ['居比路航段','徒 13–14','西流基 撒拉米 帕弗 别加 亚大利',2,[2,4,14],'从西流基渡海到撒拉米。帕弗到别加的一段连到内陆目的地。回程由亚大利开船。'],
 ['跨越爱琴海','徒 16、18','特罗亚 撒摩特喇 尼亚波利 坚革哩 以弗所 该撒利亚',3,[9,10,19,20],'去程经过撒摩特喇岛，次日到尼亚波利。后来保罗从坚革哩一带渡海到以弗所。'],
 ['从亚朔到该撒利亚','徒 20–21','亚朔 米推利尼 米利都 哥士 罗底 帕大喇 推罗 多利买 该撒利亚',4,[9,10,11,12,13,14,15,16,17,18],'沿小亚细亚西岸南下，经过米利都、哥士、罗底，在帕大喇换船，向东抵达推罗。'],
 ['往罗马的航段','徒 27–28','该撒利亚 西顿 每拉 佳澳 米利大 叙拉古 利基翁 部丢利',5,[6,7,8,9,10,11,12,13,14,15],'在每拉换船，绕行革哩底，遇风漂至米利大。在岛上过冬后继续航行，在部丢利登陆。虚线表示漂流方向。']
].map(([name,verse,names,p,indices,info],k)=>({name,verse,info,color:['#025761','#234e9b','#106073','#2a528a'][k],cities:names.split(' '),paths:indices.map(j=>ntParts[p].rows[j].path),drift:k===3?6:-1}))
// 口径为地点或地带的代表性海拔（米），曲线不从晕渲图颜色换算。
const landLevels=[
 ['耶路撒冷',760],['橄榄山',810],['耶利哥',-250],['约帕海岸',0,[34.75,32.055],'约帕'],['示非拉',380,[34.916,31.737]],['尼波山',710],
 ['以巴路山',940],['示剑谷地',550,[35.274,32.216],'示剑'],['基利心山',870,[35.273,32.2]],['黑门山',2814,[35.857,33.417]],['胡拉谷地',67,[35.607,33.078]],['加利利海',-210],['拿撒勒',350],['他泊山',570],['基利波山',500],['伯利恒',775],['希伯仑',900],['别是巴',335],['伯特利',730]
].map(([name,h,pos,place])=>({name,h,loc:pos||landPoint(name),site:place||(!pos?name:'')}))
const landProfiles=[
 ['从耶路撒冷下到耶利哥',[0,1,2],'路 10:30，19:28–29','耶利哥在耶路撒冷东北方，却低了约一千米。试试反向读，留意「上耶路撒冷」的地势。','descent relief'],
 ['从地中海到河东高地',[3,4,0,2,5],'申 34:1–4','从海岸越过丘陵和中央山地，降至海平面以下，再上到河东的尼波山。示非拉取丘陵地带的代表值。','belt relief nebo'],
 ['示剑两山之间',[6,7,8],'申 11:29–30，书 8:33','以巴路山在北，基利心山在南。两山之间是示剑所在的狭谷，这里用今纳布卢斯谷地举例。','nablus valley'],
 ['黑门山到约但河谷',[9,10,11,2],'书 11:16–17','由黑门山向南看胡拉谷地、加利利海与耶利哥。湖面会随水位变化，此处取概数。','relief lake'],
 ['中央山地南北对照',[17,16,15,0,18,7],'创 12:6–9，13:3–4、18','从南地进入山脊地带，再往示剑谷地。比较同一条山地走廊上的不同高度。','heights bethlehem hebron relief valley'],
 ['拿撒勒到加利利海',[12,13,11],'太 4:12–13','比较拿撒勒、他泊山和湖面的高差。他泊山用作地形参照，经文没有说这次迁居经过山顶。','nazareth tabor lake']
].map(([name,ids,verse,info,refs])=>({name,ids,verse,info,refs}))
Object.assign(landRefs,{
 nebo:['尼波山观景点','https://mount-nebo.org/viewpoint/'],
 heights:['山地城邑高程表 · Coleman','https://upload.wikimedia.org/wikipedia/commons/a/af/An_historical_text_book_and_atlas_of_Biblical_geography_%28IA_anhistoricaltex01colegoog%29.pdf#page=100'],
 bethlehem:['伯利恒 · UNESCO','https://whc.unesco.org/document/167402#page=90'],
 hebron:['希伯仑 · 市政资料','https://www.hebron-city.ps/userfiles/server/Stratigic%20Plan%2023-26%20Final%20Web.pdf#page=14'],
 nazareth:['拿撒勒 · 地形','https://holymap.org/place/nazareth/'],
 tabor:['他泊山 · 高度差异','https://www.israel.com/places/galilee/things-to-do/mount-tabor'],
 susa:['书珊 · UNESCO','https://whc.unesco.org/en/list/1455/'],
 nineveh:['尼尼微 · UNESCO','https://whc.unesco.org/en/tentativelists/1465/']
})
const landThemes={
 roads:{name:'古代道路',desc:'古代通行走廊的大致走向。道路会随时代改变，不能据此认定人物所走的具体路线。',refs:'road king descent',items:landRoads},
 sea:{name:'港口与航线',desc:'按《使徒行传》选取航段与沿途地点，海岸线沿用现代底图。部分古港现已远离海岸。',refs:'coast ephesus',items:landSea},
 zones:{name:'地理分区',desc:'分色表示主要地貌范围，边缘为过渡地带。可叠加王道与中央山地路，比较河谷两侧。',refs:'belt',items:landZones}
}
// 关系类型区分沿用名、遗址、邻近参照、区域、候选址，避免把附近现代城市与古城等同。
const landNowRows=`耶路撒冷|耶路撒冷旧城一带|Jerusalem|范围|耶京
耶利哥|苏丹遗址，今杰里科西北|Tell es-Sultan|遗址|Jericho,杰里科,苏丹丘
约帕|雅法，今特拉维夫南部|Jaffa|今名|雅法,Yafo,Tel Aviv
希伯仑|希伯伦，阿勒哈利勒|Hebron|今名|Al-Khalil,哈利勒
伯利恒|伯利恒|Bethlehem|今名|Bayt Lahm,拜特莱赫姆
伯大尼|埃扎里耶|Al-Eizariya|今名|al Azariya
橄榄山|耶路撒冷旧城以东|Mount of Olives|范围|Jabal az-Zaytun
别是巴|贝尔谢巴古丘|Tel Be'er Sheva|遗址|Beersheba,Beer Sheva,贝尔谢巴
示剑|纳布卢斯东部的巴拉塔古丘|Tell Balata|遗址|Nablus,纳布卢斯
示罗|希洛古丘|Tel Shiloh|遗址|Khirbet Seilun
伯特利|贝廷一带|Beitin|候选址|Baytin
基遍|吉卜村一带|El-Jib|遗址|Al Jib
基列耶琳|阿布戈什附近|Abu Ghosh|候选址|Deir el-Azar
拉吉|拉吉古丘|Tel Lachish|遗址|Tell ed Duweir
迦特|萨菲古丘|Tell es-Safi|候选址|Tel Zafit
基色|基色古丘|Tel Gezer|遗址
撒玛利亚城|塞巴斯蒂亚附近|Sebastia|遗址|Sebaste
亚弗|亚弗古丘，罗什艾因附近|Tel Afek|遗址|Antipatris
亚实基伦|阿什凯隆海岸|Ashkelon|遗址|Ascalon
亚锁都|阿什杜德古丘|Tel Ashdod|遗址|Ashdod
迦萨|加沙|Gaza|今名|Ghazza
米吉多|米吉多古丘|Tel Megiddo|遗址|Megiddo
夏琐|夏琐古丘|Tel Hazor|遗址
但|但古丘|Tel Dan|遗址
迦密山|海法以南的迦密山脉|Mount Carmel|范围|Haifa
拿撒勒|拿撒勒|Nazareth|今名|Nazaret
迦拿|卡夫尔卡纳等候选地|Kafr Kanna|候选址|Khirbet Qana
迦百农|特勒胡姆|Tell Hum|遗址|Capernaum,Kfar Nahum
加利利海|基尼烈湖，又称太巴列湖|Lake Kinneret|今名|Kinneret,Lake Tiberias,提比哩亚海,加利利湖
他泊山|塔博尔山|Mount Tabor|今名
约但河|约旦河|Jordan River|今名
隐基底|恩戈地绿洲|Ein Gedi|范围|En Gedi
拉巴|安曼城堡山一带|Amman|遗址|安曼,Rabbath Ammon
尼波山|马达巴西北的尼波山|Mount Nebo|范围|Madaba
加低斯|西奈半岛东北部泉水附近|Ain el-Qudeirat|候选址|Ein el-Qudeirat
西乃山|西奈半岛南部的摩西山|Jebel Musa|候选址|西奈山,Mount Sinai
以旬迦别|亚喀巴湾北端附近|Gulf of Aqaba|候选址|Aqaba,亚喀巴
兰塞|坎提尔一带|Qantir|候选址|Pi-Ramesses
尼罗河畔|尼罗河流域|Nile|范围|尼罗河
亚历山大城|亚历山大港|Alexandria|今名
大马色|大马士革|Damascus|今名|Dimashq
西顿|赛达|Sidon|今名|Saida,Sayda
推罗|苏尔|Tyre|今名|Sour,Sur
多利买|阿卡|Akko|今名|Acre,Akka
哈兰|哈兰，今土耳其东南部|Harran|遗址
吾珥|伊拉克南部穆盖耶尔古丘|Tell el-Muqayyar|候选址|Ur,乌尔
尼尼微|摩苏尔东岸的尼尼微遗址|Nineveh|遗址|Mosul,摩苏尔
巴比伦|希拉附近的巴比伦遗址|Babylon|遗址|Hillah,希拉
书珊|舒什，古苏萨遗址|Shush|遗址|Susa,苏萨
吕大|洛德|Lod|今名|Lydda
该撒利亚|凯撒利亚海滨古城|Caesarea Maritima|遗址|凯撒利亚
该撒利亚腓立比|巴尼亚斯|Banias|遗址|Banyas
叙利亚的安提阿|土耳其安塔基亚|Antakya|今名|安塔基亚,Antioch on the Orontes
彼西底的安提阿|土耳其亚尔瓦奇附近|Yalvaç|遗址|Yalvac,亚尔瓦奇
大数|塔尔苏斯|Tarsus|今名
西流基|萨曼达厄附近的塞琉西亚古港|Seleucia Pieria|遗址|Samandag
居比路|塞浦路斯岛|Cyprus|今名|塞浦路斯,塞浦路斯岛
撒拉米|法马古斯塔以北|Salamis|遗址|Famagusta
帕弗|帕福斯|Paphos|今名|Pafos
别加|安塔利亚附近的佩尔盖古城|Perge|遗址|Perga
亚大利|安塔利亚|Antalya|今名
以哥念|科尼亚|Konya|今名
路司得|哈通萨赖附近|Hatunsaray|候选址
特罗亚|达利安附近的亚历山大特罗亚古城|Alexandria Troas|遗址|Dalyan
亚朔|贝赫拉姆卡莱附近|Assos|遗址|Behramkale
米推利尼|米蒂利尼|Mytilene|今名
以弗所|塞尔丘克附近的以弗所古城|Ephesus|遗址|Selçuk,Selcuk,塞尔丘克,Efes
米利都|巴拉特附近的米利都遗址|Miletus|遗址|Balat
士每拿|伊兹密尔|İzmir|今名|Izmir,伊兹密尔
别迦摩|贝尔加马|Bergama|遗址|Pergamon
推雅推喇|阿克希萨尔|Akhisar|今名
撒狄|萨尔特附近|Sart|遗址|Sardis
非拉铁非|阿拉谢希尔|Alaşehir|今名|Alasehir
老底嘉|代尼兹利附近的老底嘉古城|Laodicea|遗址|Denizli,代尼兹利
歌罗西|霍纳兹附近|Colossae|遗址|Honaz
拔摩海岛|帕特莫斯岛|Patmos|今名
撒摩|萨摩斯岛|Samos|今名
哥士|科斯岛|Kos|今名
罗底|罗得岛|Rhodes|今名|罗德岛
帕大喇|盖莱米什附近|Patara|遗址|Gelemiş
每拉|代姆雷附近的米拉古城|Myra|遗址|Demre
撒摩特喇|萨莫色雷斯岛|Samothrace|今名
尼亚波利|卡瓦拉|Kavala|今名
腓立比|克里尼德斯附近的腓立比遗址|Philippi|遗址|Krinides
帖撒罗尼迦|塞萨洛尼基|Thessaloniki|今名|萨洛尼卡,Salonica
庇哩亚|韦里亚|Veria|今名|Veroia
雅典|雅典|Athens|今名|Athina
哥林多|古科林斯，今科林斯西南|Ancient Corinth|遗址|Korinthos,科林斯,科林斯古城
坚革哩|凯赫里耶斯古港|Kechries|遗址|Kenchreai
革哩底|克里特岛|Crete|今名
佳澳|卡利利梅内斯湾|Kali Limenes|范围|Kaloi Limenes
米利大|马耳他岛|Malta|今名|马耳他
叙拉古|锡拉库萨|Siracusa|今名|Syracuse
利基翁|雷焦卡拉布里亚|Reggio Calabria|今名
部丢利|波佐利|Pozzuoli|今名
罗马|罗马|Roma|今名|Rome`.split('\n')
const landNow=landNowRows.map(line=>{
 const [ancient,cn,en,kind,others='']=line.split('|'),site=studyByName.get(ancient)[0]
 const modern={cn,en,kind,site}
 site.modern=modern
 site.words.push(...[cn,en,...others.split(',')].filter(Boolean).map(norm))
 return modern
})

// 三个视图共用图层选择，各自保留原来的比例和中心。
const landFlags={roads:false,sea:false,zones:false,levels:false}
const landHosts={atlas:['map','readerPanel'],lifeMap:['lifeGround','lifePane'],studyMap:['studyGround','studyPanel']}
const landPane=document.createElement?document.createElement('section'):null
let landUI=null
function landCamera(c){
 return c===map?{x:cx,y:cy,z:k}:{...(c===lifeMap?lifeViewbox:studyBox)}
}
function landRedraw(c){
 if(c===map)draw()
 else if(c===lifeMap&&life&&lifeModal.open)lifeRedraw()
 else if(c===studyCanvas&&study)drawStudy()
}
function landPlaceCamera(c,f){
 if(c===map){cancelAnimationFrame(frame);cx=f.x;cy=f.y;k=f.z;view()}
 else if(c===lifeMap){lifeViewbox={...f};lifeClamp();lifeRedraw()}
 else{studyBox={...f};drawStudy()}
}
function landBounds(c,points){
 const pts=points.map(geoXY),xs=pts.map(t=>t[0]),ys=pts.map(t=>t[1]),l=Math.min(...xs),r=Math.max(...xs),a=Math.min(...ys),b=Math.max(...ys)
 const w=c.clientWidth,h=c.clientHeight,padX=Math.min(160,w*.39),padY=Math.min(130,h*.46)
 const z=Math.min(c===map?5:7,(w-padX)/Math.max(1,r-l),(h-padY)/Math.max(1,b-a))
 return {x:(l+r)/2+Math.min(w*.035,16)/z,y:(a+b)/2,z}
}
function landUpdateAll(){
 if(!document.createElement)return
 for(const [id,[host]] of Object.entries(landHosts)){
  const b=by(host).querySelector('.landSwitch'),enabled=Object.values(landFlags).some(Boolean)
  b.setAttribute('aria-expanded',String(landUI?.c===by(id)))
  b.classList.toggle('isOn',enabled)
  if(by(id).clientWidth)landRedraw(by(id))
 }
}
function landExitFocus(){
 const ui=landUI
 if(!ui?.origin)return
 const old=ui.origin;ui.origin=null;ui.topic=null;ui.pins=[]
 by(landHosts[ui.c.id][0]).classList.remove('landSolo')
 landPlaceCamera(ui.c,old)
}
function landClose(focus=false){
 if(!landUI)return
 const c=landUI.c
 landExitFocus()
 const host=by(landHosts[c.id][1])
 for(const el of host.children)if(el!==landPane&&el.hasAttribute('data-land-blocked')){el.inert=false;el.removeAttribute('data-land-blocked')}
 landPane.remove();landUI=null
 landUpdateAll()
 if(focus)by(landHosts[c.id][0]).querySelector('.landSwitch').focus({preventScroll:true})
}
function landShow(id='atlas',tab=0){
 if(landUI){landClose(true);return}
 const c=by(id)
 halt();lifePause()
 if(c===map)cancelAnimationFrame(frame)
 const host=by(landHosts[id][1])
 for(const el of host.children)if(!el.inert){el.inert=true;el.setAttribute('data-land-blocked','')}
 host.append(landPane)
 landUI={c,tab,origin:null,topic:null,pins:[],profile:0,reverse:false,step:0,a:0,b:2,search:'',category:''}
 landTab(tab);landUpdateAll()
 landPane.querySelector('.landX').focus({preventScroll:true})
}
function landTab(tab){
 const u=landUI
 landExitFocus();u.tab=tab
 landPane.innerHTML='<div class="landTop"><strong>地理图层</strong><button class="landX" aria-label="关闭地理图层" onclick="landClose(true)">×</button></div><div class="landTabs">'+['图层','海拔剖面','古今地名'].map((n,i)=>'<button aria-pressed="'+(tab===i)+'" onclick="landTab('+i+')">'+n+'</button>').join('')+'</div><div id="landRead"></div>'
 if(tab===0)landLayerList()
 if(tab===1)landProfile(u.profile)
 if(tab===2)landDirectory()
}
function landLayerList(){
 let s=''
 for(const [key,t] of Object.entries(landThemes)){
  s+='<section class="landGroup"><label><i class="sample '+key+'"></i>'+t.name+'<input type="checkbox" '+(landFlags[key]?'checked':'')+' onchange="landChange(\''+key+'\',this.checked)"></label><div class="landChoices">'+t.items.map((a,j)=>'<button onclick="landPreview(\''+key+'\','+j+')"><i style="background:'+a.color+'"></i>'+a.name+'</button>').join('')+'</div></section>'
 }
 by('landRead').innerHTML='<p class="landHint">打开开关叠加到当前地图。点名称可单独查看范围、相关地点和经文线索。</p>'+s+'<section class="landGroup"><label><i class="sample levels"></i>海拔分层<input type="checkbox" '+(landFlags.levels?'checked':'')+' onchange="landChange(\'levels\',this.checked)"></label><div class="landTints"><span>低于 200</span><span>200–500</span><span>500–1000</span><span>≥1000 m</span></div><p class="landFine">远看用半度网格示意区域高低，放大后分色淡出，只标有资料的地点海拔。近海及深谷的高程以地点标注为准。'+landSources('grid')+'</p><button class="landText" onclick="landTab(1)">沿路线比较海拔 ↗</button></section><button class="landText" onclick="landClear()">关闭以上图层</button>'
}
function landChange(key,v){landFlags[key]=v;landUpdateAll()}
function landClear(){for(const key in landFlags)landFlags[key]=false;landLayerList();landUpdateAll()}
function landFocus(topic,points){
 const u=landUI
 u.origin??=landCamera(u.c);u.topic=topic;u.points=points;u.pins=[]
 by(landHosts[u.c.id][0]).classList.add('landSolo')
 landRefit()
}
function landRefit(){
 const u=landUI
 if(u?.origin&&u.c.clientWidth&&u.c.clientHeight)landPlaceCamera(u.c,landBounds(u.c,u.points))
}
function landLink(n){
 const site=studyByName.get(n)?.[0]
 return site?'<button onclick="landOpenPlace('+site.id+')">'+n+' ↗</button>':''
}
function landOpenPlace(id){
 landClose()
 if(study?.mode==='place'&&study.site.id===id)return
 openPlace(id)
}
function landPreview(key,j){
 const t=landThemes[key],item=t.items[j]
 landFocus({key,item},item.paths.flat())
 const read=by('landRead')
 read.innerHTML='<button class="landText" onclick="landTab(0)">‹ 返回图层</button><h2><i style="background:'+item.color+'"></i>'+item.name+'</h2><p>'+item.info+'</p>'+(item.verse?'<p class="landVerse">'+item.verse+'</p>':'')+'<div class="landChoices">'+item.cities.map(landLink).join('')+'</div><p class="landFine">'+t.desc+'</p><button class="landAction" onclick="landApply(\''+key+'\')">在原图叠加'+t.name+'</button><div class="landFooter">'+landSources(t.refs)+'</div>'
 read.scrollTop=0
}
function landApply(key){landFlags[key]=true;landClose(true)}
function landProfile(which){
 const u=landUI,p=landProfiles[which],custom=!p
 if(u.profile!==which){u.reverse=false;u.step=0}
 u.profile=which
 const list=p?p.ids.slice():[u.a,u.b]
 if(u.reverse)list.reverse()
 const points=list.map(i=>landLevels[i]);u.step=Math.min(points.length-1,u.step)
 landFocus({key:'profile',points},points.map(a=>a.loc))
 const opts=(j,other)=>landLevels.map((p,i)=>'<option value="'+i+'" '+(j===i?'selected':i===other?'disabled':'')+'>'+p.name+'</option>').join('')
 const read=by('landRead')
 read.innerHTML='<div class="landPicker"><select aria-label="选择海拔剖面" onchange="landProfile(+this.value)">'+[...landProfiles.map(p=>p.name),'自选两地'].map((name,j)=>'<option value="'+j+'" '+(which===j?'selected':'')+'>'+name+'</option>').join('')+'</select><button title="交换起终点" onclick="landReverse()">反向</button></div>'+(custom?'<div class="landPicker"><select aria-label="起点" onchange="landCustom(0,+this.value)">'+opts(list[0],list[1])+'</select>→<select aria-label="终点" onchange="landCustom(1,+this.value)">'+opts(list[1],list[0])+'</select></div>':'')+'<div id="landChart"></div><div id="landSpot"></div><div class="landStations">'+points.map((a,i)=>'<button onclick="landStep('+i+')">'+a.name+' <b>'+landHeight(a.h)+'</b></button>').join('')+'</div>'+(p?'<p class="landVerse">'+p.verse+'</p><p>'+p.info+'</p>':'')+'<p class="landFine">按地点间直线距离排列，海拔取概数。虚线仅连接所选地点，沿途起伏、实际路程和累计爬升未计入。</p><div class="landFooter">'+landSources(p?.refs||'relief descent nablus valley lake heights hebron bethlehem nazareth tabor nebo')+'</div>'
 read.scrollTop=0;landStep(u.step)
}
function landCustom(side,i){
 const u=landUI
 u[side===Number(u.reverse)?'a':'b']=i
 u.step=side;landProfile(u.profile)
}
function landReverse(){
 const u=landUI
 u.reverse=!u.reverse;u.step=0;landProfile(u.profile)
}
function landDistance(a,b){
 const r=Math.PI/180
 return 12742*Math.asin(Math.sqrt(Math.sin((b[1]-a[1])*r/2)**2+Math.cos(a[1]*r)*Math.cos(b[1]*r)*Math.sin((b[0]-a[0])*r/2)**2))
}
function landHeight(h){return (h<0?'−'+Math.abs(h):h)+' m'}
function landSeries(points){
 const ds=[0],v=points.map(p=>p.h)
 for(let i=1;i<points.length;i++)ds.push(ds.at(-1)+landDistance(points[i-1].loc,points[i].loc))
 const max=Math.max(0,...v),min=Math.min(0,...v),delta=v.at(-1)-v[0],total=ds.at(-1)
 const xs=ds.map(d=>41+245*d/total),ys=v.map(h=>16+97*(max-h)/(max-min)),zero=16+97*max/(max-min)
 return {ds,xs,ys,max,min,delta,total,zero}
}
function landStep(j){
 const u=landUI,points=u.topic.points,p=points[j]
 u.step=j
 const {ds,xs,ys,max,min,delta,total,zero}=landSeries(points)
 const curve=xs.map((x,i)=>x+','+ys[i]).join(' ')
 const scale=(t,x,y,align='end')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+align+'">'+t+'</text>'
 const heightTicks=scale(max,35,20)+scale(min,35,117)+(zero>34&&zero<98?scale(0,35,zero+4):'')
 by('landChart').innerHTML='<div class="landDiff"><b>'+points[0].name+' → '+points.at(-1).name+'</b><span>'+(delta>0?'上升':delta<0?'下降':'等高')+(delta?'约 '+Math.abs(delta)+' 米':'')+'</span></div><svg viewBox="0 0 300 143" role="img" aria-label="地点海拔剖面，单位米"><defs><linearGradient id="landShade" x2="0" y2="1"><stop stop-color="#599682" stop-opacity=".65"/><stop offset="1" stop-color="#cddbc9" stop-opacity=".32"/></linearGradient></defs><rect x="41" y="'+zero+'" width="245" height="'+Math.max(0,113-zero)+'" fill="#b1d4df" opacity=".6"/><polygon points="41,113 '+curve+' 286,113" fill="url(#landShade)"/><path d="M41 16V113H286" fill="none" stroke="#b7b9a5"/><path d="M41 '+zero+'H286" stroke="#4c8390" stroke-dasharray="3 3"/>'+heightTicks+scale('0 km',41,133,'start')+scale(total.toFixed(1)+' km',286,133)+'<polyline points="'+curve+'" fill="none" stroke="#256659" stroke-width="2" stroke-dasharray="5 3"/><path d="M'+xs[j]+' 10 V116" stroke="#a25b2c"/>'+xs.map((x,i)=>'<circle cx="'+x+'" cy="'+ys[i]+'" r="'+(i===j?5.6:3.9)+'" stroke="#fffbef" stroke-width="1.5" fill="'+(i===j?'#a2541d':'#135f56')+'"/>').join('')+'</svg>'
 by('landSpot').innerHTML='<div><b>'+p.name+'</b><span>约 '+landHeight(p.h)+'　·　距起点 '+ds[j].toFixed(1)+' km</span></div>'+(p.site?landLink(p.site):'')
 const buttons=landPane.querySelectorAll('.landStations button')
 buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===j)))
 const svg=by('landChart').querySelector('svg')
 const track=e=>{
  const r=svg.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*300,y=(e.clientY-r.top)/r.height*143
  const cost=i=>Math.hypot(xs[i]-x,(ys[i]-y)*.48)
  const k=xs.reduce((a,_,i)=>cost(i)<cost(a)?i:a,0)
  if(k!==u.step)landStep(k)
 }
 by('landChart').onpointermove=e=>{if(e.pointerType==='mouse'&&e.target.closest('svg'))track(e)}
 by('landChart').onclick=e=>{if(e.target.closest('svg'))track(e)}
 const f=landCamera(u.c),[x,y]=geoXY(p.loc)
 if(Math.abs(x-f.x)*f.z>u.c.clientWidth/2-12||Math.abs(y-f.y)*f.z>u.c.clientHeight/2-12)landRefit()
 else landRedraw(u.c)
}
function landAlias(m){return m.kind+' · '+m.cn+'　'+m.en}
function landDirectory(){
 const read=by('landRead')
 read.innerHTML='<input id="landFind" type="search" placeholder="查古名或今名，如雅法、舒什" aria-label="查找古今地名" oninput="landList(this.value)"><div class="landFilter">'+['全部','今名','遗址','范围','候选址'].map((label,i)=>'<button aria-pressed="'+(!i)+'" onclick="landFilter(this,'+i+')">'+label+'</button>').join('')+'</div><p class="landFine">今名指今称或沿用名。遗址与现代城区可能相距数公里，候选址仍有争议。点条目进入地点志。</p><div id="landMatches"></div><div class="landFooter">'+landSources('atlas coast susa nineveh ephesus')+'</div>'
 by('landFind').value=landUI.search;landUI.category='';landList(landUI.search)
}
function landFilter(button,i){
 landPane.querySelectorAll('.landFilter button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)))
 landUI.category=i?button.textContent:'';landList(landUI.search)
}
function landList(term){
 const u=landUI;u.search=term
 const result=studySites(term).map(s=>s.modern).filter(m=>m&&(!u.category||m.kind===u.category))
 by('landMatches').innerHTML='<div class="landCount">'+(result.length?'找到 '+result.length+' 处':'没有对应条目，可尝试其他名称。')+'</div>'+result.map(m=>'<button onclick="landOpenPlace('+m.site.id+')"><b>'+m.site.n+'</b><small>'+m.kind+'</small><span>'+m.cn+' · '+m.en+'</span></button>').join('')
}

function landScale(z,lat,w){
 const kmPerPx=111.195*Math.cos(lat*Math.PI/180)/(160*z)
 const cap=Math.min(94,w*.2)*kmPerPx
 const base=10**Math.floor(Math.log10(cap))
 const km=([5,2,1].find(n=>n*base<=cap)||1)*base
 return {km,px:km/kmPerPx}
}
function landRuler(c,z,lat){
 const r=c.landRuler
 if(!r)return
 const w=c.clientWidth,h=c.clientHeight
 const {km,px}=landScale(z,lat,w)
 const t=(km<1?Math.round(km*1000)+' m':Math.round(km)+' km')
 if(r.firstChild.textContent!==t)r.firstChild.textContent=t
 const width=Math.round(px)+'px'
 if(r.style.width!==width)r.style.width=width
 const legend=c.parentElement.querySelector('.legend,.lifeKey,#studyLegend')
 const up=legend&&legend.offsetWidth+px+90>w?legend.offsetHeight:0
 r.style.bottom=(w<470?8:13)+(up?up+5:0)+'px'
 r.hidden=h<125||w<218
 c.parentElement.classList.toggle('landShort',h<286)
}
function landUnder(c,g,pos,z,lat){
 landRuler(c,z,lat)
 const u=landUI?.c===c?landUI:null,focus=u?.topic
 if(!focus&&!Object.values(landFlags).some(Boolean))return false
 const w=c.clientWidth,h=c.clientHeight,small=w<530||h<320,areas=[],labels=[]
 const blocked=[[w-25,h-62,24,59]]
 landBlockControls(c,blocked)
 if(focus)u.pins=[]
 function space(x,y,a,b){return x>a+2&&y>b+2&&x<w-a-2&&y<h-b-2&&!blocked.some(([p,q,r,s])=>Math.abs(p-x)<a+r&&Math.abs(q-y)<b+s)}
 function line(pts,ink,l,dash=[]){
  g.beginPath()
  for(const [i,t] of pts.entries()){const [x,y]=pos(t);if(!i)g.moveTo(x,y);else g.lineTo(x,y)}
  g.setLineDash(dash);g.lineWidth=l;g.strokeStyle=ink;g.stroke();g.setLineDash([])
 }
 function mark(x,y,col,r,ring){
  g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fillStyle=col;g.fill();g.lineWidth=ring?2.5:1.6;g.strokeStyle='#fffbe7';g.stroke()
  if(ring){g.beginPath();g.arc(x,y,r+3,0,Math.PI*2);g.lineWidth=1.5;g.strokeStyle='#853917';g.stroke()}
 }
 function textAt(p,t,col,hot=false,angle=0,point=false,hit=null,anchor=null){
  const [x,y]=anchor||pos(p),font=hot?(small?13:15):small?11:13
  g.font='bold '+font+'px "Microsoft YaHei",sans-serif'
  const l=g.measureText(t).width/2+5,r=font*.5+4,cs=Math.abs(Math.cos(angle)),sn=Math.abs(Math.sin(angle))
  let a=cs*l+sn*r,b=sn*l+cs*r
  const choices=point?[[l+9,0],[-l-9,0],[0,-r-9],[0,r+9],[l+7,-r-8],[-l-7,r+8]]:[[0,0],[0,-16],[0,16]]
  let q=choices.find(([dx,dy])=>space(x+dx,y+dy,a,b))
  if(!q&&!hot)return
  let [dx,dy]=q||[0,-r-10],v=Math.min(w-a-3,Math.max(a+3,x+dx)),m=Math.min(h-b-3,Math.max(b+3,y+dy))
  blocked.push([v,m,a,b])
  g.save();g.translate(v,m);g.rotate(angle)
  if(hot){g.fillStyle=col;g.fillRect(-l,-r,2*l,2*r);g.fillStyle='#fff9e6'}
  else{g.strokeStyle='#fff7de';g.lineWidth=3.4;g.strokeText(t,0,0);g.fillStyle=col}
  g.fillText(t,0,0);g.restore()
  if(hit)u.pins.push({x:v,y:m,a,b,...hit})
 }
 g.save();g.textAlign='center';g.textBaseline='middle';g.lineJoin=g.lineCap='round'
 if(!focus&&landFlags.levels&&z<.65)landTint(g,pos,z)
 if(focus){g.fillStyle='#fffbdf17';g.fillRect(0,0,w,h)}
 if(focus?.key==='profile'){
  const pts=focus.points,active=pts[u.step],all=pts.map(p=>p.loc)
  line(all,'#fff6db',5);line(all,'#16554b',2.8,[6,4])
  const order=[u.step,...pts.map((_,i)=>i).filter(i=>i!==u.step)]
  for(const i of order){
   const p=pts[i],hot=p===active
   let [x,y]=pos(p.loc)
   if(x<0||y<0||x>w||y>h)continue
   if(!hot&&!space(x,y,5,5)){
    const [sx,sy]=[x,y]
    let found=false
    for(const d of [14,22,32])for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1],[.75,.75],[-.75,-.75],[.75,-.75],[-.75,.75]]){
     if(found||!space(sx+d*dx,sy+d*dy,6,6))continue
     x=sx+d*dx;y=sy+d*dy;found=true
    }
    if(!found)continue
    g.beginPath();g.moveTo(sx,sy);g.lineTo(x,y);g.strokeStyle='#fff8d8';g.lineWidth=2.8;g.stroke();g.strokeStyle='#144b43';g.lineWidth=1;g.stroke()
   }
   blocked.push([x,y,7,7]);mark(x,y,hot?'#a34e1d':'#174f48',hot?7:4.6,hot)
   u.pins.push({x,y,a:11,b:11,step:i})
   labels.push(()=>textAt(p.loc,p.name+(hot?' · '+landHeight(p.h):''),hot?'#813e1b':'#103c36',hot,0,true,{step:i},[x,y]))
  }
 }else{
  for(let key of ['zones','roads','sea']){
   if(focus?focus.key!==key:!landFlags[key])continue
   const group=focus?[focus.item]:landThemes[key].items
   const cities=new Set()
   for(const t of group){
    const {color,paths,cities:names}=t
    if(key==='zones'){
     g.beginPath();for(const p of paths[0])g.lineTo(...pos(p));g.closePath()
     g.fillStyle=color+(focus?'5b':'42');g.fill();g.strokeStyle=color+'b5';g.lineWidth=1.1;g.setLineDash([3,3]);g.stroke();g.setLineDash([])
     if(!focus&&z>.48)areas.push(()=>textAt(t.tag,t.name,color,false,key==='zones'&&t.name!=='南地'&&t.name!=='耶斯列平原'?-1.32:0))
    }else{
     const weight=focus?3.5:small?1.6:2.3
     g.globalAlpha=focus?1:.83
     paths.forEach((path,i)=>{
      line(path,'#fff6d7d9',weight+2)
      line(path,color,weight,i===t.drift?[3,7]:key==='sea'?[8,4]:[])
     })
     g.globalAlpha=1
     if(!focus&&key==='roads'&&z>(t.name==='耶利哥山路'?2:.27))labels.push(()=>textAt(t.tag,t.name,color,false,t.angle))
    }
    if(focus||key==='sea')names.forEach(n=>cities.add(n))
   }
   for(const n of cities){
    const site=studyByName.get(n)[0],p=site.loc,[x,y]=pos(p)
    if(x<0||y<0||x>w||y>h||!space(x,y,3,3))continue
    const color=key==='sea'?'#164e6e':'#163e35'
    blocked.push([x,y,5,5]);mark(x,y,color,focus?4.5:3.1,false)
    if(focus)u.pins.push({x,y,a:11,b:11,site})
    if(focus||z>.135)labels.push(()=>textAt(p,n,color,false,0,true,focus?{site}:null))
   }
  }
  if(!focus&&landFlags.levels)for(const p of landLevels){
   const [x,y]=pos(p.loc)
   if(!space(x,y,6,6))continue
   const color=p.h<0?'#065883':p.h<200?'#155637':p.h<500?'#66571e':p.h<1000?'#87451d':'#762c21'
   mark(x,y,color,4,false);blocked.push([x,y,5,5])
   labels.push(()=>textAt(p.loc,(z>.4?p.name+' ':'')+landHeight(p.h),color,false,0,true))
  }
 }
 for(const fn of [...labels,...areas])fn()
 g.restore()
 return !!focus
}
function landPick(c,x,y){
 if(landUI?.c!==c||!landUI.topic)return false
 const p=landUI.pins.find(p=>Math.abs(x-p.x)<p.a&&Math.abs(y-p.y)<p.b)
 if(p?.site)landOpenPlace(p.site.id)
 else if(p?.step!==undefined)landStep(p.step)
 return true
}
if(landPane){
 landPane.id='landPane';landPane.setAttribute('aria-label','地理图层')
 for(const [id,[host]] of Object.entries(landHosts)){
  const h=by(host),c=by(id),b=document.createElement('button'),r=document.createElement('div')
  b.className='landSwitch';b.title='地理图层、海拔剖面与古今地名';b.setAttribute('aria-label','地理图层、海拔剖面与古今地名');b.setAttribute('aria-expanded','false')
  b.innerHTML='<svg viewBox="0 0 24 22" aria-hidden="true"><path d="M2 15 9 4l4 6 3-4 6 9ZM2 19h20M6 9l3 2 2-3"/></svg><span>图层</span>'
  b.onclick=()=>landShow(id)
  r.className='landRuler';r.title='按地图中心纬度估算的东西向距离';r.innerHTML='<span></span>';r.hidden=true;r.setAttribute('aria-hidden','true')
  h.append(b,r);c.landRuler=r
  // 缩放栏的还原键在专题内回到专题全图，关闭后继续使用原来的还原逻辑。
  h.addEventListener('click',e=>{
   if(landUI?.c!==c||!landUI.topic||!e.target.closest('.scale button:last-child,.lifeZoom button:last-child,#studyZoom button:last-child'))return
   e.preventDefault();e.stopImmediatePropagation();landRefit()
  },true)
 }
 // 仅预览专题时临时收起原故事标记。跨视图、退出或返回时恢复原镜头。
 document.addEventListener('pointerdown',e=>{
  if(!landUI||landPane.contains(e.target)||e.target.closest('.landSwitch,.scale,.lifeZoom,#studyZoom')||landUI.c===e.target)return
  landClose()
 },true)
 document.addEventListener('keydown',e=>{
  if(!landUI)return
  if(e.key==='Escape'){e.stopImmediatePropagation();e.preventDefault();landClose(true);return}
  if(landPane.contains(e.target))e.stopPropagation()
  else if(['ArrowLeft','ArrowRight','m','M','/','Enter',' '].includes(e.key)&&!e.target.closest('.landSwitch,.scale,.lifeZoom,#studyZoom'))landClose()
 },true)
 for(const dlg of [lifeModal,studyView])dlg.addEventListener('close',()=>{if(landUI&&dlg.contains(landPane))landClose()})
 if(typeof ResizeObserver!=='undefined'){
  const ro=new ResizeObserver(()=>{if(landUI?.topic)requestAnimationFrame(landRefit)})
  for(const id of Object.keys(landHosts))ro.observe(by(id))
 }
}

// 专题底图与地点志共用控件范围。比例尺外的标签也要避开。
function landBlockControls(c,arr){
 if(!c.getBoundingClientRect||!c.parentElement)return
 const box=c.getBoundingClientRect()
 for(const node of c.parentElement.querySelectorAll('.landSwitch,.landRuler,.landRuler span')){
  const r=node.getBoundingClientRect()
  if(r.width&&r.height)arr.push([r.left-box.left+r.width/2,r.top-box.top+r.height/2,r.width/2+4,r.height/2+3])
 }
}
let landRaster
function landTint(g,pos,z){
 if(!document.createElement)return
 if(!landRaster){
  const c=document.createElement('canvas'),ctx=c.getContext('2d'),w=c.width=1164,h=c.height=540
  const pixels=ctx.createImageData(w,h)
  const colors=[[52,137,105],[187,174,53],[196,105,30],[134,57,49]]
  // x=-15..82, y=59..14. Grid centres start at -15.25 / 59.25.
  for(let y=0;y<h;y++){
   const v=.5+(y+.5)/6,j=Math.floor(v),fy=v-j,top=landGrid[j],bottom=landGrid[j+1]
   for(let x=0;x<w;x++){
    const u=.5+(x+.5)/6,i=Math.floor(u),fx=u-i
    const alt=((1-fx)*top[i]+fx*top[i+1])*(1-fy)+((1-fx)*bottom[i]+fx*bottom[i+1])*fy
    const t=(y*w+x)*4,color=colors[alt<200?0:alt<500?1:alt<1000?2:3]
    pixels.data[t]=color[0];pixels.data[t+1]=color[1];pixels.data[t+2]=color[2];pixels.data[t+3]=255
   }
  }
  ctx.putImageData(pixels,0,0);landRaster=c
 }
 g.save();groundClip(g,pos,...pos([29.5,32.35]),z)
 g.globalAlpha=Math.min(.43,(.65-z)*1.25)
 g.drawImage(landRaster,...pos([-15,59]),15520*z,8280*z)
 g.restore()
}



// 人物索引。只按经过核对的双向 ID 表合并人物，别名仅用于检索。
const kinById=new Map(kinData.characters.map(c=>[c.id,c]))
const kinRoute=new Map(lives.map(p=>[kinCodes[p.id],p]))
const kinEdges=new Map(kinData.characters.map(c=>[c.id,[]]))
kinData.relationships.forEach((r,i)=>{
 for(const id of new Set([r.source,r.target]))kinEdges.get(id).push(i)
})
const kinEsc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
const kinRefs=[...new Set([...kinData.characters.flatMap(c=>c.refs),...kinData.relationships.map(e=>e.ref)].filter(Boolean))]
const kinWords=s=>[...new Set(s.filter(Boolean).flatMap(v=>[v,...v.split(/\s*\/\s*/).map(x=>x.split('（')[0])]).map(norm).filter(Boolean))]
const kinKeys=new Map(kinData.characters.map(c=>{
 const p=kinRoute.get(c.id)
 return [c.id,[kinWords([c.name_zh,c.name_en,p?.name,p?.en]),kinWords([...(c.aliases||[]),...(p?.aliases||[])])]]
}))
function kinScore(c,raw){
 const k=norm(raw).replace(/(?:的一生|一生|的生平|生平|的足迹|足迹|的行程|行程|的轨迹|轨迹图|轨迹)$/,'')
 if(!k)return 1
 const [names,aliases]=kinKeys.get(c.id)
 return names.includes(k)?10:aliases.includes(k)?8:names.some(t=>t.startsWith(k))?6:names.some(t=>t.includes(k))?5:aliases.some(t=>t.startsWith(k))?4:aliases.some(t=>t.includes(k))?3:0
}
function kinMatches(raw){
 if(!raw)return kinData.characters
 const ranked=kinData.characters.map(c=>[c,kinScore(c,raw)]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]||a[0].tier-b[0].tier)
 if(!ranked.length||ranked[0][1]<8)return ranked.map(x=>x[0])
 // 精确命中时，仍显示同名人物，但不把身份说明里的亲属当作本人。
 const k=norm(raw).replace(/(?:的一生|一生|的生平|生平|的足迹|足迹|的行程|行程|的轨迹|轨迹图|轨迹)$/,'')
 return ranked.filter(([c,score])=>{
  if(score>=8)return true
  const names=[c.name_zh.split('（')[0],kinRoute.get(c.id)?.name,c.name_en.split(' (')[0]]
  return names.filter(Boolean).some(s=>{
   const label=norm(s)
   return label.includes(k)&&!label.match(/之母|之父|的母亲|的父亲/) && (label.endsWith(k)||label.startsWith(k))
  })
 }).map(x=>x[0])
}
function kinMergeRoutes(k,hits){
 const out=new Set(hits.map(c=>kinRoute.get(c.id)).filter(Boolean))
 if(!hits.length||kinScore(hits[0],k)<8)for(const p of personMatches(k))out.add(p)
 return [...out]
}
function kinName(c){
 const p=kinRoute.get(c.id)
 return p?lifeLabel(p,true):c.name_zh
}
function kinLifeHit(p,feature,row){
 const id=kinCodes[p.id]
 return `<div class="kinResult">${row}<button class="kinResultLink" onclick="openKin('${id}')">${kinEsc(lifeLabel(p,true))} · 人物志与关系图谱　↗</button></div>`
}
function kinSearchRows(cs){
 return `<h3>人物志　·　${cs.length} 条</h3>`+cs.map(c=>`<button class="kinFinderHit" onclick="openKin('${c.id}')"><b>${kinEsc(c.name_zh)}　<small>${kinEsc(c.name_en)}</small></b><strong>${kinEsc(c.book)} ↗</strong><span>${kinEsc(c.summary)}</span></button>`).join('')
}
function kinShelf(){
 return `<div class="kinShelf"><button onclick="openKin()"><b>人物志</b><small>${kinById.size} 个条目</small></button><button onclick="kinBook()"><b>书卷图谱</b><small>按书卷与专题</small></button><button onclick="openPair()"><b>人物对照</b><small>扫罗与大卫</small></button></div>`
}
function kinLocalLink(p,detail=false){
 return `<button onclick="openKin('${kinCodes[p.id]}')">${kinEsc(lifeLabel(p,true))}${detail?' · 人物志':''} ↗</button>`
}
function kinLocal(people){
 if(!people.length)return ''
 return `<div class="kinLoc"><span>人物志</span>${people.map(p=>kinLocalLink(p)).join('')}</div>`
}
const kinView=by('kinView'),kinMain=by('kinMain'),kinGraphHost=by('kinGraph')
let kinState=null,kinHistory=[],kinResume=null
function kinRemember(){
 return {...kinState,top:kinMain.scrollTop,panel:by('kinPanel')?.scrollTop||0,side:by('kinBio')?.scrollTop||0}
}
function kinSnapshot(){return {page:kinRemember(),history:kinHistory.slice()}}
function kinRestore(snap){
 kinHistory=snap.history.slice()
 kinShow(snap.page,true)
}
function kinShow(next,back=false){
 if(!kinView.open){
  halt();lifePause()
  if(!back)kinHistory=[]
  kinView.showModal()
 }else if(!back&&kinState){
  kinHistory.push(kinRemember())
  if(kinHistory.length>45)kinHistory.shift()
 }
 kinState=next
 kinMain.hidden=next.kind==='book'
 kinGraphHost.hidden=!kinMain.hidden
 if(kinGraphHost.hidden){
  ++currentBookLoad
  by('kinProgress').hidden=true
  bookCanvas?.pause()
 }
 for(const kind of ['dir','book'])by(kind==='dir'?'kinDirBtn':'kinBookBtn').setAttribute('aria-pressed',String(kind===next.kind))
 by('kinBack').textContent=kinHistory.length?'‹ 上一页':'‹ 返回'
 if(next.kind==='book'){
  kinMain.innerHTML=''
  kinLoadBook(next.id,back)
 }else{
  if(next.kind==='dir')kinPaintDir()
  else kinPaintPerson()
  kinMain.scrollTop=next.top||0
  const body=by('kinPanel'),bio=by('kinBio')
  if(body)body.scrollTop=next.panel||0
  if(bio)bio.scrollTop=next.side||0
 }
}
function kinPrev(){
 if(kinHistory.length)kinShow(kinHistory.pop(),true)
 else kinCloseAll()
}
function kinCloseAll(){
 kinView.close()
 kinHistory=[];kinState=null
}
function openKin(id){
 if(!id)return kinDirectory()
 if(!kinById.has(id))return
 if(kinView.open&&kinState?.kind==='profile'&&kinState.id===id)return
 kinShow({kind:'profile',id,tab:'ties',page:0,filter:'',stage:-1})
}
function kinDirectory(){
 if(kinView.open&&kinState?.kind==='dir'){by('kinQuery').focus();return}
 kinShow({kind:'dir',term:'',book:'',routed:false})
}
function kinBook(){
 if(kinView.open&&kinState?.kind==='book')return
 if(kinView.open&&kinState?.kind==='profile'&&kinHistory.at(-1)?.kind==='book'&&kinHistory.at(-1).id===kinState.id)return kinPrev()
 kinShow({kind:'book',id:kinView.open&&kinState?.kind==='profile'?kinState.id:''})
}
kinView.addEventListener('cancel',e=>{
 e.preventDefault()
 if(kinState?.kind==='book'&&bookCanvas?.closeOverlay())return
 kinPrev()
})
kinView.addEventListener('close',()=>{
 if(!kinView.open){++currentBookLoad;bookCanvas?.pause()}
})
function kinPaintDir(){
 const books=[...new Set(kinData.characters.flatMap(c=>[c.book,...(c.books||[])]).filter(Boolean))].sort((a,b)=>kinBookOrder.indexOf(a)-kinBookOrder.indexOf(b))
 kinMain.innerHTML=`<div class="kinDirectory">
 <div class="kinDirHead"><div><small>THE LAND　/　人物志</small><h1>圣经人物索引</h1></div><p>${kinById.size} 个条目　·　${kinData.relationships.length} 条关系　·　${lives.length} 份生平地图</p></div>
 <div class="kinTools">
 <input id="kinQuery" type="search" aria-label="按人物姓名或别名查找" placeholder="中文、英文或别名" value="${kinEsc(kinState.term)}" oninput="kinState.term=this.value;kinDirList()" onkeydown="if(event.key==='Enter'&&!event.isComposing)by('kinIndex').querySelector('button')?.click()">
 <select aria-label="按书卷筛选人物" onchange="kinState.book=this.value;kinDirList()"><option value="">全部书卷</option>${books.map(b=>`<option ${kinState.book===b?'selected':''}>${kinEsc(b)}</option>`).join('')}</select>
 <button id="kinRouted" onclick="kinState.routed=!kinState.routed;kinDirList()">有地图</button></div>
 <div class="kinQuick"><span>常用人物</span>${['abraham','moses','joshua','saul','david','nehemiah','jesus','peter','paul'].filter(id=>kinById.has(id)).map(id=>`<button onclick="openKin('${id}')">${kinEsc(kinById.get(id).name_zh)}</button>`).join('')}</div>
 <p id="kinTotal" aria-live="polite"></p><div id="kinIndex"></div></div>`
 kinDirList()
}
function kinDirList(){
 const {term,book,routed}=kinState
 const cs=kinMatches(term.trim()).filter(c=>(!routed||kinRoute.has(c.id))&&(!book||c.book===book||c.books?.includes(book)))
 by('kinRouted').setAttribute('aria-pressed',String(routed))
 by('kinTotal').textContent=cs.length?'共 '+cs.length+' 个条目':'没有匹配的人物，试试其他姓名或放宽书卷筛选。'
 by('kinIndex').innerHTML=cs.map(c=>`<button onclick="openKin('${c.id}')"><span>${kinEsc(c.book)}${kinRoute.has(c.id)?'<i>生平地图</i>':''}</span><b>${kinEsc(kinName(c))}</b><small>${kinEsc(c.name_en)}</small></button>`).join('')
}

function kinPaintPerson(){
 const id=kinState.id,c=kinById.get(id),p=kinRoute.get(id)
 const meta=[c.book,c.line?.split('/')[0].trim(),p&&lifeIdentities[p.id]].filter(Boolean)
 const alts=(c.aliases||[]).map(a=>a.split('/')[0].trim()).filter(a=>a&&a!==c.name_zh)
 kinMain.innerHTML=`<div class="kinPerson">
 <div id="kinBio">
 <div class="kinOverline">${meta.map(kinEsc).join('　·　')}</div>
 <h1>${kinEsc(c.name_zh)}</h1><div lang="en" class="kinEnglish">${kinEsc(c.name_en)}</div>
 ${p?`<div class="kinActions"><button class="kinPrimary" onclick="kinGoLife('${id}')">生平地图　↗</button><button onclick="kinPair()">人物对照</button></div>`:''}
 <p>${kinEsc(c.summary)}</p>
 ${alts.length?`<div class="kinAliases">别名　${alts.map(kinEsc).join('、')}</div>`:''}
 <div class="kinCitations">${c.refs.map(r=>kinRefBtn(r)).join('')}</div>
 ${p?'':`<div class="kinNote">此条目暂无独立生平地图。</div>`}
 <div class="infoTail"><button type="button" onclick="infoShow('report')">纠错反馈</button><button type="button" onclick="infoShow('sources')">资料与版权</button></div>
 </div>
 <div class="kinWorkspace">
 <div id="kinTabs" role="group" aria-label="人物志内容"></div>
 <div id="kinPanel"></div>
 </div></div>`
 kinSwitch(kinState.tab,false)
}
function kinRefBtn(ref,edge=-1){
 if(!ref)return ''
 const dim=!kinAvailable.has(ref)
 return `<button class="kinRef${dim?' kinRange':''}" title="${dim?'查看出处':'查看和合本节选'}" onclick="kinRead(${kinRefs.indexOf(ref)},${edge})">${kinEsc(ref)}</button>`
}
function kinRenderReading(index,edge=-1,row=-1,extra=0){
 const r=kinData.relationships[edge],p=kinRoute.get(kinState.id)
 const src=row>=0?lifeSource(p.rows[row]):null
 const [label,text]=src?[src.r,...(src.more||[])][extra]:[kinRefs[index],kinVerses?.[kinRefs[index]]]
 const context=r?`<div class="kinQuoteRel"><b>${kinEsc(kinById.get(r.source).name_zh)}　→　${kinEsc(kinById.get(r.target).name_zh)}</b><p>${kinEsc(r.type)} · ${kinEsc(r.label_zh)}${r.inferred?'（推断）':''}</p>${r.note?`<p>${kinEsc(r.note)}</p>`:''}</div>`:''
 by('kinRefTitle').textContent=(text?.length?'和合本 · ':'经文出处 · ')+label
 by('kinTextBody').innerHTML=context+(text?.length?text.map(([n,t])=>`<p class="verse"><sup>${kinEsc(n)}</sup> ${kinEsc(t)}</p>`).join(''):`<p>此处仅收录经文出处。请在常用圣经中查阅《${kinEsc(label)}》。</p>`)
 by('kinTextBody').scrollTop=0
 if(!by('kinText').open)by('kinText').showModal()
}
function kinSwitch(tab,move=true){
 kinState.tab=tab
 const id=kinState.id,p=kinRoute.get(id),n=kinEdges.get(id).length
 const tabs=[['ties','人物关系 '+n],...(p?[['trail','生平足迹 '+p.rows.length]]:[]),['refs','相关经文']]
 by('kinTabs').innerHTML=tabs.map(([k,t])=>`<button aria-pressed="${tab===k}" onclick="kinSwitch('${k}')">${t}</button>`).join('')
 if(tab==='ties')kinPaintTies()
 if(tab==='trail')kinPaintTrail(p)
 if(tab==='refs')kinPaintRefs()
 by('kinPanel').scrollTop=0
 if(move&&innerWidth<=780)by('kinTabs').scrollIntoView({block:'start'})
}
function kinTieText(r,id,o){
 const from=r.source===id
 if(r.type==='生育')return from?o.gender==='F'?'女儿':o.gender==='M'?'儿子':'子女':r.label_zh
 if(r.type.startsWith('配偶'))return from?r.label_zh:'丈夫'
 if(['兄弟姊妹','同工','盟约'].includes(r.type))return r.label_zh||r.type
 return (from?'→ ':'← ')+(r.label_zh||r.type)
}
function kinTieKind(r){
 return ['生育','兄弟姊妹','配偶-妻','配偶-妾'].includes(r.type)?'家族':['战争','冲突','欺骗','审判'].includes(r.type)?'冲突':'交往'
}
function kinPaintTies(){
 const {id,filter}=kinState,all=kinEdges.get(id),c=kinById.get(id),p=kinRoute.get(id)
 const group=t=>all.filter(i=>!t||kinTieKind(kinData.relationships[i])===t)
 const subset=group(filter),size=8,count=Math.ceil(subset.length/size)
 const page=kinState.page=Math.max(0,Math.min(kinState.page,count-1))
 const items=subset.slice(page*size,(page+1)*size)
 const choices=['','家族','交往','冲突'].filter(t=>group(t).length)
 const tools=choices.length>2?choices.map(t=>`<button aria-pressed="${t===filter}" onclick="kinState.page=0;kinState.filter='${t}';kinPaintTies()">${t||'全部'} ${group(t).length}</button>`).join(''):''
 const pages=count>1?`<div class="kinPager"><button aria-label="上一组关系" ${page?'':'disabled'} onclick="kinState.page--;kinPaintTies()">‹</button>${page+1} / ${count}<button aria-label="下一组关系" ${page+1<count?'':'disabled'} onclick="kinState.page++;kinPaintTies()">›</button></div>`:''
 let cards='',lines=''
 const rows=Math.ceil(items.length/2)
 items.forEach((i,n)=>{
  const r=kinData.relationships[i],o=kinById.get(r.source===id?r.target:r.source),second=kinRoute.get(o.id),kind=kinTieKind(r)
  const ink=kind==='家族'?'#a36e34':kind==='冲突'?'#a45542':'#227365'
  const y=100*(Math.floor(n/2)+.5)/rows,right=n%2
  lines+=`<path stroke="${ink}" ${r.inferred?'stroke-dasharray="5 5"':''} vector-effect="non-scaling-stroke" d="M50 50 C${right?65:35} 50 ${right?56:44} ${y} ${right?77:23} ${y}"/>`
  const compare=p&&second&&second!==p?`<button class="kinCompare" onclick="kinPair('${o.id}')" title="在地图上对照两人">对照</button>`:''
  cards+=`<div class="kinBranch${r.inferred?' inferred':''}" style="--twig:${ink};grid-area:${Math.floor(n/2)+1}/${right?3:1}">
  <button class="kinTarget" onclick="openKin('${o.id}')" title="${kinEsc(o.summary)}"><b>${kinEsc(o.name_zh)} <i>›</i></b><span>${kinEsc(kinTieText(r,id,o))}${r.inferred?' · 推断':''}</span></button>
  <div>${kinRefBtn(r.ref,i)}${compare}</div></div>`
 })
 by('kinPanel').innerHTML=all.length?`<div class="kinControls">${tools}${pages}</div>
 <div class="kinNetwork">
 <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" stroke-width="1.5" aria-hidden="true">${lines}</svg>
 <div class="kinHub"><small>人物关系</small><b>${kinEsc(c.name_zh)}</b></div>${cards}</div>
 <div class="kinHint">点姓名切换人物，点经文查看依据。箭头从关系发起者指向对方，虚线表示推断。</div>`:`<p class="kinHint">此条目尚无直接关系记录。可查阅相关经文或浏览书卷图谱。</p>`
 by('kinPanel').scrollTop=0
}
function kinPaintTrail(p){
 const stage=kinState.stage
 const tools=['全部阶段',...p.stages].map((t,j)=>`<button aria-pressed="${stage===j-1}" onclick="kinState.stage=${j-1};kinPaintTrail(kinRoute.get(kinState.id))">${kinEsc(t)}</button>`).join('')
 by('kinPanel').innerHTML=`<div class="kinControls">${tools}</div><div class="kinSteps">`+p.rows.map((a,j)=>{
  if(stage!==-1&&a.s!==stage)return ''
  const src=lifeSource(a),site=studyByRow.get(a)?.site
  return `<div class="kinStep" style="--twig:${lifeColor(a.s)}"><div><b>${pad(j+1)}　${kinEsc(a.n)}</b><small>${kinEsc(p.stages[a.s])}</small></div><p>${kinEsc(a.title)}</p><div class="kinRowLinks"><button onclick="kinRead(-1,-1,${j})">${kinEsc(src.r[0])}</button>${site?`<button onclick="kinPlace(${j})">地点志 ↗</button>`:''}<button onclick="kinGoLife('${kinState.id}',${j})">${a.loc?'地图定位':'查看记载'} ↗</button></div></div>`
 }).join('')+'</div>'
 by('kinPanel').scrollTop=0
}
function kinPaintRefs(){
 const id=kinState.id,c=kinById.get(id),p=kinRoute.get(id)
 const unique=new Set(c.refs)
 const edges=kinEdges.get(id).filter(i=>{
  const ref=kinData.relationships[i].ref
  if(!ref||unique.has(ref))return false
  unique.add(ref);return true
 })
 const rows=p?p.rows.map((a,j)=>{
  const src=lifeSource(a)
  const links=[src.r,...(src.more||[])].map((r,k)=>`<button class="kinRef" onclick="kinRead(-1,-1,${j},${k})">${kinEsc(r[0])}</button>`).join('')
  return `<div class="kinRefRow"><button onclick="kinGoLife('${id}',${j})">${kinEsc(a.n)} · ${kinEsc(a.title)} ↗</button><div>${links}</div></div>`
 }).join(''):''
 by('kinPanel').innerHTML=`<div class="kinReadList"><p>点选经文阅读和合本节选。虚线下划线标明仅收录出处。</p>
 <h3>人物出处</h3>${c.refs.map(x=>kinRefBtn(x)).join('')}
 ${edges.length?'<h3>关系出处</h3>'+edges.map(i=>kinRefBtn(kinData.relationships[i].ref,i)).join(''):''}
 ${rows?'<h3>行程记载</h3>'+rows:''}</div>`
}

// 人物志作为独立的阅读层。跳到已有地图时保存其原选区、阶段和阅读位置。
function kinStudyJump(run){
 const first=!studyView.open,mark=kinSnapshot()
 kinView.close()
 run()
 if(first)studyTrail.push({rootKin:mark})
 else if(studyTrail.length)studyTrail.at(-1).kin=mark
}
function kinPair(other){
 const p=kinRoute.get(kinState.id),second=kinRoute.get(other)
 if(!p)return
 kinStudyJump(()=>openPair(p.id,second?.id))
}
function kinPlace(j){
 const p=kinRoute.get(kinState.id),row=studyByRow.get(p.rows[j])
 if(row?.site)kinStudyJump(()=>openPlace(row.site.id,row))
}
function kinGoLife(id,j){
 const p=kinRoute.get(id)
 if(!p)return
 const oldLife=lifeModal.open&&life?{id:life.id,at:lifeAt,stage:lifeStage,sheet:personSheet,box:{...lifeViewbox},pan:screenPan.life,top:by('lifeRead').scrollTop,back:by('lifeBack').textContent,only:lifeModal.classList.contains('onlyMap')}:null
 const oldStudy=studyView.open&&study?{state:study,trail:studyTrail,box:{...studyBox},top:by('studyRead').scrollTop,left:by('studyFilters').scrollLeft}:null
 kinResume={snapshot:kinSnapshot(),prior:kinResume,oldLife,oldStudy,find:finder.open}
 kinView.close()
 if(oldStudy)closeStudy()
 if(oldLife?.only)onlyMap(false)
 if(oldLife&&life===p){
  if(j!==undefined)personStop(j)
  by('lifeBack').textContent='‹ 人物志'
 }else showLife(p.id,j??0)
}
function kinReturnLife(){
 if(!kinResume)return false
 const {snapshot,prior,oldLife,oldStudy,find}=kinResume
 kinResume=prior
 lifePause()
 if(oldLife){
  showLife(oldLife.id,oldLife.at)
  lifeStage=oldLife.stage
  lifeRebuild();personRead(oldLife.sheet)
  lifeViewbox={...oldLife.box};screenPan.life=oldLife.pan;lifeRedraw()
  by('lifeRead').scrollTop=oldLife.top
  by('lifeBack').textContent=oldLife.back
  if(oldLife.only)onlyMap(true)
 }else{
  lifeModal.close()
  if(find&&!finder.open)finder.showModal()
 }
 if(oldStudy){
  study=oldStudy.state;studyTrail=oldStudy.trail;studyBox=oldStudy.box
  studyView.showModal()
  renderStudy(false)
  by('studyRead').scrollTop=oldStudy.top
  by('studyFilters').scrollLeft=oldStudy.left
 }
 kinRestore(snapshot)
 return true
}
lifeModal.addEventListener('cancel',e=>{
 if(!e.defaultPrevented&&kinResume){e.preventDefault();kinReturnLife()}
})


// 自适应研读栏，三个视图各自保留分隔比例。
function screenStudyOnly(enable){
 const btn=by('studyExpand')
 studyView.classList.toggle('mapSolo',!!enable)
 btn.setAttribute('aria-pressed',String(!!enable))
 const target=enable?by('studyRestore'):btn
 target.focus({preventScroll:true})
}
function screenResizeLife(){
 if(!lifeModal.open||!life||!lifeMap.clientWidth||!lifeMap.clientHeight)return
 if(!screenPan.life||!lifeViewbox)return lifeFit()
 lifeViewbox.z=Math.min(7,Math.max(lifeViewbox.z,lifeMap.clientWidth/15520,lifeMap.clientHeight/8280))
 lifeClamp();lifeRedraw()
}
function screenResizeStudy(){
 if(!study||!studyView.open||!studyCanvas.clientWidth||!studyCanvas.clientHeight)return
 if(!screenPan.study||!studyBox)return studyFit()
 studyBox.z=Math.min(7,Math.max(studyBox.z,studyCanvas.clientWidth/15520,studyCanvas.clientHeight/8280))
 drawStudy()
}
function screenSetup(){
 if(!document.documentElement||typeof window.matchMedia!=='function')return
 const landscape=window.matchMedia('(min-width:520px) and (max-height:520px) and (orientation:landscape)')
 for(const [name,bodyId,geoId,groundId] of [['main','mainSplit','map','map'],['life','lifeBody','lifeGeo','lifeGround'],['study','studyBody','studyGeo','studyGround']]){
  const panel=by(bodyId),bar=by(name+'Splitter'),geo=by(geoId),ground=by(groundId)
  const base=name==='life' ? .51 : .49
  let ratio=base,sliding=null,scheduled=0
  function apply(){
   const h=panel.clientHeight,bh=bar.offsetHeight
   if(!h||!bh||landscape.matches)return
   const topSpace=geo===ground?0:geo.offsetHeight-ground.offsetHeight
   const min=Math.min(Math.round(h*.53),Math.max(126,topSpace+113))
   const max=Math.max(min,h-bh-Math.min(159,Math.round(h*.32)))
   const val=Math.min(max,Math.max(min,Math.round(h*ratio)))
   const height=val+'px'
   if(panel.style.getPropertyValue('--sheet-height')!==height)panel.style.setProperty('--sheet-height',height)
   for(const [key,value] of [['min',min],['max',max],['now',val]])bar.setAttribute('aria-value'+key,String(Math.round(value/h*100)))
   bar.setAttribute('aria-valuetext','地图占 '+Math.round(val/h*100)+'%')
  }
  const later=()=>{if(!scheduled)scheduled=requestAnimationFrame(()=>{scheduled=0;apply()})}
  function step(){
   ratio=ratio<base-.065?base:ratio>base+.065 ? .29 : .73
   apply()
  }
  bar.addEventListener('pointerdown',e=>{
   if(!e.isPrimary||e.button!==0)return
   e.preventDefault()
   sliding={id:e.pointerId,y:e.clientY,offset:geo.offsetHeight,moved:false}
   bar.setPointerCapture(e.pointerId)
   bar.setAttribute('data-moving','')
  })
  bar.addEventListener('pointermove',e=>{
   if(!sliding||sliding.id!==e.pointerId)return
   const dy=e.clientY-sliding.y
   if(Math.abs(dy)<4&&!sliding.moved)return
   sliding.moved=true
   ratio=Math.min(.8,Math.max(.2,(sliding.offset+dy)/Math.max(1,panel.clientHeight)))
   later()
  })
  function release(e){
   if(!sliding||sliding.id!==e.pointerId)return
   const tap=!sliding.moved&&e.type==='pointerup'
   sliding=null
   bar.removeAttribute('data-moving')
   if(tap)step()
   else apply()
  }
  for(const type of ['pointerup','pointercancel','lostpointercapture'])bar.addEventListener(type,release)
  bar.addEventListener('keydown',e=>{
   const key=e.key
   if(!['Enter',' ','ArrowUp','ArrowDown','Home','End','0'].includes(key))return
   e.preventDefault();e.stopPropagation()
   if(key==='Enter'||key===' ')return step()
   const start=geo.offsetHeight/Math.max(1,panel.clientHeight)
   ratio=key==='Home' ? .2 : key==='End' ? .8 : key==='0' ? base : start+(key==='ArrowUp'?-.06:.06)
   apply()
  })
  if(typeof ResizeObserver!=='undefined'){
   const ro=new ResizeObserver(later)
   ro.observe(panel);ro.observe(bar)
   const compact=new ResizeObserver(()=>{
    if(ground.clientHeight)ground.classList.toggle('miniCanvas',ground.clientHeight<181)
   })
   compact.observe(ground)
  }
  window.addEventListener('resize',later)
  apply()
 }
 const vv=window.visualViewport
 function adjustKeyboard(){
  const root=document.documentElement
  const editing=(document.activeElement?.shadowRoot?.activeElement||document.activeElement)?.matches?.('input[type="search"],input[type="text"],textarea')
  const kb=vv&&editing&&vv.scale<1.05&&vv.height<innerHeight-85
  root.classList.toggle('hasKeyboard',!!kb)
  if(kb){
   root.style.setProperty('--kb-top',Math.round(vv.offsetTop)+'px')
   root.style.setProperty('--kb-height',Math.round(vv.height)+'px')
  }
 }
 vv?.addEventListener('resize',adjustKeyboard)
 vv?.addEventListener('scroll',adjustKeyboard)
 document.addEventListener('focusin',adjustKeyboard)
 document.addEventListener('focusout',()=>requestAnimationFrame(adjustKeyboard))
 const openAtlasMenu=by('atlasSettings')
 if(!document.fullscreenEnabled&&!document.webkitFullscreenEnabled){
  by('full').hidden=true
  const entry=openAtlasMenu.querySelector('[onclick*="toggleFull"]')
  if(entry)entry.hidden=true
 }
}
screenSetup()




/* 关于本站与纠错。未提交的数据只保留在当前页面。 */
const infoTabs=[...document.querySelectorAll('#help [role=tab]')]
function infoPage(key,focus=true){
 const selected=by('info-'+key)
 for(const tab of infoTabs){
  const active=tab===selected
  tab.setAttribute('aria-selected',String(active))
  tab.tabIndex=active?0:-1
  by(tab.getAttribute('aria-controls')).hidden=!active
 }
 by('infoScroll').scrollTop=0
 if(focus)selected.focus({preventScroll:true})
}
function infoReading(){
 if(kinView.open&&kinState){
  const person=kinById.get(kinState.id)
  return ['人物志',person?.name_zh,kinState.kind==='book'?'书卷图谱':''].filter(Boolean).join(' · ')
 }
 if(studyView.open&&study){
  const who=study.mode==='place'?'地点志':'人物对照 · '+study.pair.map(p=>p.name).join('与')
  return [who,study.site?.label||study.site?.n,study.record?.raw?.r?.[0]].filter(Boolean).join(' · ')
 }
 if(lifeModal.open&&life){
  const row=life.rows[lifeAt]
  return [life.name+'生平',row?.n,row?.title,row&&lifeSource(row)?.r?.[0]].filter(Boolean).join(' · ')
 }
 const stop=currentHistory()
 return stop?[chapterNames[stop.band],stop.title,stop.ref].filter(Boolean).join(' · '):'历史全景'
}
function infoShow(key='about'){
 if(by('atlasSettings').open)by('atlasSettings').close()
 halt()
 if(lifeClock!==null)lifePause()
 const where=by('issueWhere')
 if(!by('issueText').value.trim()&&!by('issueRef').value.trim())where.value=infoReading()
 by('issueResult').textContent=''
 by('issueManual').hidden=true
 infoPage(key,false)
 by('help').showModal()
 by('info-'+key).focus({preventScroll:true})
}
function infoVisit(target){
 by('help').close()
 if(kinView.open)kinCloseAll()
 if(studyView.open)closeStudy()
 if(lifeModal.open)lifeModal.close()
 if(target==='life')showLife('david')
 if(target==='place')openPlace(studyByName.get('希伯仑')[0].id)
 if(target==='history')historySeek(historySections.at(-1).first)
}
function infoInit(){
 const fields={infoPeriods:historySections.length,infoStops:historyStops.length,infoLives:lives.length,infoPeople:kinData.characters.length}
 for(const [key,value] of Object.entries(fields))by(key).textContent=value
 by('editionName').textContent=edition.offline?'离线版':'网络版'
 by('useEdition').textContent=edition.offline?'地图、经文节选与图谱可离线使用。外部资料和问卷需联网。':'网络版会在需要时加载局部地形、人物经文和书卷图谱。请保持联网。'
 infoTabs.forEach((tab,n)=>{
  tab.onclick=()=>infoPage(tab.id.slice(5))
  tab.onkeydown=e=>{
   const k={ArrowLeft:(n+3)%4,ArrowRight:(n+1)%4,Home:0,End:3}[e.key]
   if(k===undefined)return
   e.preventDefault()
   infoTabs[k].click()
  }
 })
 const form=by('issueForm'),result=by('issueResult'),manual=by('issueManual')
 form.oninput=()=>{result.textContent='';manual.hidden=true}
 form.onsubmit=async e=>{
  e.preventDefault()
  const [where,note,ref]=['issueWhere','issueText','issueRef'].map(id=>by(id).value.trim())
  if(!where||!note){result.textContent='请填写具体位置和修改建议。';by(!where?'issueWhere':'issueText').focus();return}
  const body=['《应许之地》纠错反馈',by('editionName').textContent+' '+by('releaseNo').textContent+' · '+by('releaseDate').dateTime,'位置　'+where,'问题与建议　'+note,ref&&'参考依据　'+ref].filter(Boolean).join('\n')
  manual.hidden=true
  if(e.submitter===by('saveIssue')){
   const file=URL.createObjectURL(new Blob(['\ufeff',body,'\n'],{type:'text/plain;charset=utf-8'}))
   const a=document.createElement('a')
   a.href=file;a.download='应许之地-纠错反馈.txt';form.append(a);a.click();a.remove()
   setTimeout(()=>URL.revokeObjectURL(file),30000)
   result.textContent='已生成文本文件，请保存后转交维护者。'
   return
  }
  let copied=false
  try{await navigator.clipboard.writeText(body);copied=true}catch{}
  if(!copied){
   manual.value=body;manual.hidden=false;manual.focus();manual.select()
   try{copied=document.execCommand('copy')}catch{}
   if(copied){manual.hidden=true;by('copyIssue').focus()}
  }
  result.textContent=copied?'反馈已复制，请转交维护者。':'请选中下方内容手动复制，或保存为文本。'
 }
}
infoInit()



/* 初始地图只依赖主地形。局部地形、人物经文和图谱按需加载。 */
let localState='idle',kinQuoteRequest=null
let kinVerses=edition.offline?edition.quotes:null
function needLocalTerrain(){
 if(localState==='idle'){
  localState='loading'
  tile.onload=()=>{
   localState='loaded';ready=2
   draw()
   if(lifeModal.open&&life)lifeRedraw()
   if(studyView.open&&study)drawStudy()
   if(finder.open&&by('lifePreview'))list()
  }
  tile.onerror=()=>{
   localState='failed'
   // 加载失败时仍保留完整大区底图，避免反复请求同一资源。
   setTimeout(()=>{if(localState==='failed')localState='idle'},12000)
  }
  tile.src=edition.detail
 }
 return localState==='loaded'
}
function loadPassages(){
 if(kinVerses)return Promise.resolve(kinVerses)
 if(!kinQuoteRequest)kinQuoteRequest=fetch(edition.quotes).then(res=>{
  if(!res.ok)throw Error('经文资源无法读取')
  return res.json()
 }).then(values=>{
  if(!values||typeof values!=='object'||!Array.isArray(values[kinAvailable.values().next().value]))throw Error('经文数据缺失')
  return kinVerses=values
 }).finally(()=>kinQuoteRequest=null)
 return kinQuoteRequest
}
// 图谱在当前页面中绘制，首次使用时才下载布局库。经文在读者点选出处时另行读取。
let graphLibTask=null,bookCanvas=null,currentBookLoad=0
function loadGraphLib(){
 if(typeof createLandGraph==='function')return Promise.resolve()
 if(!graphLibTask)graphLibTask=new Promise((resolve,reject)=>{
  if(edition.offline){reject(Error('离线图谱资源不完整'));return}
  const s=document.createElement('script')
  let done=false
  const finish=ok=>{
   if(done)return
   done=true
   clearTimeout(limit)
   s.remove()
   ok?resolve():reject(Error('未能载入图谱组件'))
  }
  const limit=setTimeout(()=>finish(false),16000)
  s.onload=()=>finish(typeof createLandGraph==='function')
  s.onerror=()=>finish(false)
  s.src=edition.graph
  document.head.appendChild(s)
 }).finally(()=>{graphLibTask=null})
 return graphLibTask
}
function kinCreateBook(){
 const labels=Object.fromEntries(kinData.characters.map(c=>{
  const p=kinRoute.get(c.id)
  return [c.id,[c.name_zh,c.name_en,...(c.aliases||[]),p?.name,p?.en,...(p?.aliases||[])].filter(Boolean)]
 }))
 return createLandGraph(kinGraphHost,kinData,labels,{
  routes:kinRoute,refs:kinAvailable,
  read(ref){
   const i=kinRefs.indexOf(ref)
   if(i>=0)kinRead(i)
  },
  profile:id=>openKin(id),life:id=>kinGoLife(id)
 })
}
const graphPaint=()=>new Promise(resolve=>requestAnimationFrame(resolve))
async function kinLoadBook(id,restore=false){
 const turn=++currentBookLoad,box=by('kinProgress')
 const active=()=>turn===currentBookLoad&&kinView.open&&kinState?.kind==='book'&&kinState.id===id&&!kinGraphHost.hidden
 box.innerHTML='<div class="bookWait" aria-hidden="true"></div><span>正在绘制人物图谱…</span>'
 box.hidden=false
 kinGraphHost.setAttribute('aria-busy','true')
 try{
  await loadGraphLib()
  if(!active())return
  if(!bookCanvas)bookCanvas=kinCreateBook()
  // 窗口刚打开或手机转屏时，先等到绘图区有尺寸再做力导向布局。
  for(let i=0;i<10&&!bookCanvas.sized();i++){
   await graphPaint()
   if(!active())return
  }
  if(!bookCanvas.sized())throw Error('图谱尚未取得显示尺寸')
  if(!restore||!bookCanvas.resume(id))bookCanvas.open(id)
  await graphPaint()
  if(!active())return
  if(!bookCanvas.visible(restore?'':id)){
   bookCanvas.open(id)
   await graphPaint()
   if(!active())return
   if(!bookCanvas.visible(id))throw Error('图谱节点未能显示')
  }
  kinGraphHost.setAttribute('aria-busy','false')
  box.hidden=true
 }catch(error){
  if(!active())return
  console.warn('无法显示人物图谱',error)
  bookCanvas?.dispose()
  bookCanvas=null
  kinGraphHost.setAttribute('aria-busy','false')
  box.innerHTML='<span></span><div class="bookButtons"><button type="button">重新载入</button><button type="button">人物索引</button></div>'
  box.firstElementChild.textContent=edition.offline?'图谱暂时无法显示。请重试或检查离线文件是否完整。':'图谱暂时无法显示。请检查网络后重试。'
  box.querySelector('button').onclick=()=>kinLoadBook(id)
  box.querySelector('button:last-child').onclick=kinDirectory
  box.hidden=false
 }
}


let currentQuoteLoad=0
async function kinRead(index,edge=-1,row=-1,extra=0){
 const turn=++currentQuoteLoad,dlg=by('kinText'),body=by('kinTextBody')
 if(row<0&&!kinVerses&&kinAvailable.has(kinRefs[index])){
  by('kinRefTitle').textContent=kinRefs[index]
  body.textContent='正在载入经文…'
  if(!dlg.open)dlg.showModal()
  try{await loadPassages()}
  catch{
   if(turn!==currentQuoteLoad||!dlg.open)return
   body.innerHTML='<p>经文暂时无法载入，请检查网络连接。</p><button type="button">重试</button>'
   body.querySelector('button').onclick=()=>kinRead(index,edge,row,extra)
   return
  }
  if(turn!==currentQuoteLoad||!dlg.open)return
 }
 kinRenderReading(index,edge,row,extra)
}
function startEdition(){
 land.onload=()=>{
  ready=1
  size()
  new ResizeObserver(size).observe(map)
  start()
  window.onhashchange=start
  by('atlasBoot').hidden=true
 }
 land.onerror=()=>{by('bootText').textContent=edition.offline?'无法读取地形，请检查文件是否完整。':'地图加载失败，请检查网络后重试。';by('bootRetry').hidden=false}
 land.src=edition.terrain
}
startEdition()

