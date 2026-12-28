const Review = (function buildReview(){
  const isTarget=()=>typeof CUR_KEY==="undefined"||CUR_KEY==="weld_co2"||CUR_KEY==="weld_arc";
  const tidy=s=>String(s||"").replace(/<span class="frac"><span>(.*?)<\/span><span>(.*?)<\/span><\/span>/g,"($1)÷($2)").replace(/<sup>/g,"^").replace(/<br\s*\/?>|<\/li>/gi," ").replace(/<[^>]*>/g,"").replaceAll("&nbsp;"," ").replaceAll("&lt;","<").replaceAll("&gt;",">").replaceAll("&amp;","&").replace(/\s+/g," ").trim();
  const norm=s=>tidy(s).toLowerCase().replace(/[^\da-z가-힣]/g,"");
  const plainNeg=/아닌\s*(것|내용|항목|경우|방법|이유|사항|기호|법|재료|종류|요인|뜻|대상)|않[은는]\s*(것|내용|항목|경우|사항|방법|대상)|틀린|틀리게|부적절한|부적당한|단점이\s*아닌|잘\s*못|(?:거리|관계|관련[성도]?)[가이]?\s*(?:가장\s*)?(?:먼|적은|작은|없는)|관련[성이 ]*가?\s*가장\s*(작|적)|해당[^\s]*\s*않|볼\s*수\s*없|옳지\s*못/;
  const splitEx=s=>s.split(/<br\s*\/?>|<\/li>|(?<=[다요음임됨])\.\s+|(?=[①②③④])/).map(tidy).filter(t=>t.length>3);
  const sign=(it)=> (it.q+"|"+it.o.join("|")+"|"+it.a).split("").reduce((a,b)=>Math.imul(a^b.charCodeAt(0),16777619),2166136261)>>>0;
  function written(it){
    const row=window.CBT_REASONS?.[it.id];
    return row&&row.length>=6&&row[0]===sign(it)?row:null;
  }
  const lessonCache=new Map();
  function lesson(it){
    const key=typeof CUR_KEY==="undefined"?"safety":CUR_KEY;
    if(!lessonCache.has(key)){
      const source=typeof Basics!=="undefined"?Basics.units():[];
      const notes=typeof getConceptPack==="function"?getConceptPack().items:[];
      lessonCache.set(key,[...source,...notes].map(u=>({u,keys:[...new Set((u.keywords||[]).map(norm).filter(t=>t.length>=2&&!/^(용접|아크|재해|교육|작업|금속|관리|보호구|원인|전류|전압|위험|법령|안전|변형|금지|전기|검사|강도|도면|가스|재료|사고|접지|규정|조건|방법|점검|구조)$/.test(t)))]})));
    }
    const stem=norm(it.q), proof=norm(it.ex), right=norm(it.o[it.a-1]);
    let best=0,pick;
    for(const {u,keys} of lessonCache.get(key)){
      if(u.s&&u.s!==it.s&&key==="safety")continue;
      if(u.id==="s106"&&!/라인|스태프|조직형/.test(stem))continue;
      let score=0;
      for(const term of keys){
        if(/^\d+$/.test(term))continue;
        if(term.length<3&&!/TIG|MIG|MAG|기공|용입|피닝|버드|수축|전도|압력|침탄|질화|피치|치수|용착|분진|진동/i.test(term))continue;
        const direct=stem.includes(term);
        if(!direct&&!(right.includes(term)&&proof.includes(term)))continue;
        if(direct&&!proof.includes(term)&&!right.includes(term)&&term.length<5)continue;
        score+=Math.min(7,term.length)+(direct?2:0)+(proof.includes(term)?2:0);
      }
      if(score>=7&&score>best){best=score;pick=u}
    }
    return pick;
  }
  function numberValue(t){
    const m=tidy(t).replace(/(?<=\d),(?=\d{3})/g,"").match(/^(-?\d+(?:\.\d+)?)\s*([^\d]*)$/);
    return m?[Number(m[1]),m[2]]:null;
  }
  // 같은 종목에서 실제로 그 용어를 정답으로 묻는 정의형 문항만 보충 예시로 써요.
  const termBank=new Map();
  function knownTerm(t){
    const k=norm(t);
    if(k.length<2||k.length>16||/\d/.test(k)||!/^[가-힣a-z]+$/.test(k))return "";
    const key=typeof CUR_KEY==="undefined"?"safety":CUR_KEY;
    if(!termBank.has(key)){
      const bank=new Map();
      for(const id of ALL){
        const item=Q[id],question=tidy(item.q),name=tidy(item.o[item.a-1]),tag=norm(name);
        if(item.fig||item.out||tag.length<2||tag.length>16||bank.has(tag)||name.length>28||question.length>135)continue;
        if(plainNeg.test(question)||/다음의|다음과|가장|그림|법령|규칙|기준|이 중|아래|[ㄱㄴ㉠①]|몇 |보기|빈칸|ᄀ|옳은/.test(question))continue;
        if(!/(?:무엇이?라(?:고)?\s*하는가|무엇인가|명칭은|이름은|용어는)\s*\?$/.test(question))continue;
        if(!norm(item.ex).includes(tag))continue;
        bank.set(tag,"이 용어가 답인 예를 볼까요? “"+question+"” → "+name+" ("+item.rlabel+" "+item.n+"번)");
      }
      termBank.set(key,bank);
    }
    return termBank.get(key).get(k)||"";
  }
  function contrast(opts,i,a,neg){
    const mine=opts[i],key=opts[a];
    if(!mine||!key)return "두 그림에서 모양과 표시 위치를 확인하세요. 판별 단서는 정답 그림과 함께 기본 해설에 있어요.";
    const words=s=>s.match(/[-+]?\d+(?:[.,]\d+)*\s*(?:[a-zA-Z%℃㎜㎝㎡]+|시간|개월|일|분|명|회|년|주|톤)?|[가-힣a-zA-Z]+/g)||[];
    const one=words(mine),two=words(key);
    let begin=0,end=0;
    while(begin<Math.min(one.length,two.length)&&one[begin]===two[begin])begin++;
    while(end<Math.min(one.length,two.length)-begin&&one[one.length-1-end]===two[two.length-1-end])end++;
    const piece=t=>t.slice(begin,t.length-end).join(" ");
    const x=piece(one),y=piece(two);
    if((begin||end)&&x&&y&&x.length<=32&&y.length<=32&&(!/[\d]/.test(x+y)||/^[+\-]?\d/.test(x)&&/^[+\-]?\d/.test(y))&&!/[×÷/^<>=≤≥→]/.test(mine+key)){
      return "같은 부분을 가리면 이 보기의 ‘"+x+"’와 정답의 ‘"+y+"’가 달라요. "+(neg?"문제에서 찾는 예외는 뒤쪽이에요.":"문제 조건에 맞는 쪽은 뒤쪽이에요.");
    }
    if(/→/.test(mine)&&/→/.test(key)){
      const x=mine.split("→").map(t=>t.trim()),y=key.split("→").map(t=>t.trim());
      const j=x.findIndex((t,n)=>t!==y[n]);
      if(j>=0&&y[j])return (j+1)+"번째 단계부터 순서가 달라요. 이 보기는 ‘"+x[j]+"’, 정답은 ‘"+y[j]+"’예요.";
    }
    if(neg)return "출제 기준에서는 이 보기를 예외로 보지 않아요. "+MARK[a+1]+"에서 어떤 조건이 벗어났는지 확인하세요.";
    return "이 문항의 조건에 맞는 쪽은 "+MARK[a+1]+"이에요. 정답 근거와 비교해 보세요.";
  }
  function evidence(it,neg){
    const raw=it.ex||"", opts=it.o.map(tidy), proof=splitEx(raw);
    const bullets=Array.from(raw.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi),m=>tidy(m[1]));
    const head=tidy(raw.split(/<ul|<ol/)[0])||tidy(raw);
    const numbers=opts.map(numberValue),value=numbers[it.a-1];
    const compact=opts.map(norm);
    const fact=proof.find(x=>norm(x).includes(compact[it.a-1])&&x.length>compact[it.a-1].length+4)||proof[0]||head;
    const concise=t=>t.length>240?t.slice(0,238)+"…":t;
    const options=it.o.map((o,i)=>{
      if(i===it.a-1)return concise(head);
      const term=compact[i], others=compact.filter((_,j)=>j!==i);
      const unique=term.length>=2&&!others.some(s=>s.includes(term));
      if(unique){
        const hit=[...bullets,...proof].find(line=>norm(line).includes(term)&&line.length>term.length+4&&!others.some(s=>s.length>=2&&norm(line).includes(s)));
        if(hit)return concise(hit);
      }
      if(bullets.length===3){
        const idx=i<it.a-1?i:i-1, line=bullets[idx];
        const aligned=compact.filter((_,j)=>j!==it.a-1).every((t,j)=>t.length&&norm(bullets[j]).includes(t));
        if(aligned&&line)return concise(line);
      }
      if(value&&numbers.every(n=>n&&n[1]===value[1])&&numbers[i][0]!==value[0]&&value[1].length<12){
        const diff=+(numbers[i][0]-value[0]).toPrecision(8);
        return `이 값은 풀이의 기준값 ${opts[it.a-1]}보다 ${Math.abs(diff)}${value[1]} ${diff>0?"커요":"작아요"}.`;
      }
      const detail=optionFact(opts[i])||knownTerm(opts[i]);
      if(detail)return detail;
      const words=opts[i].match(/[가-힣a-zA-Z0-9]{2,}/g)||[];
      for(const w of words.map(w=>w.replace(/(에서|으로|하는|하다|을|를|의|와|과|이|가|는|은)$/,"")).sort((a,b)=>b.length-a.length)){
        if(w.length<3||others.some(s=>s.includes(norm(w)))||/있다|한다|않는|경우|없다/.test(w))continue;
        const hit=proof.find(p=>p.includes(w)&&p.length>8);
        if(hit)return concise(hit);
      }
      const match=opts[i].match(/(-?\d+(?:\.\d+)?)\s*(시간|개월|년|명|일|회|mm|kg|초|분|%|℃|톤|m|V|A|W|Pa)(?![a-zA-Z])/);
      const correct=match&&fact.match(new RegExp("(-?\\d+(?:\\.\\d+)?)\\s*"+match[2]+"(?![a-zA-Z])","g"));
      if(match&&correct?.length===1&&correct[0].replace(/\s/g,"")!==match[0].replace(/\s/g,"")&&!neg&&opts[it.a-1].includes(correct[0])){
        return `이 보기의 수치는 ${match[0]}예요. 해설에서 쓰는 ${correct[0]}와 대조하세요.`;
      }
      return contrast(opts,i,it.a-1,neg);
    });
    return {options,head};
  }
  function optionFact(t){
    const k=norm(t).replace(/용접법$|용접$/,"");
    return Object.hasOwn(gloss,k)?gloss[k]:"";
  }
  const gloss={
  "안전보건관리책임자": "사업장 전체의 예방계획·규정·안전보건교육·구매 적격성 확인 등을 총괄하는 역할이에요.",
  "관리감독자": "생산 업무와 소속 근로자를 직접 지휘하면서 보호구 점검과 착용 지도를 하는 역할이에요.",
  "안전관리자": "사업장의 안전 기술 분야를 보좌하고 관리감독자에게 조언하는 역할이에요.",
  "보건관리자": "보건 기술을 보좌하고 환기설비와 작업환경 개선 등에 조언하는 역할이에요.",
  "도수율": "근로시간 100만 시간당 재해 건수를 나타내요. 손실일수는 계산에 쓰지 않아요.",
  "강도율": "총근로시간 1,000시간당 근로손실일수를 표시해 재해의 심한 정도를 봐요.",
  "연천인율": "근로자 1,000명당 1년에 발생한 재해자 수를 나타내요. 분모는 사람 수예요.",
  "하인리히": "고전 도미노 이론은 유전·사회 환경에서 출발하고, 1대 29대 300은 재해의 심각도별 비율이에요.",
  "버드": "손실원인 연쇄는 관리 부족, 기본원인, 직접원인, 사고, 손실로 이어져요.",
  "안전대": "높은 곳에서 사람의 추락을 방지하거나 추락 시 피해를 줄이는 보호구예요.",
  "안전모": "머리에 대한 낙하·비래 등의 위험을 줄이기 위한 보호구예요. 종류별 방호 범위가 달라요.",
  "방진마스크": "분진 등 입자상 물질이 호흡기로 들어오는 것을 줄여요. 가스용 정화통이나 산소 공급 기능과 구분해요.",
  "방독마스크": "정화통으로 해당 유해가스를 제거해요. 산소를 공급하는 장비는 아니에요.",
  "파레토도": "원인을 건수 등의 큰 순서로 나열해 먼저 개선할 항목을 찾아요.",
  "특성요인도": "한 가지 결과에 영향을 주는 여러 원인을 물고기 뼈처럼 가지로 나눠요.",
  "산점도": "두 변수 사이의 관계를 좌표 위 점으로 확인해요.",
  "히스토그램": "수치 자료를 구간으로 나누고 각 구간의 빈도를 막대로 그려 분포를 확인해요.",
  "fta": "정상사상을 먼저 놓고 그 원인을 논리 게이트로 거슬러 내려가는 연역적 분석이에요.",
  "eta": "초기사건부터 방호기능의 성공과 실패에 따라 결과가 어떻게 달라지는지 따라가요.",
  "fmea": "부품별 고장 형태를 가정하고 그 영향이 상위 시스템에 어떻게 퍼지는지 봐요.",
  "hazop": "가이드워드를 써서 설계 의도에서 벗어나는 공정 상태와 그 영향을 살펴요.",
  "ojt": "실제 현장에서 일을 수행하면서 직접 지도받는 교육이에요.",
  "offjt": "일상 작업에서 벗어나 강의실이나 훈련시설 등에서 받는 교육이에요.",
  "접촉점": "회전하는 부위와 고정된 부분 사이 등 접촉이 일어나는 위치를 보세요.",
  "협착점": "왕복운동 부분과 고정 부분 사이처럼 간격이 좁아져 신체가 끼는 곳이에요.",
  "끼임점": "회전부와 고정부 사이의 간격이 좁아지며 끼임이 생기는 곳이에요.",
  "물림점": "서로 반대 방향으로 회전하는 두 롤러 사이처럼 안으로 물려 들어가는 곳이에요.",
  "접선물림점": "벨트가 풀리로 들어가는 쪽처럼 유연한 부재와 회전체가 만나는 지점이에요.",
  "회전말림점": "회전축에 옷이나 머리카락 등이 감겨 들어가는 위험점이에요.",
  "인화점": "점화원을 가까이 했을 때 순간적으로 불이 붙을 만큼 증기가 발생하는 최저 온도예요.",
  "발화점": "외부 불꽃 없이 스스로 발화할 수 있는 최저 온도예요.",
  "연소점": "한번 붙은 불이 계속 탈 수 있을 만큼 증기가 생기는 온도예요.",
  "tig": "텅스텐 전극은 아크를 만들고, 필요하면 별도의 용가재로 채워요.",
  "미그": "불활성가스가 용융부를 보호하고 와이어 전극 자체가 녹아 들어가요.",
  "mig": "불활성가스를 쓰며 연속 공급되는 금속 전극이 녹아요.",
  "탄산가스아크": "CO₂를 보호가스로 쓰고 와이어 전극이 녹아 용착금속이 돼요.",
  "피복아크": "심선이 녹아 채워지고 피복제가 가스나 슬래그를 만들어 보호해요.",
  "서브머지드아크": "분말 플럭스 밑에서 연속 와이어와 모재 사이에 아크가 생겨요.",
  "일렉트로슬래그": "용융 슬래그의 전기저항열을 이용해 두꺼운 판의 수직 이음을 용접해요.",
  "테르밋": "금속 산화물과 알루미늄의 반응열을 이용하며 레일 이음이 대표 사례예요.",
  "점": "겹친 판을 전극으로 가압하고 저항열로 점 모양의 접합부를 만들어요.",
  "심": "바퀴 모양 전극이 이동하면서 용접점이 이어져 연속적인 이음이 생겨요.",
  "언더컷": "비드 가장자리의 모재가 파이고 충분히 채워지지 않아 홈이 남아요.",
  "오버랩": "용착금속이 모재와 융합하지 못한 채 가장자리 위로 넘쳐 있어요.",
  "슬래그혼입": "응고한 금속 속이나 층 사이에 비금속성 찌꺼기가 갇힌 결함이에요.",
  "기공": "금속이 굳는 동안 가스가 빠져나가지 못해 둥근 빈 공간이 생겨요.",
  "용입불량": "이음 뿌리까지 요구한 깊이로 금속이 녹아 들어가지 못한 상태예요.",
  "융합불량": "모재와 용착금속 또는 용접층 사이가 충분히 녹아 붙지 않은 상태예요.",
  "균열": "금속이 응력 등을 견디지 못해 갈라진 선 모양의 불연속이에요.",
  "스패터": "용접 중 용융금속이 작은 방울로 튀어 비드 주위에 붙어요.",
  "크레이터": "아크가 끝난 지점에 남는 오목한 자국이에요. 끝부분이라는 위치가 단서예요.",
  "정전압특성": "전류가 변해도 단자전압 변화가 작아요. 일정 속도 와이어 송급과 조합해 아크 길이를 조절해요.",
  "정전류특성": "아크 길이가 달라져 전압이 변해도 전류의 변화가 작아요.",
  "인장시험": "시편을 잡아당겨 인장강도와 연신율 등을 살펴요.",
  "굽힘시험": "시편을 휘어 늘어난 표면에서 균열이나 융합 상태를 확인해요.",
  "경도시험": "눌러 자국을 만들 때 생기는 변형에 대한 저항을 주로 봐요.",
  "충격시험": "갑자기 힘을 받을 때 파단까지 흡수한 에너지로 인성을 평가해요.",
  "피로시험": "반복되는 하중 아래에서 파괴될 때까지의 반복 횟수 등을 평가해요.",
  "침투탐상시험": "액체가 스며들 수 있도록 표면에 열린 불연속을 찾아요.",
  "자분탐상시험": "강자성체의 표면이나 표면 가까운 결함에서 새는 자속에 자분이 모여요.",
  "초음파탐상시험": "내부 경계면에서 반사되는 초음파로 결함의 위치나 깊이를 살펴요.",
  "방사선투과시험": "두께와 밀도에 따른 방사선 투과 차이를 영상으로 읽어요.",
  "담금질": "가열한 강을 급랭해 경도를 높이는 열처리예요.",
  "뜨임": "담금질한 강을 변태점 아래에서 다시 가열해 인성과 경도의 균형을 조절해요.",
  "풀림": "서서히 식혀 연화하거나 잔류응력을 줄이는 열처리예요.",
  "불림": "가열 후 공기 중에서 식혀 조직을 균일하고 미세하게 만드는 방법이에요.",
  "황동": "구리와 아연의 합금이에요. 아연의 원소 기호는 Zn이에요.",
  "청동": "전통적인 주석청동은 구리와 주석의 합금이에요. 주석은 Sn이에요.",
  "중심선": "축이나 대칭 중심 위치를 나타내며 보통 가는 1점 쇄선이에요.",
  "외형선": "눈에 보이는 테두리를 굵은 실선으로 표현해요.",
  "숨은선": "정면에서 보이지 않는 안쪽 모서리 등을 파선으로 표현해요.",
  "치수선": "수치와 화살표를 이용해 길이나 각도를 표시하는 가는 실선이에요.",
  "파단선": "길거나 큰 형상을 중간에서 생략했음을 표시해요."
};
  const quickChecks={
    "2026-01-01:6": ["아크가 한쪽으로 쏠리는 현상과 파인 홈의 이름은?","쏠림은 자기불림, 비드 가장자리에 파인 홈은 언더컷이에요. 원인과 결과를 구분하세요."],
    "2026-01-01:12": ["용접 와이어가 양극인 직류 극성의 영문 약자는?","DCEP예요. E는 전극, P는 양극을 뜻해요."],
    "2026-01-01:15": ["입력 9 kW 중 유용한 출력이 5 kW이면 효율은?","5÷9×100≈55.6%예요. 반대로 나누면 100%를 넘기니 분자를 확인하세요."],
    "co2-2016-04-02:1": ["비금속 찌꺼기가 갇힌 것은 기공일까요?","슬래그 섞임이에요. 기공은 기체가 빠져나가지 못한 자국이에요."],
    "co2-2016-04-02:8": ["같은 전류가 절반의 면적으로 흐른다면 전류밀도는?","전류를 면적으로 나누므로 두 배가 돼요."],
    "co2-2016-04-02:19": ["같은 응력과 길이에서 판 두께만 두 배면 이 식의 하중은?","단면적이 두 배가 되므로 응력×면적도 두 배예요."],
    "2026-07-02:2": ["비드 가장자리의 모재가 홈처럼 파여 있으면?","언더컷이에요. 금속이 가장자리로 넘어와 모재와 녹아 붙지 않은 채 겹친 오버랩과 구별하세요."],
    "2026-07-02:4": ["전류와 길이가 같을 때 케이블 단면적을 두 배로 하면 전압 강하는?","같은 재질과 온도라면 절반이에요. 저항이 단면적에 반비례하고 전압 강하는 전류×저항이에요."],
    "2026-07-02:9": ["전체 600 L를 시간당 100 L씩 쓴다고 가정하면 몇 시간일까요?","600 L÷100 L/h=6시간이에요. 분으로 묻는다면 6×60=360분이에요."],
    "2026-07-02:13": ["문제의 경험식에서 판 두께가 4 mm라면?","4÷2+1=3 mm예요. 계산 연습용 경험식이고 실제 용접봉은 공정 조건과 작업절차에 맞게 선정해요."],
    "2026-07-02:16": ["TIG에서 용가봉을 넣어도 텅스텐 전극이 소모성으로 바뀔까요?","아니요. 전극은 아크를 만들고 용가봉은 이음에 금속을 공급해요. 다른 역할이에요."],
    "2026-07-02:17": ["용접봉이 음극이고 모재가 양극이면?","직류 정극성인 DCEN이에요. E는 전극이고 N은 음극을 뜻해요. DCEP는 전극이 양극이에요."],
    "2026-07-02:23": ["막대 모양 시험편을 휠 때 늘어나는 곳은 안쪽일까요?","바깥쪽이 늘어나 인장을 받고 안쪽은 압축돼요. 늘어나는 쪽에서 벌어지는 결함을 확인할 수 있어요."],
    "2026-07-02:28": ["압력시험에서 공기 누설을 확인하는 시험은?","기체가 새지 않는지를 보는 기밀시험이에요. 기름이 새지 않는지를 보면 유밀시험이에요."],
    "2026-07-02:32": ["녹지 않았지만 열로 조직이 변한 부분은 어디일까요?","열영향부예요. 녹았다가 굳은 부분은 용접금속으로 구분하세요."],
    "2026-07-02:36": ["전류가 크게 변해도 출력 전압 변화가 작다면?","정전압특성이에요. 전압이 변해도 전류 변화가 작은 정전류특성과 반대로 읽으세요."],
    "2026-07-02:41": ["경도가 높은 금속은 충격에도 반드시 잘 견딜까요?","아니요. 표면이 잘 눌리지 않아도 갑자기 힘을 받으면 쉽게 깨질 수 있어요. 충격에 견디는 능력은 인성과 관련돼요."],
    "2026-07-02:43": ["표면에 내마모 합금을 녹여 더하는 방법은?","하드 페이싱이에요. 원래 금속의 표면만 가열하고 급랭하는 고주파·화염 경화와 구분해요."],
    "2026-07-02:44": ["7 대 3 황동 2 kg에서 아연의 질량은?","2×0.3=0.6 kg이에요. 나머지 1.4 kg은 구리예요."],
    "2026-07-02:47": ["결정립 경계 근처에서 어떤 원소가 부족해지면 보호 피막이 약해질까요?","크롬이에요. 경계에 크롬 탄화물이 생기면 주변에 남은 크롬이 적어져요."],
    "2026-07-02:51": ["외경 300 mm, 판 두께 4 mm라면 중심 지름은?","300−4=296 mm예요. 292 mm는 안쪽 지름이에요. 판을 펼친 길이는 이 문제의 가정에서 π×296이에요."],
    "2026-07-02:53": ["리벳을 한 줄로 놓고 간격이 8칸이라면 양 끝 포함 몇 개일까요?","9개예요. 첫 리벳 하나에서 시작하고 한 칸 이동할 때마다 리벳이 하나씩 늘어요."],
    "2026-07-02:54": ["제3각법에서 위에서 본 평면도는 정면도의 어디에 놓일까요?","정면도 위예요. 물체의 앞면과 맞닿는 부분은 평면도의 아래쪽에 해당해요."],
    "2026-07-02:57": ["대칭 중심과 무게중심 중 가는 2점 쇄선으로 표시할 것은?","무게중심선이에요. 대칭 중심은 가는 1점 쇄선으로 표시해요."],
    "2026-07-02:59": ["사각형 네 변에 각각 구멍 5개씩, 모서리는 공유하면 총 몇 개일까요?","5×4−4=16개예요. 각 모서리를 두 번 세었으므로 한 번씩 총 네 개를 빼요."],
    "2026-07-02:60": ["육각 볼트 M12×50의 머리 높이가 8 mm라면 호칭 길이는?","50 mm예요. 머리 윗면부터 끝까지는 58 mm이지만 호칭 길이는 머리 밑면부터 재요."],
    "co2-2016-07-10:1": ["송급기에서 밀고 토치에서도 당긴다면?","푸시 풀 방식이에요. 어디에서 힘을 주는지 알면 밀기와 당기기를 구분할 수 있어요."],
    "co2-2016-07-10:2": ["용착금속이 가장자리에 넘쳐 모재와 융합되지 않은 결함은?","오버랩이에요. 모재가 파여 채워지지 않은 언더컷과 모양이 반대예요."],
    "co2-2016-07-10:6": ["다른 조건이 같을 때 전류만 두 배가 되면 이론상 저항 발열량은?","Q=I²Rt이므로 네 배예요. 시간이 두 배라면 두 배라는 점과 비교하세요."],
    "co2-2016-07-10:8": ["아크가 꺼지고 난 뒤 녹은 슬래그에 전류가 흘러 생긴 열을 이용하는 공정은?","일렉트로슬래그 용접이에요. 플럭스 아래에서 아크를 유지하는 서브머지드 아크 용접과 구별하세요."],
    "co2-2016-07-10:11": ["전극이 녹은 질량과 모재에 실제 남은 질량이 다를 수 있을까요?","네. 스패터 등으로 일부가 이음 밖으로 튈 수 있어요. 녹은 양과 실제 용착한 양을 따로 보는 이유예요."],
    "co2-2016-07-10:19": ["전류가 같고 전극의 지름만 두 배라면 전류밀도는?","원의 면적은 지름의 제곱에 비례해 네 배가 돼요. 전류밀도는 전류÷단면적이므로 4분의 1이 돼요."],
    "co2-2016-07-10:21": ["표면에 열리지 않은 내부 결함을 반사파로 찾는 방법은?","초음파탐상시험이에요. 침투액을 쓰려면 결함이 표면에 열려 있어야 해요."],
    "co2-2016-07-10:27": ["아크를 끊은 끝자리에 오목한 자국이 남았다면?","크레이터예요. 비드 양쪽 가장자리를 따라 파인 언더컷과 위치로 구분하세요."],
    "co2-2016-07-10:35": ["10분을 한 주기로 잡고 그중 4분간 아크가 발생했다면 사용률은?","4÷10×100=40%예요. 쉬는 시간 6분을 분자에 넣으면 반대로 계산하게 돼요."],
    "co2-2016-07-10:38": ["단상에서 전압 200 V, 전류 20 A라면 피상전력은?","200×20=4,000 VA, 즉 4 kVA예요. 유효전력 W를 구하려면 역률도 필요해요."],
    "co2-2016-07-10:40": ["사각뿔 압자가 남긴 자국의 대각선을 재는 경도시험은?","비커스예요. 공 모양 압자의 자국 지름은 브리넬, 반발 높이는 쇼어와 연결하세요."],
    "co2-2016-07-10:41": ["처음 일부가 마텐자이트가 되는 경계와 전부가 되는 경계 중 하부는?","처음 일부가 나타나는 쪽이에요. 이 기출에서 전부 마텐자이트가 되는 최소 속도는 상부예요."],
    "co2-2016-07-10:45": ["온도 변화로 바이메탈이 휘는 까닭은?","붙어 있는 두 금속이 같은 온도 변화에서 서로 다른 길이만큼 늘어나려 하기 때문이에요."],
    "co2-2016-07-10:46": ["문쯔 메탈 500 g 속 구리와 아연의 질량은?","구리 500×0.6=300 g, 아연 500×0.4=200 g이에요. 구리가 70%인 7·3 황동과 구분해요."],
    "co2-2016-07-10:49": ["순철을 가열하며 A₃를 지나면 몸체 중심과 면 중심 중 어디에 원자가 있을까요?","면 중심이에요. 체심입방격자에서 면심입방격자로 바뀌는 방향이에요."],
    "co2-2016-07-10:50": ["압력이 일정한 2성분계에서 두 상만 공존한다면 자유도는?","2−2+1=1이에요. 공정점처럼 세 상이 되면 2−3+1=0이 돼요."],
    "co2-2016-07-10:53": ["배관의 W와 S 중 수증기를 뜻하는 기호는?","S예요. Steam은 수증기, Water는 물이에요."],
    "co2-2016-07-10:57": ["삼각 깃발과 작은 원이 함께 표시돼 있다면?","깃발은 현장에서, 원은 이음의 온둘레를 용접하라는 뜻이에요. 장소와 범위 두 지시를 함께 읽어요."],
    "co2-2016-07-10:59": ["490 N/mm²와 같은 응력을 MPa로 쓰면?","490 MPa예요. 1 mm²는 10⁻⁶ m²여서 1 N/mm²가 1 MPa에 해당해요."],
    "co2-2016-07-10:60": ["휘어진 철사 양 끝의 직선거리를 재면 호일까요, 현일까요?","현의 길이예요. 철사의 곡선을 그대로 따라 재야 호의 길이예요."]
  };
  function checkAgain(it){
    const pair=quickChecks[it.id];
    if(!pair)return "";
    return `<details class="quiz"><summary>확인 문제 · ${escHtml(pair[0])}</summary><p>${escHtml(pair[1])}</p></details>`;
  }
  function link(text,path){return `<a target="_blank" rel="noopener noreferrer" href="https://www.law.go.kr/법령/${path}">${text} ↗</a>`}
  function refs(it){
    if(it.id==="2026-05-02:40"&&written(it))return `<div class="ref">${link("안전보건규칙 제657조 · 유해요인 조사","산업안전보건기준에관한규칙/제657조")}</div>`;
    if(it.id==="2026-05-02:17"&&written(it))return `<details class="quiz"><summary>확인 문제 · 반장이 작업 전에 팀원의 안전모 턱끈을 확인한다면?</summary><p>관리감독자의 현장 점검·착용 지도예요. 안전모를 구입하면서 적격품인지 확인하는 업무를 총괄하면 안전보건관리책임자예요.</p></details><div class="ref">같은 제15조여도 법과 시행령은 달라요.<br>${link("법 제15조 · 책임자","산업안전보건법/제15조")}${link("법 제16조 · 관리감독자","산업안전보건법/제16조")}${link("시행령 제15조 · 구체적 업무","산업안전보건법시행령/제15조")}</div>`;
    return "";
  }
  // Only show a registered example while both question signatures still match.
  const relatedExamples={"2026-01-01:21":[1496978580,["2019-01-01:57",3456887897]],
    "2026-01-01:22":[1822775292,["2025-07-02:15",440864354]],
    "2026-01-01:23":[3388972052,["2026-07-02:18",3785994137]],
    "2026-01-01:24":[1953922526,["2025-07-02:3",2711951472]],
    "2026-01-01:25":[2651249828,["2019-07-02:5",664551917]],
    "2026-01-01:26":[316767307,["2025-01-01:16",67198688]],
    "2026-01-01:27":[1013399913,["2013-01-27:7",1888944161]],
    "2026-01-01:28":[3729064940,["2025-01-01:38",756279203]],
    "2026-01-01:29":[386254334,["2025-07-02:33",938988408]],
    "2026-01-01:30":[4195085000,["2025-07-02:1",2028101614]],
    "2026-01-01:31":[532877418,["2023-07-02:26",1663717798]],
    "2026-01-01:32":[2542325687,["2019-01-01:34",783384957]],
    "2026-01-01:33":[3528738208,["2025-01-01:26",3919694850]],
    "2026-01-01:35":[3814240751,["2023-01-01:18",2619852783]],
    "2026-01-01:36":[3378260042,["2025-07-02:47",2553005693]],
    "2026-01-01:37":[589557822,["2025-07-02:37",2384975324]],
    "2026-01-01:38":[652585753,["2025-07-02:44",2966539429]],
    "2026-01-01:39":[4074731644,["2025-07-02:33",938988408]],
    "2026-01-01:40":[4039777611,["2025-07-02:49",2278048587]],
    "co2-2016-04-02:21":[1092916276,["co2-2016-07-10:2",883717295]],
    "co2-2016-04-02:22":[2254263527,["co2-2012-10-20:32",614636084]],
    "co2-2016-04-02:23":[1182775268,["co2-2015-10-10:30",1230703893]],
    "co2-2016-04-02:24":[3266226958,["co2-2016-07-10:30",2057689366]],
    "co2-2016-04-02:25":[3816833084,["co2-2016-07-10:6",2972787887]],
    "co2-2016-04-02:26":[272955562,["co2-2014-04-06:16",769840738]],
    "co2-2016-04-02:27":[1367027437,["co2-2012-07-22:14",3573138959]],
    "co2-2016-04-02:28":[3907478337,["co2-2016-01-24:27",4214924243]],
    "co2-2016-04-02:29":[2337650287,["co2-2016-07-10:34",1293913045]],
    "co2-2016-04-02:30":[872997609,["co2-2015-10-10:29",2165946244]],
    "co2-2016-04-02:31":[1129713851,["co2-2016-01-24:24",2357354990]],
    "co2-2016-04-02:32":[3061661293,["co2-2016-07-10:30",2057689366]],
    "co2-2016-04-02:33":[4206016732,["co2-2016-07-10:34",1293913045]],
    "co2-2016-04-02:34":[2795006261,["co2-2015-07-19:37",3271325222]],
    "co2-2016-04-02:35":[4148748043,["co2-2015-01-25:1",1961377816]],
    "co2-2016-04-02:36":[3955056537,["co2-2015-01-25:31",807517527]],
    "co2-2016-04-02:37":[1329853193,["co2-2016-07-10:31",2609332732]],
    "co2-2016-04-02:38":[1287127656,["co2-2016-01-24:7",3778645191]],
    "co2-2016-04-02:39":[3376662703,["co2-2016-01-24:12",1021914434]],
    "co2-2016-04-02:40":[68728223,["co2-2016-07-10:44",1341825078]]};
  function otherExams(it){
    const group=relatedExamples[it.id];
    if(!group || group[0]!==sign(it))return "";
    const rows=group.slice(1).map(([id,stamp,prompt,answer])=>{
      const item=Q[id];
      if(!item || item.rid===it.rid || sign(item)!==stamp)return "";
      const label=escHtml(item.rlabel+" "+item.n+"번");
      return `<div class="choice"><div class="ref" style="margin-top:0"><a href="?review=${encodeURIComponent(item.rid)}:${item.n}" target="_blank" rel="noopener noreferrer">${label} · 원문 보기 ↗</a></div>${escHtml(prompt||tidy(item.q))}<details><summary>이 문제에서 고를 보기</summary><p>${escHtml(answer||MARK[item.a]+" "+tidy(item.o[item.a-1]))}</p></details></div>`;
    }).join("");
    return rows?'<h4>다른 회차에서는 이렇게 나왔어요</h4>'+rows:"";
  }
  function html(id,mine){
    const it=Q[id];
    if(!it||!isTarget())return "";
    const row=written(it),neg=plainNeg.test(tidy(it.q)),u=row?null:lesson(it);
    const base=row?null:evidence(it,neg);
    const why=row?row.slice(2,6):base.options;
    const focus=tidy(it.ex.match(/<b>(.*?)<\/b>/)?.[1]);
    const title=row?.[1]||u?.title||(focus&&focus.length<=34?focus:"이 문제의 판단 근거");
    const summary=row?.[6]||u?.summary||"";
    const help=neg?"‘틀린 것’이나 ‘해당하지 않는 것’을 찾는 문제예요. 기준에 맞는 내용이면 답에서 제외해요.":"문제에서 요구한 조건을 먼저 확인하고, 각 보기가 그 조건을 충족하는지 비교하세요.";
    const wrong=mine&&mine!==it.a&&mine>=1&&mine<=4;
    const clue=!row?'<p class="basis"><b>정답 근거</b> '+escHtml(base.head)+'</p>':"";
    const note=wrong?why[mine-1]:help;
    const cards=it.o.map((o,i)=>{
      const n=i+1,selected=n===mine,right=n===it.a;
      const label=right?(selected?"내 답 · 정답":"정답"):(selected?"내 답 · 오답":"제외");
      return `<div class="choice${right?" isKey":selected?" isMine":""}"><span class="optionWords"><span class="sign">${MARK[n]}</span><span class="badge">${label}</span>${o}</span><span class="why">${escHtml(right&&!row&&why[i]===base.head?(neg?"이 보기가 문제에서 찾는 예외에 해당해요.":"문제 조건에 맞는 내용이에요."):why[i])}</span></div>`;
    }).join("");
    const diagram=u?.ask&&typeof Basics!=="undefined"&&Basics.printFig?Basics.printFig(u):"";
    const lessonDetails=u?.example?`<p><b>예시</b> ${escHtml(u.example)}</p>`:u?.points?.length?`<p>${u.points.slice(0,3).join("<br>")}</p>`:"";
    const check=u?.ask?`<details class="quiz"><summary>스스로 확인하기 · ${escHtml(u.ask)}</summary><p><b>${escHtml(u.yes)}</b> ${escHtml(u.why)}</p></details>`:"";
    return `<section class="reasonNote" aria-label="개념 다시 보기"><div class="eyebrow">개념 다시 보기 · ${it.rlabel} ${it.n}번 · 정답 ${MARK[it.a]}</div><h3>${escHtml(title)}</h3>${summary?`<p>${escHtml(summary)}</p>`:""}${otherExams(it)}${diagram}${lessonDetails}${clue}<div class="think"><strong>${wrong?`내 선택 ${MARK[mine]} · 왜 틀렸을까요?`:neg?"예외를 찾는 문제예요":"풀이 기준"}</strong>${escHtml(note)}${wrong&&neg?`<br><b>주의</b> ${help}`:""}</div><h4>보기별 해설</h4>${cards}${row?checkAgain(it):""}${refs(it)}${check}${row?"":'<span class="ref">기출 기본 해설을 바탕으로 정리한 비교입니다. 보기별 세부 근거가 부족한 경우 정답의 근거를 함께 표시해요.</span>'}</section>`;
  }
  function sample(){
    const m=/^\?review=([a-z0-9-]+):(\d+)$/.exec(location.search);
    if(!m||!isTarget())return;
    const id=m[1]+":"+m[2],it=Q[id];
    if(!it)return;
    const box=document.createElement("dialog");
    box.id="reviewSample";
    box.innerHTML=`<div class="sampleTop"><b>해설 미리보기 · ${it.rlabel} ${it.n}번</b><button type="button" class="btn quiet">닫기</button></div><div class="questionPair"><div class="sampleQuestion"><h2>${it.q}</h2>${it.fig||""}${it.o.map((o,i)=>`<p>${MARK[i+1]} ${o}</p>`).join("")}<div class="verdict ok"><b>정답 ${MARK[it.a]}</b><p>${it.ex}</p></div></div>${html(id,0)}</div>`;
    box.querySelector("button").onclick=()=>box.close();
    box.addEventListener("close",()=>{box.remove();history.replaceState(null,"",location.pathname+location.hash)});
    document.body.appendChild(box);box.showModal();
  }
  return {html,sample,isTarget,sign,written};
})();