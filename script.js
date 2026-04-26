const allQuestions = [
    // 고조선과 여러 나라의 성장 (1-35)
    {
        q: "단군이 고조선을 건국한 연도는?",
        opts: ["기원전 2333년", "기원전 108년", "기원전 37년", "기원전 57년"],
        answer: 0,
        hint: "한국사의 시작, 개천절과 관련된 연도입니다"
    },
    {
        q: "고조선의 중심지는 어디였나요?",
        opts: ["평양(아사달)", "한양", "금성", "경주"],
        answer: 0,
        hint: "단군왕검이 도읍을 정한 곳입니다"
    },
    {
        q: "고조선이 멸망한 연도는?",
        opts: ["기원전 108년", "기원전 37년", "기원전 18년", "기원전 1년"],
        answer: 0,
        hint: "한나라의 침략으로 멸망했습니다"
    },
    {
        q: "고구려를 건국한 인물은?",
        opts: ["주몽", "온조", "박혁거세", "단군"],
        answer: 0,
        hint: "활을 잘 쏘았다는 의미의 이름입니다"
    },
    {
        q: "고구려가 건국된 연도는?",
        opts: ["기원전 37년", "기원전 57년", "기원전 18년", "기원전 108년"],
        answer: 0,
        hint: "주몽이 북부여에서 내려와 세운 나라입니다"
    },
    {
        q: "백제를 건국한 인물은?",
        opts: ["온조", "주몽", "박혁거세", "단군"],
        answer: 0,
        hint: "주몽의 아들 중 한 명입니다"
    },
    {
        q: "백제가 건국된 연도는?",
        opts: ["기원전 18년", "기원전 37년", "기원전 57년", "기원전 108년"],
        answer: 0,
        hint: "한강 유역에 세워진 나라입니다"
    },
    {
        q: "신라를 건국한 인물은?",
        opts: ["박혁거세", "주몽", "온조", "단군"],
        answer: 0,
        hint: "알에서 태어났다는 전설이 있습니다"
    },
    {
        q: "신라가 건국된 연도는?",
        opts: ["기원전 57년", "기원전 37년", "기원전 18년", "기원전 108년"],
        answer: 0,
        hint: "경주 지역에 세워진 나라입니다"
    },
    {
        q: "부여가 건국된 시기는?",
        opts: ["기원전 12세기경", "기원전 6세기경", "1세기경", "5세기경"],
        answer: 0,
        hint: "고조선보다는 늦지만 삼국보다는 빠른 시기입니다"
    },
    {
        q: "고구려의 전성기를 이끈 왕은?",
        opts: ["광개토왕", "장수왕", "문무왕", "보장왕"],
        answer: 0,
        hint: "호태왕비로도 유명합니다"
    },
    {
        q: "광개토왕비의 다른 이름은?",
        opts: ["호태왕비", "무령왕비", "진흥왕비", "문무왕비"],
        answer: 0,
        hint: "광개토왕의 업적을 기록한 비석입니다"
    },
    {
        q: "장수왕이 고구려의 수도를 옮긴 곳은?",
        opts: ["평양", "국내성", "한성", "금성"],
        answer: 0,
        hint: "남쪽으로 진출하기 위해 천도했습니다"
    },
    {
        q: "고조선의 8조법 중 현재 전해지는 것은?",
        opts: ["3개 조항", "8개 조항", "5개 조항", "1개 조항"],
        answer: 0,
        hint: "살인, 상해, 절도에 관한 법입니다"
    },
    {
        q: "위만조선을 세운 위만의 출신은?",
        opts: ["연나라", "한나라", "진나라", "초나라"],
        answer: 0,
        hint: "중국 전국시대의 한 나라입니다"
    },
    {
        q: "고조선 멸망 후 한나라가 설치한 군현은?",
        opts: ["한사군", "삼한", "육가야", "오소경"],
        answer: 0,
        hint: "낙랑, 임둔, 진번, 현도 4개입니다"
    },
    {
        q: "고구려의 건국 신화에 등장하는 동물은?",
        opts: ["곰과 호랑이", "용", "봉황", "사자"],
        answer: 0,
        hint: "단군 신화에도 등장합니다"
    },
    {
        q: "삼국 중 가장 먼저 건국된 나라는?",
        opts: ["신라", "고구려", "백제", "가야"],
        answer: 0,
        hint: "기원전 57년에 건국되었습니다"
    },
    {
        q: "고구려 초기 수도는?",
        opts: ["졸본", "평양", "국내성", "한성"],
        answer: 0,
        hint: "주몽이 처음 도읍을 정한 곳입니다"
    },
    {
        q: "백제의 첫 수도는?",
        opts: ["위례성", "웅진", "사비", "한성"],
        answer: 0,
        hint: "한강 유역에 위치했습니다"
    },
    {
        q: "신라 초기의 국호는?",
        opts: ["사로국", "신라", "계림", "서라벌"],
        answer: 0,
        hint: "6촌이 연합하여 만든 나라입니다"
    },
    {
        q: "고구려의 5부는?",
        opts: ["동, 서, 남, 북, 중", "좌, 우, 전, 후, 중", "천, 지, 인, 의, 예", "인, 의, 예, 지, 신"],
        answer: 0,
        hint: "방위를 나타내는 5개 부족입니다"
    },
    {
        q: "부여의 특산물로 유명한 것은?",
        opts: ["말", "소", "양", "돼지"],
        answer: 0,
        hint: "과하마라고 불리는 명마입니다"
    },
    {
        q: "옥저의 혼인 풍습은?",
        opts: ["민며느리제", "서옥제", "데릴사위제", "일부다처제"],
        answer: 0,
        hint: "여자 집에서 자라다가 성인이 되면 데려갑니다"
    },
    {
        q: "동예의 특산물은?",
        opts: ["단궁, 과하마", "철", "소금", "비단"],
        answer: 0,
        hint: "짧은 활과 좋은 말이 유명합니다"
    },
    {
        q: "삼한 중 마한의 위치는?",
        opts: ["경기, 충청, 전라도", "경상도", "강원도", "평안도"],
        answer: 0,
        hint: "한반도 서남부 지역입니다"
    },
    {
        q: "삼한 중 진한의 위치는?",
        opts: ["경상도 동부", "전라도", "충청도", "강원도"],
        answer: 0,
        hint: "신라가 성장한 지역입니다"
    },
    {
        q: "삼한 중 변한의 위치는?",
        opts: ["경상도 남부", "전라도", "충청도", "강원도"],
        answer: 0,
        hint: "철이 많이 생산되어 왜에 수출했습니다"
    },
    {
        q: "고조선의 건국 이념은?",
        opts: ["홍익인간", "천지신명", "이화세계", "사농공상"],
        answer: 0,
        hint: "널리 인간을 이롭게 한다는 뜻입니다"
    },
    {
        q: "단군 신화에서 환웅이 하늘에서 내려온 곳은?",
        opts: ["태백산 신단수", "금강산", "지리산", "한라산"],
        answer: 0,
        hint: "신성한 나무 아래입니다"
    },
    {
        q: "고조선 사회의 지배층은?",
        opts: ["왕과 귀족", "평민", "노비", "천민"],
        answer: 0,
        hint: "제정일치 사회의 지배계급입니다"
    },
    {
        q: "철기 시대에 사용된 대표적 농기구는?",
        opts: ["쟁기", "돌도끼", "돌낫", "뼈바늘"],
        answer: 0,
        hint: "소나 말이 끄는 농기구입니다"
    },
    {
        q: "청동기 시대의 대표적 무덤은?",
        opts: ["고인돌", "돌무지무덤", "독무덤", "나무덧널무덤"],
        answer: 0,
        hint: "거대한 돌을 올려놓은 무덤입니다"
    },
    {
        q: "청동기 시대의 대표적 유물은?",
        opts: ["비파형 동검", "세형 동검", "철검", "석검"],
        answer: 0,
        hint: "악기 모양을 닮은 청동 검입니다"
    },
    {
        q: "고조선 사회에서 가장 무거운 형벌은?",
        opts: ["사형", "유배", "벌금", "태형"],
        answer: 0,
        hint: "살인죄에 적용되었습니다"
    },

    // 삼국의 성장과 문화 (36-70)
    {
        q: "고구려가 불교를 수용한 왕은?",
        opts: ["소수림왕", "광개토왕", "장수왕", "보장왕"],
        answer: 0,
        hint: "4세기 후반에 불교를 받아들였습니다"
    },
    {
        q: "백제가 불교를 수용한 연도는?",
        opts: ["384년", "372년", "527년", "668년"],
        answer: 0,
        hint: "침류왕 때입니다"
    },
    {
        q: "신라가 불교를 수용한 연도는?",
        opts: ["527년", "384년", "372년", "676년"],
        answer: 0,
        hint: "법흥왕 때, 이차돈의 순교가 있었습니다"
    },
    {
        q: "삼국 중 불교를 가장 먼저 수용한 나라는?",
        opts: ["고구려", "백제", "신라", "가야"],
        answer: 0,
        hint: "372년에 전진으로부터 받아들였습니다"
    },
    {
        q: "고구려의 대표적인 고분 양식은?",
        opts: ["돌무지무덤", "굴식 돌방무덤", "독무덤", "나무덧널무덤"],
        answer: 1,
        hint: "벽화가 그려진 무덤입니다"
    },
    {
        q: "고구려 고분벽화 중 유명한 것은?",
        opts: ["무용총, 수렵도", "천마총", "금관총", "서봉총"],
        answer: 0,
        hint: "춤추는 사람과 사냥 장면이 그려져 있습니다"
    },
    {
        q: "백제의 대표적인 불교 유산은?",
        opts: ["백제금동대향로", "석굴암", "불국사", "황룡사"],
        answer: 0,
        hint: "용이 연꽃을 받치고 있는 모습입니다"
    },
    {
        q: "백제가 일본에 전한 학자는?",
        opts: ["왕인", "혜초", "의상", "원효"],
        answer: 0,
        hint: "천자문과 논어를 전했습니다"
    },
    {
        q: "신라의 청년 조직은?",
        opts: ["화랑도", "국선도", "선비", "사농공상"],
        answer: 0,
        hint: "원광법사의 세속오계를 따랐습니다"
    },
    {
        q: "화랑도의 우두머리는?",
        opts: ["국선", "화랑", "낭도", "풍월주"],
        answer: 0,
        hint: "나라에서 선발한 우두머리입니다"
    },
    {
        q: "고구려의 교육기관은?",
        opts: ["태학", "국학", "향교", "서당"],
        answer: 0,
        hint: "귀족 자제를 교육하는 기관입니다"
    },
    {
        q: "백제의 무령왕릉에서 발견된 것은?",
        opts: ["지석", "천마도", "금관", "토우"],
        answer: 0,
        hint: "무덤 주인의 이름과 나이가 기록되어 있습니다"
    },
    {
        q: "신라 진흥왕이 세운 비석은?",
        opts: ["순수비", "광개토왕비", "무령왕비", "칠지도"],
        answer: 0,
        hint: "영토 확장을 기념하여 세웠습니다"
    },
    {
        q: "고구려 장수왕 때 만든 비석은?",
        opts: ["중원고구려비", "광개토왕비", "진흥왕순수비", "임신서기석"],
        answer: 0,
        hint: "충주에 있는 비석입니다"
    },
    {
        q: "백제 칠지도는 어느 나라에 전해졌나?",
        opts: ["일본", "중국", "신라", "고구려"],
        answer: 0,
        hint: "7개의 가지가 있는 검입니다"
    },
    {
        q: "신라의 골품제에서 가장 높은 신분은?",
        opts: ["성골", "진골", "6두품", "5두품"],
        answer: 0,
        hint: "왕족만 가능한 신분입니다"
    },
    {
        q: "신라 골품제에서 관직 진출에 제한이 있던 계층은?",
        opts: ["두품", "성골", "진골", "평민"],
        answer: 0,
        hint: "6두품, 5두품 등이 있습니다"
    },
    {
        q: "고구려의 5부는 무엇을 의미하나?",
        opts: ["행정구역", "군대조직", "교육기관", "종교단체"],
        answer: 0,
        hint: "동서남북중의 다섯 지역입니다"
    },
    {
        q: "백제의 22부는 무엇인가?",
        opts: ["중앙관청", "지방행정구역", "군대조직", "교육기관"],
        answer: 0,
        hint: "중앙정부의 각 부서입니다"
    },
    {
        q: "신라의 화백회의는?",
        opts: ["귀족회의", "평민회의", "왕족회의", "승려회의"],
        answer: 0,
        hint: "만장일치로 의사를 결정했습니다"
    },
    {
        q: "고구려 소수림왕의 업적은?",
        opts: ["불교 수용과 태학 설립", "영토 확장", "평양 천도", "백제 정복"],
        answer: 0,
        hint: "372년의 중요한 개혁입니다"
    },
    {
        q: "백제의 수도 변천 순서는?",
        opts: ["위례성→웅진→사비", "한성→웅진→사비", "사비→웅진→한성", "웅진→사비→한성"],
        answer: 0,
        hint: "한강→공주→부여 순입니다"
    },
    {
        q: "신라 법흥왕의 업적은?",
        opts: ["불교 공인과 율령 반포", "영토 확장", "화랑도 창설", "삼국통일"],
        answer: 0,
        hint: "이차돈의 순교가 있었습니다"
    },
    {
        q: "고구려 을파소의 업적은?",
        opts: ["진대법 실시", "불교 수용", "평양 천도", "태학 설립"],
        answer: 0,
        hint: "흉년에 곡식을 빌려주는 제도입니다"
    },
    {
        q: "백제 무령왕의 업적은?",
        opts: ["중흥과 지방 통제 강화", "사비 천도", "불교 수용", "일본 원조"],
        answer: 0,
        hint: "22담로를 설치했습니다"
    },
    {
        q: "신라 진흥왕의 업적은?",
        opts: ["한강 유역 점령", "불교 공인", "삼국통일", "골품제 확립"],
        answer: 0,
        hint: "영토를 크게 확장했습니다"
    },
    {
        q: "고구려의 대외 관계에서 주요 적대국은?",
        opts: ["수, 당나라", "백제", "신라", "왜"],
        answer: 0,
        hint: "수나라의 침입을 물리쳤습니다"
    },
    {
        q: "백제의 대외 관계에서 우호국은?",
        opts: ["왜", "수나라", "당나라", "고구려"],
        answer: 0,
        hint: "일본과 교류했습니다"
    },
    {
        q: "신라의 대외 정책 중 특징은?",
        opts: ["당나라와 동맹", "고구려와 동맹", "백제와 동맹", "왜와 동맹"],
        answer: 0,
        hint: "삼국통일을 위해 당과 손잡았습니다"
    },
    {
        q: "고구려 을지문덕의 업적은?",
        opts: ["살수대첩", "귀주대첩", "한산도대첩", "행주대첩"],
        answer: 0,
        hint: "수나라 군대를 크게 물리쳤습니다"
    },
    {
        q: "백제 계백의 활약 전투는?",
        opts: ["황산벌 전투", "관산성 전투", "살수대첩", "안시성 전투"],
        answer: 0,
        hint: "백제 멸망 직전의 전투입니다"
    },
    {
        q: "신라 김유신의 업적은?",
        opts: ["삼국통일 주도", "불교 공인", "화랑도 창설", "골품제 확립"],
        answer: 0,
        hint: "화랑 출신의 명장입니다"
    },
    {
        q: "고구려의 평양 천도는 누가 했나?",
        opts: ["장수왕", "광개토왕", "소수림왕", "보장왕"],
        answer: 0,
        hint: "남진 정책의 일환이었습니다"
    },
    {
        q: "백제의 사비 천도는 누가 했나?",
        opts: ["성왕", "무령왕", "근초고왕", "의자왕"],
        answer: 0,
        hint: "부여로 수도를 옮겼습니다"
    },
    {
        q: "신라가 처음 사용한 왕호는?",
        opts: ["마립간", "이사금", "거서간", "왕"],
        answer: 2,
        hint: "박혁거세가 사용한 칭호입니다"
    },

    // 통일신라와 발해 (71-100)
    {
        q: "신라가 삼국통일을 완성한 연도는?",
        opts: ["676년", "660년", "668년", "698년"],
        answer: 0,
        hint: "당나라 세력을 몰아낸 해입니다"
    },
    {
        q: "신라가 백제를 멸망시킨 연도는?",
        opts: ["660년", "668년", "676년", "698년"],
        answer: 0,
        hint: "나당연합군의 공격으로 멸망했습니다"
    },
    {
        q: "신라가 고구려를 멸망시킨 연도는?",
        opts: ["668년", "660년", "676년", "698년"],
        answer: 0,
        hint: "평양성이 함락된 해입니다"
    },
    {
        q: "발해를 건국한 인물은?",
        opts: ["대조영", "대무예", "대왕", "대흠무"],
        answer: 0,
        hint: "고구려 유민과 말갈족을 이끌었습니다"
    },
    {
        q: "발해가 건국된 연도는?",
        opts: ["698년", "676년", "668년", "660년"],
        answer: 0,
        hint: "고구려 멸망 30년 후입니다"
    },
    {
        q: "발해의 수도는?",
        opts: ["상경용천부", "평양", "금성", "개경"],
        answer: 0,
        hint: "만주 지역에 있었습니다"
    },
    {
        q: "통일신라의 대표적인 불교 건축물은?",
        opts: ["불국사와 석굴암", "황룡사", "분황사", "백제금동대향로"],
        answer: 0,
        hint: "경주에 있는 세계문화유산입니다"
    },
    {
        q: "석굴암의 본존불은 어떤 부처인가?",
        opts: ["석가모니불", "아미타불", "미륵불", "비로자나불"],
        answer: 0,
        hint: "깨달음을 얻은 부처님입니다"
    },
    {
        q: "불국사의 대표적인 탑은?",
        opts: ["석가탑과 다보탑", "첨성대", "황룡사 9층 목탑", "경천사 10층 석탑"],
        answer: 0,
        hint: "두 개의 유명한 석탑입니다"
    },
    {
        q: "통일신라의 9주 5소경 제도는?",
        opts: ["지방 행정 제도", "군사 제도", "교육 제도", "조세 제도"],
        answer: 0,
        hint: "전국을 9개 주로 나누었습니다"
    },
    {
        q: "발해의 중앙 정치 조직은?",
        opts: ["3성 6부", "22부", "5부", "9주"],
        answer: 0,
        hint: "당나라 제도를 본떠 만들었습니다"
    },
    {
        q: "발해의 지방 행정 조직은?",
        opts: ["5경 15부 62주", "9주 5소경", "22담로", "5부"],
        answer: 0,
        hint: "5개의 경과 15개의 부가 있었습니다"
    },
    {
        q: "통일신라 문무왕의 업적은?",
        opts: ["삼국통일 완성", "불교 공인", "화랑도 창설", "골품제 확립"],
        answer: 0,
        hint: "당나라 세력을 한반도에서 몰아냈습니다"
    },
    {
        q: "통일신라 신문왕의 업적은?",
        opts: ["왕권 강화와 제도 정비", "삼국통일", "불교 공인", "영토 확장"],
        answer: 0,
        hint: "국학을 설립하고 관료전을 지급했습니다"
    },
    {
        q: "발해 무왕의 업적은?",
        opts: ["영토 확장", "상경 천도", "해동성국 건설", "당과 화친"],
        answer: 0,
        hint: "당나라와 대립하며 영토를 넓혔습니다"
    },
    {
        q: "발해 선왕의 업적은?",
        opts: ["해동성국 건설", "영토 확장", "상경 천도", "당과 전쟁"],
        answer: 0,
        hint: "발해의 전성기를 이끌었습니다"
    },
    {
        q: "해동성국은 어느 나라를 가리키나?",
        opts: ["발해", "통일신라", "고구려", "백제"],
        answer: 0,
        hint: "동쪽의 번영한 나라라는 뜻입니다"
    },
    {
        q: "통일신라의 국학은 무엇인가?",
        opts: ["교육기관", "군사기관", "종교기관", "행정기관"],
        answer: 0,
        hint: "유교 경전을 가르쳤습니다"
    },
    {
        q: "발해의 주요 교역 상대국은?",
        opts: ["당나라와 신라", "고구려", "백제", "왜"],
        answer: 0,
        hint: "남북국 시대의 두 나라입니다"
    },
    {
        q: "신라 하대의 특징은?",
        opts: ["호족의 성장과 왕권 약화", "삼국통일", "영토 확장", "문화 발전"],
        answer: 0,
        hint: "지방 세력이 강해졌습니다"
    },
    {
        q: "발해 멸망의 원인은?",
        opts: ["거란의 침입", "당나라 침입", "신라의 공격", "내부 분열"],
        answer: 0,
        hint: "926년에 멸망했습니다"
    },
    {
        q: "발해 유민들은 어디로 갔나?",
        opts: ["고려와 거란", "신라", "당나라", "왜"],
        answer: 0,
        hint: "일부는 고려로, 일부는 거란으로 갔습니다"
    },
    {
        q: "통일신라의 수도는?",
        opts: ["금성(경주)", "평양", "개경", "한양"],
        answer: 0,
        hint: "신라 건국 이후 계속 수도였습니다"
    },
    {
        q: "통일신라의 대표적인 승려는?",
        opts: ["원효와 의상", "혜초", "지눌", "무학"],
        answer: 0,
        hint: "화쟁사상과 화엄사상을 발전시켰습니다"
    },
    {
        q: "원효의 사상은?",
        opts: ["화쟁사상", "화엄사상", "선종", "정토사상"],
        answer: 0,
        hint: "다툼을 화해시키는 사상입니다"
    },
    {
        q: "의상의 사상은?",
        opts: ["화엄사상", "화쟁사상", "선종", "정토사상"],
        answer: 0,
        hint: "부석사를 창건했습니다"
    },
    {
        q: "혜초가 다녀온 곳은?",
        opts: ["인도", "중국", "일본", "동남아시아"],
        answer: 0,
        hint: "왕오천축국전을 저술했습니다"
    },
    {
        q: "발해의 문화적 특징은?",
        opts: ["고구려 문화 계승", "신라 문화 모방", "당나라 문화 모방", "독자적 문화"],
        answer: 0,
        hint: "고구려의 후예를 자처했습니다"
    },
    {
        q: "통일신라의 예술 중 유명한 것은?",
        opts: ["성덕대왕신종", "천마도", "금관", "백제금동대향로"],
        answer: 0,
        hint: "에밀레종으로도 불립니다"
    },
    {
        q: "발해의 무덤 양식은?",
        opts: ["돌방무덤", "돌무지무덤", "독무덤", "나무덧널무덤"],
        answer: 0,
        hint: "고구려 양식을 이어받았습니다"
    }
];

