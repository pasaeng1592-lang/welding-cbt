// 입문 과정. 진도와 확인 문제는 기존 기출·모의고사 기록에서 분리한다.
const Basics = (() => {
  const rows = [
    ["w101","용접부 용융지 비드 모재 용착금속 용입 열영향부","용접한 자리를 단면으로 잘라 보면","붙이려는 원래 판이 모재예요. 열로 녹아 고인 작은 웅덩이가 용융지이고, 그 자리가 굳어 길게 남은 자국이 비드예요. 모재가 얼마나 깊이 녹았는지를 용입이라고 합니다.","판 위에 볼록하게 3 mm 쌓이고 원래 표면 아래로 2 mm 녹았다면, 위쪽 3 mm는 덧살이고 아래쪽 2 mm가 용입 깊이입니다.","비드가 높으면 용입도 반드시 깊을까요?","단면을 봐야 한다","덧살이 높으면 깊다","위에 쌓인 양과 아래로 녹은 깊이는 따로 봅니다. 높아도 경계가 안 붙을 수 있어요."],
    ["w102","아크길이 전압 전류 용접속도 아크열 전력","전류·전압·속도가 하는 일","전류 A는 흐르는 전하의 양을 시간으로 나눈 값, 전압 V는 전하를 움직이게 하는 전위차예요. 아크는 전극과 판 사이 기체를 통해 전류가 흐르면서 강한 열과 빛을 내는 현상이에요.","전압 20 V와 전류 100 A가 일정하면 전력은 20×100 = 2,000 W입니다. 같은 전력으로 더 빨리 움직이면 판의 한 지점에 열이 닿는 시간이 짧아져요.","전력을 그대로 두고 진행 속도만 2배로 하면 길이당 에너지는?","절반","2배","같은 시간에 같은 에너지가 두 배 길이에 나뉘기 때문입니다. 전력과 길이당 에너지는 단위부터 달라요."],
    ["w103","맞대기 필릿 필렛 모살 이음 홈각도 루트간격 개선각","판을 놓는 모양과 용접 모양","두 판 끝을 마주 대면 맞대기 이음, 한 판을 겹치면 겹치기 이음, 판을 세워 T처럼 만들면 T이음이에요. 필릿은 모서리에 대략 삼각형 단면을 만드는 용접입니다.","두꺼운 판의 끝을 깎아 V자 공간을 만들면 안쪽까지 접근하기 쉬워져요. 이 공간이 홈이고, 가장 안쪽 두 판 사이 틈이 루트 간격입니다.","판을 세운 T이음에 삼각형 살을 붙였다면 용접 형태는?","필릿 용접","V형 홈 용접","T는 판의 배치, 필릿은 붙인 단면의 모양입니다. 서로 다른 기준이라 한 이음에 함께 나올 수 있어요."],
    ["w104","피복제 슬래그 보호가스 차폐 아크안정","녹은 금속을 공기에서 지키는 법","고온의 금속이 공기 중 산소·질소와 반응하면 결함이 생길 수 있어요. 피복봉은 겉의 피복제가 가스와 녹은 찌꺼기인 슬래그를 만들고, 가스 아크용접은 노즐에서 나온 기체가 주위를 감쌉니다.","뜨거운 금속 위에 덮였다가 식어서 딱딱한 껍질이 남았다면 슬래그예요. 다음 층에 갇히면 금속이 붙는 것을 방해합니다.","굳은 뒤에도 비드 위에 남는 보호층은?","슬래그","보호가스","기체는 흩어지고 슬래그는 굳어서 남습니다. 피복제와 피복제가 녹아 만들어진 슬래그도 구별하세요."],
    ["a101","심선 피복제 피복아크 용접봉","용접봉 안과 밖의 역할","피복아크는 손으로 잡은 봉 끝과 모재 사이에서 아크를 만들어요. 가운데 금속 심선은 전류를 흘리고 녹아서 이음부를 채웁니다. 겉의 피복제는 아크를 안정시키고 공기를 막아요.","봉이 짧아지는 까닭은 심선도 녹아서 접합부에 더해지기 때문이에요. 그래서 피복아크는 소모성 전극 방식입니다.","전류를 운반하고 녹아서 채움 금속이 되는 부분은?","심선","피복제만","피복제에도 금속분이 들어갈 수 있지만 가운데 전류 통로인 심선이 핵심입니다."],
    ["a102","수하특성 정전류 아크길이 피복아크용접기","손이 흔들려도 전류를 유지하는 전원","손으로 봉을 옮기면 봉 끝과 모재 사이 간격인 아크 길이가 변해요. 길어지면 대체로 아크 전압이 올라갑니다. 이때 전류 변화가 작게 설계된 것이 정전류형 전원이에요.","가로축 전류, 세로축 전압인 그래프를 보세요. 기울기가 가파르게 내려가면 전압이 크게 달라져도 가로로 움직인 거리는 짧습니다. 이 모양을 수하 특성이라 불러요.","손 용접에서 전압이 바뀌어도 비교적 일정하게 지키려는 값은?","전류","전압","정전류형은 전류 변화를 작게 합니다. 일정 속도로 와이어를 보내는 CO₂ 방식은 주로 정전압형이에요."],
    ["a103","직류 정극성 역극성 DCEN DCEP DCSP DCRP","정극성과 역극성은 봉부터 보기","직류는 전류의 방향이 일정해요. 전극이 음극이면 정극성 DCEN 또는 DCSP, 전극이 양극이면 역극성 DCEP 또는 DCRP입니다. 모재는 항상 반대 부호예요.","문제에 모재가 음극이라고 적혀 있으면 전극은 양극입니다. 전극 양극에서 P는 Positive이므로 DCEP예요.","모재가 양극인 회로에서 전극의 표기는?","DCEN","DCEP","전극은 음극이므로 Electrode Negative입니다. 극성에 따른 용입은 공정과 봉 종류에 따라 달라져요."],
    ["a104","사용률 정격전류 허용전류 정격사용률","사용률을 분으로 바꾸기","사용률은 기준 시간 중 아크를 켜는 시간의 비율이에요. 전류가 커지면 전원 내부 발열이 전류의 제곱에 따라 커져서 허용 시간이 줄어듭니다.","10분 기준 정격 200 A, 40%인 기기를 250 A로 쓴다는 계산 문제면 40×(200÷250)² = 25.6%예요. 10분×0.256 = 2.56분입니다. 실제 운전 한계는 명판을 따릅니다.","정격 300 A, 사용률 40%에서 200 A로 바꾼 이론 사용률은?","90%","약 18%","40×(300÷200)² = 40×2.25입니다. 계산이 100%를 넘어도 기준 시간 전체가 상한입니다."],
    ["a105","저수소계 일미나이트계 고산화티탄계 E4316 E4301 E4313","기출에 나오는 봉 기호 읽기","구분 기호에서 앞부분은 강도 등급, 뒤의 분류 숫자는 봉 계통을 찾는 단서예요. 오래된 기출의 E43 계열에서는 E4301 일미나이트계, E4313 고산화티탄계, E4316 저수소계를 한 묶음으로 보세요.","두꺼운 판에서 수소에 의한 균열을 줄이는 봉을 묻는다면 먼저 저수소계를 떠올린 뒤 보기에서 E4316을 찾습니다.","구기호 E4316에서 16과 연결되는 말은?","저수소계","일미나이트계","끝의 두 자리로 구분합니다. 같은 숫자라도 KS와 AWS 표기 체계가 다르므로 문제의 규격을 먼저 확인하세요."],
    ["a106","아크쏠림 자기쏠림 자기불림 자기블로 아크블로","아크가 옆으로 휘는 이유","전류 주변에는 자기장이 생겨요. 판 끝이나 전류가 돌아가는 길에 따라 자기장이 한쪽으로 몰리면 아크가 옆으로 밀릴 수 있어요. 이를 자기적 아크 쏠림이라 합니다.","직류로 판의 끝을 용접하는데 불꽃 기둥이 진행 방향에서 벗어난다는 설명은 자기장 불균형의 단서입니다. 교류는 전류가 주기적으로 바뀌어 현상이 완화될 수 있어요.","봉의 피복이 한쪽으로 치우친 문제와 자기적 쏠림을 가르는 단서는?","전류 경로에 따른 자기장","슬래그의 색","자기적 쏠림은 전류와 자기장의 상호작용입니다. 교류가 모든 종류의 쏠림을 없애는 것은 아니에요."],
    ["a107","무부하전압 전격방지기 감전 교류아크","용접을 멈췄는데도 감전 위험이 있을까","전원은 켜져 있지만 아크가 붙지 않아 용접전류가 흐르지 않는 상태가 무부하예요. 전류가 흐르지 않아도 출력 단자 사이에는 전압이 있을 수 있습니다.","교류 아크용접기의 자동전격방지기는 아크가 끊긴 휴지 상태에서 출력 쪽 무부하전압을 낮춰 접촉 위험을 줄입니다.","작업을 쉬는 동안 전격방지기가 낮추는 양은?","무부하전압","정격사용률","사용률은 과열과 관련된 시간 비율이에요. 전격방지기는 감전 예방용이며 전원 차단을 대신하지 않습니다."],
    ["a108","위빙 스트링거 운봉 크레이터 아크스트라이크","비드의 시작·진행·끝 구분하기","봉을 진행 방향으로 곧게 움직여 좁은 비드를 만들면 스트링거, 좌우로 흔들면서 폭을 넓히면 위빙이에요. 아크가 끝난 자리에 오목하게 남은 부분은 크레이터입니다.","그림에서 비드 양옆의 홈은 언더컷, 끝부분의 움푹 팬 웅덩이는 크레이터로 읽어요. 끝부분이 수축하면서 균열이 생길 수 있습니다.","봉을 좌우로 흔드는 동작의 이름은?","위빙","크레이터","위빙은 동작이고 크레이터는 끝에 남은 형상이에요."],
    ["c101","송급 와이어 콘택트팁 접촉팁 노즐 라이너","한 가닥 와이어가 가는 길","둥근 릴에 감긴 와이어를 송급 롤러가 밀어 줘요. 라이너는 통과하는 길이고, 토치 끝의 콘택트 팁은 와이어에 전류를 전달합니다. 바깥 노즐은 보호가스를 보냅니다.","송급이 들쭉날쭉하면 롤러와 라이너, 전기 접촉 문제라면 팁, 보호가스 흐름을 묻는다면 노즐을 떠올리세요.","와이어에 직접 전류를 전달하는 곳은?","콘택트 팁","가스 노즐","같은 토치 끝에 있지만 가운데 팁은 전기, 둘레 노즐은 기체를 담당합니다."],
    ["c102","정전압 자기제어 자기조절 송급속도 아크길이","짧아진 아크가 스스로 돌아오는 순서","일정한 속도로 와이어를 밀고 정전압 전원을 쓰는 경우를 봅시다. 아크가 짧아져 전압이 내려가려 하면 전류가 크게 증가해요. 와이어가 빨리 녹으면서 간격이 다시 벌어져요.","반대로 아크가 너무 길어지면 전류와 녹는 속도가 줄어듭니다. 밀려오는 와이어가 더 가까이 다가가므로 간격이 다시 줄어요.","순간적으로 아크가 짧아진 직후 전류는?","커진다","작아진다","짧아짐 → 전류 증가 → 빨리 녹음 → 길이 회복입니다. 정전압이라는 말은 전류도 일정하다는 뜻이 아니에요."],
    ["c103","와이어송급 송급속도 돌출길이 팁모재간거리 아크전압","송급 속도와 돌출 길이를 구별하기","송급 속도는 1분에 와이어가 풀리는 길이예요. 돌출 길이는 팁 끝에서 아직 녹지 않은 와이어 끝까지의 거리이고, 그 아래 모재까지의 틈이 아크 길이입니다.","같은 축 위에서 팁과 모재 사이가 18 mm이고 아크 길이가 3 mm라면 돌출 길이는 15 mm예요. 정전압·정속 송급 방식에서 송급을 늘리면 보통 평균 전류가 커져요.","팁과 모재 사이 20 mm 중 와이어가 16 mm 나와 있다면 아크 길이는?","4 mm","16 mm","전체 거리는 돌출 길이와 아크 길이의 합입니다. 와이어 끝과 팁 끝을 구별하세요."],
    ["c104","이산화탄소 탄산가스 MAG MIG 불활성 활성가스","CO₂는 왜 MAG에 속할까","전극인 금속 와이어가 녹는 방식에서 보호가스의 반응성을 구분합니다. MIG의 I는 불활성, MAG의 A는 활성입니다. 아르곤은 반응성이 낮고 CO₂는 고온에서 화학반응에 관여해요.","순수 아르곤을 쓰는 소모성 금속 전극 방식은 MIG, 아르곤에 CO₂를 의도적으로 섞은 방식은 MAG로 분류해요. 둘 다 GMAW에 속합니다.","아르곤이 대부분이더라도 활성 성분인 CO₂를 섞었다면?","MAG","MIG","비율에서 가장 큰 가스의 이름보다 활성 성분의 유무를 보세요. 텅스텐 전극을 쓰면 TIG로 구별합니다."],
    ["c105","단락이행 입상이행 글로뷸러 스프레이이행 용적이행","녹은 방울이 건너가는 세 가지 모습","와이어 끝의 쇳방울을 용적이라 해요. 방울이 용융지에 닿아 전기적으로 이어졌다 떨어지면 단락, 큰 방울로 떨어지면 입상, 작은 방울이 축 방향으로 연속 이동하면 스프레이입니다.","순수 CO₂에서는 단락과 입상이 대표적이에요. 일반적인 축방향 스프레이는 아르곤이 풍부한 가스와 적절한 전류 등 조건을 갖춰야 합니다.","방울이 용융지와 접촉하면서 아크가 잠시 꺼졌다 다시 생긴다면?","단락 이행","스프레이 이행","직접 닿아 전류 통로가 생기는 것이 단락의 단서입니다. 단순히 전류가 높다고 모두 스프레이가 되지는 않아요."],
    ["c106","탈산제 탈산작용 규소 망간 산화반응 일산화탄소","보호가스를 쓰는데 왜 탈산제가 필요할까","CO₂는 공기가 들어오는 것을 줄이지만 고온에서 분해되며 산화 반응에 관여할 수 있어요. 와이어의 규소 Si와 망간 Mn은 산소와 결합해 용융 금속에 남는 산소를 줄입니다.","기포나 산화 문제와 함께 와이어 성분을 묻는다면 Si·Mn을 찾아보세요. 구리 도금은 와이어 표면의 전기 접촉이나 보관 특성과 연결됩니다.","산소와 먼저 결합하도록 넣는 원소 조합은?","Si와 Mn","도금용 Cu만","보호가스는 공기 유입을 줄이고 탈산제는 금속 안의 산소와 반응해요. 작용 위치가 다릅니다."],
    ["c107","기공 노즐 스패터 보호가스 가스유량 방풍","보호가스가 많을수록 좋을까","보호가스는 용융지를 고르게 덮어야 해요. 바람이나 노즐 안쪽의 스패터로 흐름이 깨질 수 있고, 유량이 너무 커도 거센 흐름이 주위 공기를 끌어들일 수 있습니다.","송급은 일정한데 바람이 부는 구간에만 작은 구멍이 늘었다면, 먼저 공통으로 변한 조건인 가스 차폐를 의심해요.","가스 흐름이 불안정해 공기가 섞일 때 대표적으로 우려되는 결함은?","기공","각장 표시 오류","금속이 굳으면서 가스가 갇히면 기공이 남습니다. 유량만 무작정 늘리는 것으로 원인이 해결되지는 않아요."],
    ["c108","플럭스코어드 플럭스코어 솔리드와이어 복합와이어 FCAW 가스실드","속이 찬 선과 가루가 든 선","솔리드 와이어는 단면이 금속으로 찬 선이에요. 플럭스 코어드 와이어는 금속 관 내부에 가루 재료를 채워 보호나 성분 조절을 돕습니다. 플럭스는 반응해서 슬래그를 만들 수도 있어요.","외부 가스를 함께 쓰는 가스 실드형과 내부 성분으로 보호하는 자체 보호형이 있습니다. 가스통이 있다는 사실만으로 솔리드인지 판단하기 어려워요.","단면이 관이고 안에 플럭스가 채워져 있다면?","플럭스 코어드","솔리드","와이어 구조가 먼저입니다. 극성과 가스 사용 여부는 제품별 사양을 확인해야 해요."],
    ["w105","입열 용접속도 아크전압 용접열","입열량 계산에서 60이 붙는 이유","전압×전류는 1초에 공급되는 에너지 J/s예요. 속도가 cm/분이면 60초 동안의 에너지를 1분 동안 간 거리로 나눠야 J/cm가 됩니다.","효율을 따로 주지 않은 문제에서 20 V, 150 A, 30 cm/분이면 20×150×60÷30 = 6,000 J/cm = 6 kJ/cm입니다. 열효율 80%를 반영하라면 여기에 0.8을 곱해요.","같은 예제에서 속도가 60 cm/분이면 효율 적용 전 값은?","3 kJ/cm","12 kJ/cm","180,000 J를 60 cm로 나눕니다. 속도가 이미 cm/s라면 60을 다시 곱하지 않아요."],
    ["w106","각장 목두께 필릿 필렛 이론목두께","필릿의 각장과 목두께","같은 길이의 두 변이 직각으로 만나는 필릿을 상상하세요. 판을 따라 잰 다리 길이가 각장, 뿌리에서 빗변까지 내린 수선 길이가 이론 목두께예요.","평평한 등각 필릿에서 목두께는 각장÷√2 ≈ 각장×0.707입니다. 각장 6 mm라면 4.24 mm이고 유효길이 100 mm의 한 줄 단면적은 약 424 mm²예요.","각장 10 mm라면 목두께는 약 얼마인가요?","7.07 mm","14.14 mm","10×0.707입니다. 빗변 길이인 10×√2와 헷갈리지 마세요. 이 식은 등각 직각 필릿 조건입니다."],
    ["w107","언더컷 오버랩 융합불량 용입불량","금속이 파였나, 흘러넘쳤나","비드 가장자리의 모재에 홈이 파인 채 남으면 언더컷, 흘러나온 금속이 모재와 붙지 않고 겹쳐 덮이면 오버랩입니다. 결함은 원인보다 모양을 먼저 보세요.","단면에서 뿌리까지 녹아 들어가지 못했다면 용입 부족, 옆면이나 층 사이의 경계가 녹아 붙지 않았다면 융합 불량에 해당해요.","비드 옆에 얇은 금속이 입술처럼 덮여 있고 밑은 떨어져 있다면?","오버랩","언더컷","오버랩은 겹친 부분이 보이고 언더컷은 채워지지 않은 홈이 보입니다."],
    ["w108","기공 슬래그혼입 슬래그섞임 피트 블로홀 스패터","구멍과 이물질은 왜 생길까","액체 금속이 굳기 전에 가스가 빠져나가지 못하면 기공이 됩니다. 반면 슬래그 혼입은 가스가 아니라 고체가 된 비금속 물질이 층 사이에 갇힌 결함입니다.","바람으로 보호가스가 흩어졌다는 단서는 기공, 앞 층의 찌꺼기가 남았다는 단서는 슬래그 혼입과 연결하세요. 밖으로 튄 작은 금속 알갱이는 스패터예요.","비드 주변 철판에 작은 금속 알갱이가 붙어 있어요. 무엇인가요?","스패터","기공","스패터는 밖으로 튄 금속이고 기공은 가스가 차지했던 빈 공간입니다."],
    ["w109","비파괴 자분탐상 침투탐상 초음파탐상 방사선투과","검사법은 위치와 재질로 고르기","먼저 결함이 표면에 열려 있는지, 내부에 숨어 있는지 보세요. 침투탐상 PT는 표면에 열린 틈으로 액체가 드는 성질, 자분탐상 MT는 강자성체의 결함 주변에 자기장이 새는 성질을 이용해요.","알루미늄 표면 미세균열에는 PT가 후보입니다. 내부를 볼 때 음파의 반사와 도달 시간이 나오면 UT, 투과한 방사선의 영상이 나오면 RT입니다.","강판 내부에서 반사된 파가 돌아오는 시간을 잰 검사는?","초음파탐상 UT","방사선투과 RT","메아리처럼 되돌아온 신호는 UT의 단서입니다. PT는 표면에 통하지 않는 내부 공간을 찾기 어렵습니다."],
    ["w110","가스용접 가스절단 중성불꽃 산화불꽃 탄화불꽃 아세틸렌","산소 절단은 왜 철에 잘 맞을까","가스용접은 불꽃 열로 금속을 녹여 붙여요. 산소 절단은 예열된 철이 산소와 반응할 때 나는 열을 이용하고 산화물을 불어내며 절단합니다.","산소가 상대적으로 많으면 산화불꽃, 아세틸렌이 남으면 탄화불꽃, 양쪽 과잉이 두드러지지 않으면 중성불꽃이라고 불러요.","보통의 산소 절단에서 철이 산소와 반응하며 열을 내는 현상은?","산화열 발생","응고 잠열 흡수","절단에는 산화가 지속되고 산화물이 잘 제거되는 조건이 중요해요. 모재의 녹는점만으로 결정할 수 없습니다."],
    ["w111","저항용접 점용접 심용접 너깃 너겟 줄열","저항용접의 열은 어디서 올까","전류가 저항을 통과할 때 나는 열과 누르는 힘으로 접합합니다. 점용접에서 판 사이가 녹았다 굳은 작은 덩어리를 너깃이라고 해요. 회전 전극으로 점이 겹치듯 이어지면 심 용접입니다.","발열량 Q = I²Rt에서 I는 전류, R은 저항, t는 시간이에요. 전류 2배는 2² = 4배, 시간 2배는 그대로 2배입니다.","저항은 같고 전류가 2배, 시간이 절반이면 발열량은?","2배","같다","전류 효과 4에 시간 효과 0.5를 곱합니다. 아크 입열의 전압×전류 식과 구분하세요."],
    ["w112","차광 흄 화재 감전 용접안전 환기 보호구","빛·흄·불티는 서로 다른 위험","아크의 강한 빛과 자외선은 눈과 피부를, 금속 증기가 식어 생긴 미세입자인 흄은 호흡기를 해칠 수 있어요. 불티는 틈을 넘어 반대편 가연물에도 닿을 수 있습니다.","차광면은 눈과 얼굴을 보호합니다. 발생원 근처에서 흄을 포집하는 국소배기와 가연물 제거·격리는 각각 흡입과 화재 위험에 대한 대책이에요.","흄을 공기 중에 퍼지기 전에 잡는 대책은?","국소배기","차광도 증가","더 어두운 필터는 흄을 제거하지 못합니다. 밀폐공간에서는 별도의 측정·환기·감시·구조 절차도 필요합니다."],
    ["w113","TIG 텅스텐 MIG 서브머지드 잠호용접 불활성가스","TIG·MIG·잠호용접을 한 번에 구별하기","전극 자체가 녹아 빈 곳을 채우는지부터 봅니다. TIG는 잘 녹지 않는 텅스텐 전극으로 아크를 만들고 필요하면 별도 용가재를 더합니다. MIG는 금속 와이어가 전극이자 용가재입니다.","아크가 가루 형태 플럭스 아래 숨어 있다면 잠호용접 SAW입니다. 보호가스와 별도 용가봉을 든 모습이면 TIG를 먼저 떠올리세요.","아르곤과 비소모성 텅스텐 전극을 쓰는 방법은?","TIG","MIG","둘 다 아르곤을 쓸 수 있어요. 구별 단서는 전극입니다."],
    ["w201","경도 인성 연성 취성 연신율 항복점 인장강도","단단한 금속이 충격에도 강할까","긁힘과 눌림에 견디는 정도는 경도, 끊어지기 전까지 길게 늘어나는 성질은 연성입니다. 깨지기까지 많은 에너지를 받아내면 인성이 좋고 거의 늘어나지 않고 깨지면 취성이 큰 거예요.","같은 시험편을 잡아당길 때 변형이 영구히 남기 시작하는 기준이 항복이며 최대 하중을 처음 단면적으로 나누면 인장강도예요. 누르는 시험과 당기는 시험의 이름을 구분하세요.","충격에 깨질 때까지 흡수하는 에너지가 큰 재료는?","인성이 좋다","경도만 높다고 단정한다","눌림에 강해도 충격을 받으면 깨질 수 있어요. 충격시험은 인성을 비교하는 단서입니다."],
    ["w202","페라이트 시멘타이트 펄라이트 오스테나이트 마텐자이트 공석강","탄소강 속 조직을 사진 없이 읽기","철과 탄소가 어떤 상태로 배열됐는지를 조직이라고 생각하세요. 페라이트는 비교적 연하고 시멘타이트 Fe₃C는 단단하고 취성이 큽니다. 둘이 얇은 층을 번갈아 만들면 펄라이트입니다.","고온에서 생기는 오스테나이트를 충분히 빨리 식히면 탄소가 재배열될 시간이 부족해 단단한 마텐자이트가 생길 수 있어요.","층이 번갈아 나타나는 페라이트와 시멘타이트의 혼합 조직은?","펄라이트","마텐자이트","층상 구조는 펄라이트, 급랭으로 생기는 경한 조직은 마텐자이트입니다."],
    ["w203","담금질 뜨임 풀림 불림 소입 소려 소둔 소준","열처리 네 가지를 냉각 방법으로 찾기","담금질은 급랭해 경도를 높이고, 뜨임은 담금질한 강을 다시 적절히 가열해 취성을 줄여요. 풀림은 보통 노 안에서 천천히 식혀 부드럽게 하고 불림은 공기 중에서 식혀 조직을 고르게 합니다.","담금질한 공구가 너무 잘 깨져 다시 가열했다는 문제라면 첫 단계를 찾아보세요. 담금질 뒤라서 뜨임입니다.","가열한 탄소강을 꺼내 정지한 공기 중에서 냉각해 조직을 미세화하는 방법은?","불림","풀림","노 안 냉각은 풀림, 대기 냉각은 불림으로 구분합니다."],
    ["w204","열영향부 HAZ 수소균열 예열 잔류응력 저온균열","녹지 않은 곳에도 균열이 생기는 이유","모재 중에 녹지는 않았지만 열 때문에 조직과 성질이 바뀐 부분이 열영향부예요. 급하게 식어 단단해진 조직, 확산성 수소, 잡아당기는 응력이 겹치면 식은 뒤 늦게 균열이 생길 수 있습니다.","예열은 용접 전에 주위를 데워 냉각을 늦춥니다. 저수소계 재료는 들어오는 수소를 줄여요. 두 대책이 줄이는 원인이 서로 다릅니다.","녹았다 굳은 용접금속 바로 옆에서, 녹지 않고 조직만 바뀐 곳은?","열영향부","용융지","용융지는 녹아 있는 영역이고 열영향부는 고체 상태로 열을 받은 구간이에요."],
    ["w205","잔류응력 각변형 역변형 구속 수축 후퇴법","식으면 왜 휘어질까","가열된 부분은 늘어나고 식을 때 줄어들려고 합니다. 주변 금속이 수축을 막으면 힘이 내부에 남고, 위아래 수축량이 다르면 판이 휘어집니다.","한쪽에만 비드를 쌓으면 그쪽이 더 줄어 각도가 바뀔 수 있어요. 변형을 예상해 반대 방향으로 미리 기울이는 것이 역변형법입니다.","지그로 모양을 고정해 변형이 잘 안 보이면 내부 응력도 0일까요?","응력이 남을 수 있다","언제나 0이다","변형은 겉모양의 변화, 잔류응력은 외력을 없앤 뒤에도 남은 내부 힘의 상태입니다."],
    ["w206","황동 청동 스테인리스 크롬 구상흑연주철 두랄루민","합금 이름에서 주성분 찾기","황동과 청동은 구리가 바탕입니다. 황동은 아연 Zn, 전통적인 주석청동은 주석 Sn을 더합니다. 스테인리스강은 철에 크롬을 넣어 표면에 보호막이 만들어지게 해요.","Al이 주성분이고 Cu·Mg·Mn이 보이면 두랄루민, 주철에 Mg 등을 처리해 흑연을 둥글게 만들었으면 구상흑연주철을 떠올리세요.","Cu와 Zn이 주성분인 합금은?","황동","주석청동","Cu는 공통이라 결정할 수 없어요. Zn인지 Sn인지 두 번째 원소를 확인합니다."],
    ["w301","정면도 평면도 우측면도 제3각법 제1각법 투상","정면도 위에 놓이는 그림 찾기","앞에서 보면 정면도, 위에서 내려다보면 평면도, 오른쪽에서 보면 우측면도예요. 제3각법에서는 관찰한 쪽에 그대로 각 그림을 배치해요.","제3각법이면 평면도는 위, 우측면도는 오른쪽이에요. 제1각법에서는 두 자리가 반대로 가서 평면도는 아래, 우측면도는 왼쪽입니다.","정면도의 왼쪽에 우측면도를 두었다면?","제1각법","제3각법","오른쪽에서 본 모양을 왼쪽에 놓았으므로 반대편에 배치하는 제1각법입니다."],
    ["w302","외형선 숨은선 중심선 가상선 해칭 단면도","도면에 점과 짧은 선이 섞인 이유","보이는 윤곽은 굵은 실선, 가려진 모서리는 파선, 중심축은 가는 1점 쇄선입니다. 가상 위치나 움직인 후 모양에는 가는 2점 쇄선을 씁니다.","속이 빈 원통을 잘랐다고 생각해 보세요. 잘린 금속에는 해칭이라는 빗금이 들어가고 가운데 빈 구멍은 비워 둡니다.","원통을 길게 가로지르는 축의 중심은 어떤 선인가요?","가는 1점 쇄선","파선","파선은 뒤에 가려진 실제 모서리이고 축 중심은 위치를 나타내는 기준입니다."],
    ["w303","척도 치수기입 반지름 지름 치수공차 끼워맞춤","크게 그려도 치수 숫자는 실제 크기","척도는 도면 길이 대 실제 길이입니다. 2 대 1은 두 배로 확대한 그림이에요. 도면에 적힌 치수는 실제 크기를 뜻해 다시 나누지 않습니다. Ø는 지름, R은 반지름이에요.","Ø20 ±0.1 mm라면 지름의 허용 범위는 19.9~20.1 mm입니다. 공차는 최댓값에서 최솟값을 뺀 0.2 mm예요.","2배 확대 도면에 R8로 적힌 원의 실제 지름은?","16 mm","8 mm","실제 반지름이 8 mm이므로 지름은 16 mm예요. 확대 비율은 이미 도면에 반영됐어요."],
    ["w304","용접기호 온둘레 현장용접 보조기호 기준선","용접기호에서 원과 깃발 읽기","화살표는 용접할 이음부를 가리키고 기준선에는 용접 모양을 표시해요. 화살표와 기준선이 만나는 곳의 작은 원은 온둘레, 깃발은 현장 용접입니다.","교차점의 원은 이음부를 한 바퀴 따라간다는 뜻입니다. 기준선 위에 그린 점용접 원과는 위치가 달라요. 위아래 방향은 도면의 기호 체계를 먼저 확인해요.","화살표가 꺾이는 접점의 깃발이 알려 주는 것은?","작업을 하는 장소","용접부의 지름","현장에서 한다는 위치 정보입니다. 크기는 별도로 적힌 치수로 읽습니다."],
    ["w305","나사 리드 피치 기어 모듈 피치원","한 바퀴 돌면 나사가 얼마나 갈까","피치는 이웃한 나사산 사이의 축 방향 간격, 리드는 한 바퀴 돌아 전진한 거리예요. 서로 다른 나선이 여러 줄이면 한 바퀴에 그 줄 수만큼 피치를 지나갑니다.","리드 = 피치×줄 수입니다. 두 줄 나사에 피치 3 mm면 한 바퀴 6 mm, 세 바퀴는 18 mm예요. 기어에서는 기준원 지름을 잇수로 나눈 값이 모듈입니다.","피치 2 mm인 세 줄 나사의 한 바퀴 리드는?","6 mm","2 mm","2 mm는 옆 산까지의 거리예요. 줄 수 3을 곱해야 이동 거리가 됩니다."]
  ];
  const courses = new Map();
  const norm = x => String(x||"").normalize("NFKC").toLowerCase().replace(/<[^>]*>|&[a-z]+;|[^가-힣a-z0-9]/g,"");
  const key = () => typeof CUR_KEY === "undefined" ? "safety" : CUR_KEY;
  let lastKey, mode = "start", filter = "all", query = "", links;
  function units() {
    const k = key();
    if (k === "weld_eng") return [];
    if (!courses.has(k)) {
      const allowed = k === "safety" ? "s" : k === "weld_arc" ? "wa" : "wc";
      const list = rows.filter(r => allowed.includes(r[0][0])).map(([id,words,title,summary,example,ask,yes,no,why],i)=>{
        const s=+id[1], tag=({a:"피복아크",c:"CO₂",w:"용접 공통",s:"산업안전"})[id[0]];
        const keywords=words.split(" ");
        const options=[yes,no];
        if ((i*17+id.charCodeAt(0)+Math.floor(i/3))%5<2) options.reverse();
        return {id,s,tag,title,summary,example,ask,yes,options,why,keywords,i,
          index:norm([words,title,summary,example,ask,yes,why].join(" ")),
          points:["<b>예시</b> "+example,"<b>확인</b> "+ask+"<br>① "+options[0]+"　② "+options[1],"<b>정답</b> "+yes+" · "+why]};
      });
      courses.set(k,list);
    }
    return courses.get(k);
  }
  const states=new Map();
  /* 다른 기기에서 확인한 것이 합쳐지면(sync.js) 읽어 둔 결과에도 더한다 */
  document.addEventListener("cbt-sync",()=>{for(const [k,s] of states)Object.assign(s.results,lsGet("cbt-intro-v1-"+k)?.results)});
  function progress(){
    if(!states.has(key())){
      const saved=lsGet("cbt-intro-v1-"+key());
      states.set(key(),{at:saved?.at,results:{...saved?.results}});
    }
    return states.get(key());
  }
  function save(){lsSet("cbt-intro-v1-"+key(),progress());}
  const tokens = u => [...new Set(u.keywords.map(norm).filter(w=>w.length>=2 && !/^\d+$/.test(w)))];
  function index() {
    if(links?.q===Q) return links;
    links={q:Q,all:new Map(),recent:new Map()};
    const docs = ALL.filter(id=>!Q[id].out).map(id=>{
      const it=Q[id];
      return {id,s:it.s,q:norm(it.q),a:norm(it.o[it.a-1]),o:it.o.map(norm).join("|"),ex:norm(it.ex)};
    });
    const recentSet=new Set(getBulkRounds("5y").flatMap(r=>r.qids));
    function matches(unit,history){
      const ws=tokens(unit), out=[];
      const title=norm(unit.title);
      for(const d of docs){
        if(history && !recentSet.has(d.id)) continue;
        let score=0;
        for(const word of ws){
          const w=Math.min(6,word.length)+(unit.index && title.includes(word)?4:0);
          if(d.q.includes(word))score+=8+w;
          else if(d.a.includes(word))score+=5+w;
          else if(d.ex.includes(word))score+=2+w/2;
          else if(history && d.o.includes(word))score+=1;
        }
        if(score && (history || score>=5 || d.s===unit.s))out.push({id:d.id,score:score+(unit.s===d.s?3:0)});
      }
      return out.sort((a,b)=>b.score-a.score);
    }
    for(const u of units())links.all.set(u.id,matches(u,false));
    for(const u of getConceptPack().items)links.recent.set(u.id,matches(u,true));
    return links;
  }
  function order(rows){
    const bonus=id=>{const e=hEntry(id);return !e?2:e[2]?0:6};
    return rows.slice().sort((a,b)=>b.score+bonus(b.id)-a.score-bonus(a.id)).map(r=>r.id);
  }
  function related(item){return order(index().recent.get(item.id)||[])}
  function hint(id){
    const list=units(); if(!list.length)return "";
    const bank=index();
    const hits=[];
    for(const [map,arr] of [[bank.all,list],[bank.recent,getConceptPack().items]]){
      for(const u of arr){
        const row=map.get(u.id)?.find(r=>r.id===id);
        if(row && row.score>=6)hits.push({u,score:row.score});
      }
      if(hits.length)break;
    }
    if(!hits.length)return "";
    const u=hits.sort((a,b)=>b.score-a.score)[0].u;
    return `<details class="baseHint"><summary>개념 다시 보기 · ${escHtml(u.title)}</summary><p>${escHtml(u.summary)}</p>${diagram(u.id)}<p>${u.example?escHtml(u.example):(u.points||[]).join("<br>")}</p></details>`;
  }
  function btn(action,label,active=false){
    return `<button type="button" class="c-filter" data-learn="${action}" aria-pressed="${active}">${label}</button>`;
  }
  function tabs(pack){
    return `<div class="baseTabs">${btn("start","처음부터 배우기 · "+units().length,mode==="start")}${btn("notes","핵심 요약 · "+pack.items.length,mode==="notes")}</div>`;
  }
  function results(u){return progress().results[u.id]}
  const wrong=u=>index().all.get(u.id).filter(x=>{const e=hEntry(x.id);return e && !e[2]});
  const weak=u=>results(u)===false || wrong(u).length>0;
  function visible(){
    return units().filter(u=>(filter==="all" || (filter==="weak"?weak(u):filter==="new"?results(u)!==true:filter===String(u.s))) && (!query||u.index.includes(norm(query))));
  }
  function outline(){
    const sel=visible();
    return sel.map(u=>`<button type="button" data-learn="open:${u.id}" ${u.id===progress().at?'aria-current="step"':''}><span>${String(u.i+1).padStart(2,"0")}</span><span>${escHtml(u.title)}</span><small>${results(u)===true?"통과":results(u)===false?"다시":""}${wrong(u).length?" · 기출 오답":""}</small></button>`).join("")||'<p>해당하는 단원이 없어요. 다른 검색어나 전체를 선택해 보세요.</p>';
  }
  function show(pack){
    if(lastKey!==key()){
      lastKey=key();mode="start";filter="all";query="";
      C_QUERY=""; C_SUBJ="all"; C_ONLY_UNLEARNED=false;
    }
    const list=units();if(!list.length || mode==="notes")return false;
    const p=progress(), u=list.find(x=>x.id===p.at)||list[0];
    p.at=u.id;
    const count=list.filter(x=>results(x)===true).length;
    const due=list.filter(weak);
    const found=index().all.get(u.id), err=wrong(u);
    const pane=els("pane-concept");
    const quick=list.find(x=>results(x)!==true);
    const title=key()==="safety"?"산업안전기사":CERT.name;
    const sources=key()==="safety"
      ? '<a href="https://www.law.go.kr/법령/산업안전보건기준에관한규칙" target="_blank" rel="noopener">안전보건규칙</a> · <a href="https://www.law.go.kr/법령/산업안전보건법시행규칙" target="_blank" rel="noopener">교육 기준 등 시행규칙</a> · <a href="https://www.law.go.kr/행정규칙/사업장위험성평가에관한지침" target="_blank" rel="noopener">위험성평가 지침</a>'
      : '<a href="https://www.twi-global.com/technical-knowledge/faqs/faq-what-is-mig-mag-welding" target="_blank" rel="noopener">TWI · MIG와 MAG</a> · <a href="https://www.twi-global.com/technical-knowledge/faqs/faq-when-manual-metal-arc-welding-which-electrode-polarity-should-i-use" target="_blank" rel="noopener">전극 극성</a> · <a href="https://www.law.go.kr/법령/산업안전보건기준에관한규칙" target="_blank" rel="noopener">안전보건규칙</a>';
    els("tab-concept").innerHTML=`개념서<small>입문 ${list.length}강</small>`;
    pane.innerHTML=tabs(pack)+`
      <div class="concept-head">
        <div class="concept-head-top"><div><b>${escHtml(title)} · 기초부터 한 강씩</b><small>예시를 읽고 한 문제만 맞혀 보세요. 틀려도 기출 점수에는 영향이 없어요.</small></div>
        <button class="chip pdf" type="button" data-learn="print">입문서 PDF · 인쇄</button></div>
        <div class="concept-prog"><span id="baseCount">확인 통과 ${count} / ${list.length}</span><div class="meter good"><i id="baseMeter" style="width:${count*100/list.length}%"></i></div></div>
        <div class="baseRow">${quick?btn("open:"+quick.id,"다음 미통과 · "+(quick.i+1)+"강"):"모든 확인 문제를 맞혔어요."}
        ${btn("weak","다시 볼 개념 "+due.length)}${btn("index","전체 목차 · 검색")}</div>
      </div>
      <div class="baseIndex" hidden id="baseIndex">
        <input type="search" class="concept-search" id="baseQuery" aria-label="입문 단원 검색" placeholder="${key()==="safety"?"도수율, 신뢰도, 굴착…":"극성, 용입, 제3각법…"}" value="${escHtml(query)}">
        <div class="baseRow" id="baseFilters"></div><div id="baseList"></div>
      </div>
      <article class="concept-card baseLesson" id="baseLesson">
        <div class="concept-badges"><span class="chip go">${u.i+1} / ${list.length}강</span><span class="chip">${escHtml(SUBJ[u.s].short)}</span>${key()==="safety"?"":'<span class="chip">'+u.tag+'</span>'}</div>
        <h3>${escHtml(u.title)}</h3><p>${escHtml(u.summary)}</p>${diagram(u.id)}
        <div class="baseExample"><b>예시로 이해하기</b><p>${escHtml(u.example)}</p></div>
        <div class="baseCheck"><strong>확인 문제</strong><p>${escHtml(u.ask)}</p>
        ${u.options.map((x,i)=>`<button type="button" data-learn="pick:${i}">${i?"②":"①"} ${escHtml(x)}</button>`).join("")}
        <div id="baseAnswer" aria-live="polite">${results(u)===true?"이미 통과한 문제예요. 다시 풀어도 됩니다.":results(u)===false?"한 번 더 생각해 보세요.":""}</div></div>
        <div class="baseRow">
        ${u.i?btn("open:"+list[u.i-1].id,"‹ 이전 강"):""}
        ${list[u.i+1]?btn("open:"+list[u.i+1].id,"다음 강 ›",true):btn("notes","핵심 요약 보기 ›",true)}
        ${found.length?btn("practice","관련 기출 "+Math.min(3,found.length)+"문제"):""}
        ${err.length?btn("wrong","관련 오답 "+Math.min(5,err.length)+"문제"):""}
        </div>
        <small>${found.length?"관련 문제는 수록된 전체 회차에서 핵심어로 찾습니다. ":""}${key()==="weld_co2"?"기출은 구 특수용접기능사 기출과 피복아크 공통 CBT 복원입니다. ":""}${lsOK?"확인 진도는 이 브라우저에 저장됩니다.":"저장소를 쓸 수 없어 새로고침하면 확인 진도가 사라집니다."}</small>
      </article>
      <div class="baseRef"><b>더 읽기</b> · ${sources}<br>필기 학습용입니다. 구기출의 법령·규격은 시행 시점에 따라 다를 수 있습니다. 실제 작업에는 현행 규정과 장비별 절차를 따르세요.</div>`;
    els("baseQuery").oninput=e=>{query=e.target.value;els("baseList").innerHTML=outline()};
    return true;
  }
function diagram(id) {
  const line=(d,color="currentColor",w=2)=>'<path fill="none" stroke="'+color+'" stroke-width="'+w+'" d="'+d+'"/>';
  const label=(x,y,t,color="currentColor")=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="13" font-weight="600" fill="'+color+'">'+t+'</text>';
  const ink="var(--accent,#0e6a8c)";
  const area=d=>'<path d="'+d+'" fill="'+ink+'" fill-opacity=".16" stroke="'+ink+'" stroke-width="2"/>';
  const box=(x,y,w,h)=>area("M"+x+" "+y+"h"+w+"v"+h+"h-"+w+"Z");
  let g="";
  switch(id){
    case "w101":
      g=line("M12 59H308M12 59v43h296V59")+area("M110 59Q160 16 210 59Q160 118 110 59Z")+line("M94 59Q160 146 226 59",ink)+label(160,24,"덧살")+line("M160 29V39")+label(48,85,"모재")+label(160,76,"용입")+label(265,37,"열영향부")+line("M258 41L211 71");
      break;
    case "w106": case "w103":
      g=box(60,13,18,83)+box(60,96,200,16)+area("M78 96V22L152 96Z")+line("M78 96L115 59M109 65l6 6 6-6")+label(180,49,"이론 목두께")+line("M146 53L106 75")+label(36,65,"각장")+label(115,129,"각장")+label(222,88,"필릿 단면",ink);
      break;
    case "a101":
      g=box(40,44,220,46)+box(40,60,252,14)+label(137,25,"피복제")+line("M137 30V50")+label(218,116,"금속 심선")+line("M218 101V68");
      break;
    case "a103":
      g=label(80,22,"정극성 · DCEN")+label(240,22,"역극성 · DCEP")+box(44,35,72,31)+box(204,35,72,31)+label(80,55,"봉 −")+label(240,55,"봉 +")+box(19,90,122,25)+box(179,90,122,25)+label(80,108,"모재 +")+label(240,108,"모재 −")+line("M80 67l-6 10h10l-5 12M240 67l-6 10h10l-5 12",ink);
      break;
    case "c101": case "c103":
      g=box(138,12,32,48)+line("M115 12V77M193 12V77",ink,6)+line("M154 1V89","currentColor",4)+line("M154 90l-5 8h10l-5 8",ink,3)+box(57,107,192,14)+label(56,35,"가스 노즐")+line("M88 31H113")+label(246,28,"콘택트 팁")+line("M170 25H211")+label(249,71,"돌출 길이")+line("M177 60h10m-5 0v29m-5 0h10M190 73h24")+label(71,96,"아크 길이")+line("M105 93L144 98");
      break;
    case "w301":
      g=label(80,17,"제3각법")+label(240,17,"제1각법");
      for(const [x,y,t] of [[9,28,"평면"],[9,62,"정면"],[82,62,"우측면"],[165,62,"우측면"],[238,62,"정면"],[238,96,"평면"]])g+=box(x,y,69,30)+label(x+34,y+20,t);
      break;
    case "s205":
      g=label(160,16,"직렬 · 두 곳 모두 통과")+line("M20 41H76M130 41H190M244 41H300")+box(76,28,54,26)+box(190,28,54,26)+label(103,46,"A")+label(217,46,"B")+line("M20 101H61V82H132M61 101V120H132M188 82H259V120H188M259 101H300")+box(132,69,56,26)+box(132,107,56,26)+label(160,87,"A")+label(160,125,"B")+label(66,144,"병렬 · 한 길만 통과");
      break;
    case "s301":
      for(const x of [43,109,226])g+='<circle cx="'+x+'" cy="58" r="30" fill="none" stroke="currentColor" stroke-width="2"/>';
      g= g+line("M29 42h28l-7-7M57 42l-7 7M124 42H96l7-7M96 42l7 7M212 42h28l-7-7M240 42l-7 7")+box(260,22,15,75)+line("M76 5V47l-5-6M76 47l5-6M303 10L258 54l2-9M258 54l9-1",ink,3)+label(76,113,"롤러 + 롤러")+label(239,113,"회전 + 고정")+label(76,134,"물림점",ink)+label(239,134,"끼임점",ink);
      break;
    case "s503":
      g=area("M85 21V101H229Z")+label(49,67,"높이 1")+label(157,124,"수평거리 1.8")+label(209,40,"모래",ink)+line("M85 91h10v10");
      break;
    case "s501":
      g=line("M74 15V113M192 15V113M74 18H192M74 63H192",ink,5)+box(74,96,118,16)+line("M30 114H271M193 18H219M193 63H219M193 104H219")+label(263,22,"상부 난간대")+label(263,68,"중간 난간대")+label(263,109,"발끝막이판");
      break;
    default:return "";
  }
  return '<svg class="baseFig" width="320" height="150" viewBox="0 0 320 150" aria-hidden="true" style="max-width:100%;display:block;margin:auto">'+g+'</svg>';
}
  function drawIndex(){
    els("baseIndex").hidden=false;
    const opts=[["all","전체"],["new","미통과"],["weak","다시 볼 개념"],...[...new Set(units().map(u=>u.s))].map(s=>[String(s),SUBJ[s].short])];
    els("baseFilters").innerHTML=opts.map(([k,v])=>btn("filter:"+k,escHtml(v),k===filter)).join("");
    els("baseList").innerHTML=outline();
  }
  function action(button){
    const [op,arg]=button.dataset.learn.split(":");
    const list=units(), p=progress(), u=list.find(x=>x.id===p.at)||list[0];
    if(op==="print"){openConceptPrintSheet(true);return}
    if(op==="index" || op==="weak"){
      if(!els("baseIndex").hidden && filter===(op==="weak"?"weak":"all")){els("baseIndex").hidden=true;return}
      filter=op==="weak"?"weak":"all"; query="";els("baseQuery").value="";
      drawIndex();els("baseIndex").scrollIntoView({block:"nearest"});return;
    }
    if(op==="filter"){filter=arg;drawIndex();return}
    if(op==="pick"){
      const ok=u.options[+arg]===u.yes;
      p.results[u.id]=ok;save();
      const n=list.filter(v=>results(v)===true).length;
      els("baseCount").textContent="확인 통과 "+n+" / "+list.length;
      els("baseMeter").style.width=(100*n/list.length)+"%";
      const feedback=els("baseAnswer");
      feedback.className=ok?"baseRight":"baseMiss";
      feedback.textContent=(ok?"맞았어요. ":"다시 짚어 볼게요. 정답은 ‘"+u.yes+"’입니다. ")+u.why;
      for(const b of els("baseLesson").querySelectorAll("[data-learn^='pick:']"))b.setAttribute("aria-pressed",String(b===button));
      const weakBtn=els("pane-concept").querySelector('[data-learn="weak"]');
      weakBtn.textContent="다시 볼 개념 "+list.filter(weak).length;
      const next=list.find(v=>results(v)!==true);
      const jump=els("pane-concept").querySelector(".concept-head .baseRow");
      jump.innerHTML=(next?btn("open:"+next.id,"다음 미통과 · "+(next.i+1)+"강"):"모든 확인 문제를 맞혔어요.")+btn("weak",weakBtn.textContent)+btn("index","전체 목차 · 검색");
      if(!els("baseIndex").hidden)drawIndex();
      return;
    }
    if(op==="practice" || op==="wrong"){
      const ids=order(op==="wrong"?wrong(u):index().all.get(u.id)).slice(0,op==="wrong"?5:3);
      if(lsGet(LS.s)?.list?.length && !confirm("새 기출 연습을 시작하면 이 종목의 이어풀기 내역이 바뀝니다. 시작할까요?"))return;
      if(ids.length)startSession("practice","입문 개념 · "+(u.i+1)+"강",u.title,ids,0);
      return;
    }
    if(op==="open"){p.at=arg;save();mode="start"}
    if(op==="notes"||op==="start")mode=op;
    renderConceptPane();els(op==="open"?"baseLesson":"pane-concept").scrollIntoView({block:"start"});
  }
  function printPack(){return {items:units(),period:"입문 · 예제와 확인 문제"}}
  function printFig(u){return u.ask?diagram(u.id):""}
  function notes(pack){
    if(!units().length)return;
    els("pane-concept").insertAdjacentHTML("afterbegin",tabs(pack));
    els("tab-concept").innerHTML="개념서<small>입문 "+units().length+"강</small>";
    els("conceptSearch").placeholder=key()==="safety"?"예: 신뢰도, 교육, 누전":"예: 극성, 용접봉, 투상";
  }
  return {action,show,notes,related,printPack,printFig,hint,units};
})();