let currentQuestions = [];
let currentQuestionIndex = 0;
let userAnswers = [];
let score = 0;
let correctAnswers = 0;

function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

function newQuiz() {
    currentQuestions = shuffleArray(allQuestions).slice(0, 10);
    currentQuestionIndex = 0;
    userAnswers = [];
    score = 0;
    correctAnswers = 0;
    
    document.getElementById('quizContent').style.display = 'block';
    document.getElementById('finalScore').classList.remove('show');
    document.getElementById('flipCard').classList.remove('flipped');
    
    showQuestion();
    updateStats();
}

function showQuestion() {
    if (currentQuestionIndex >= currentQuestions.length) {
        showFinalScore();
        return;
    }

    const q = currentQuestions[currentQuestionIndex];
    document.getElementById('questionNumberFront').textContent = `문제 ${currentQuestionIndex + 1}/10`;
    document.getElementById('questionText').textContent = q.q;
    document.getElementById('hintText').textContent = `💡 힌트: ${q.hint}`;
    
    const optionsHtml = q.opts.map((opt, idx) => 
        `<div class="option" onclick="selectAnswer(${idx})">
            ${String.fromCharCode(65 + idx)}. ${opt}
        </div>`
    ).join('');
    
    document.getElementById('optionsContainer').innerHTML = optionsHtml;
    document.getElementById('nextBtn').disabled = true;
    document.getElementById('flipCard').classList.remove('flipped');
    
    updateProgress();
}

function toggleFlip() {
    document.getElementById('flipCard').classList.toggle('flipped');
}

function selectAnswer(answerIdx) {
    if (userAnswers[currentQuestionIndex] !== undefined) return;
    
    const q = currentQuestions[currentQuestionIndex];
    userAnswers[currentQuestionIndex] = answerIdx;
    
    const options = document.querySelectorAll('.option');
    options.forEach(opt => opt.style.pointerEvents = 'none');
    
    if (answerIdx === q.answer) {
        options[answerIdx].classList.add('correct');
        correctAnswers++;
        score += 10;
        createConfetti();
    } else {
        options[answerIdx].classList.add('incorrect');
        options[q.answer].classList.add('correct');
    }
    
    document.getElementById('nextBtn').disabled = false;
    updateStats();
}

function nextQuestion() {
    currentQuestionIndex++;
    showQuestion();
}

function updateStats() {
    document.getElementById('currentQuestion').textContent = currentQuestionIndex + 1;
    document.getElementById('correctCount').textContent = correctAnswers;
    document.getElementById('currentScore').textContent = score;
}

function updateProgress() {
    const progress = ((currentQuestionIndex + 1) / 10) * 100;
    document.getElementById('progressFill').style.width = progress + '%';
}

function showFinalScore() {
    document.getElementById('quizContent').style.display = 'none';
    document.getElementById('finalScore').classList.add('show');
    document.getElementById('finalScoreValue').textContent = score;
    document.getElementById('finalCorrect').textContent = correctAnswers;
    
    if (score >= 90) {
        createMassiveConfetti();
    } else if (score >= 70) {
        createConfetti();
    }
}

function createConfetti() {
    const container = document.getElementById('confettiContainer');
    const colors = ['#667eea', '#764ba2', '#f093fb', '#f5576c', '#ffd700', '#ff6b6b', '#4ecdc4'];
    
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
            container.appendChild(confetti);
            
            setTimeout(() => confetti.remove(), 3000);
        }, i * 30);
    }
}

function createMassiveConfetti() {
    const container = document.getElementById('confettiContainer');
    const colors = ['#667eea', '#764ba2', '#f093fb', '#f5576c', '#ffd700', '#ff6b6b', '#4ecdc4'];
    
    for (let i = 0; i < 100; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
            confetti.style.width = (Math.random() * 10 + 5) + 'px';
            confetti.style.height = confetti.style.width;
            container.appendChild(confetti);
            
            setTimeout(() => confetti.remove(), 3000);
        }, i * 20);
    }
}

// 페이지 로드 시 자동으로 퀴즈 시작
window.onload = function() {
    newQuiz();
};
