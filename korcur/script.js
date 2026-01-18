const data = {
    subjects: [
        {
            id: 'HwapbeopEoneo',
            name: '화법과 언어',
            type: '일반 선택',
            goal: '말 잘하고 잘 듣는 법, 그리고 우리말의 규칙을 배워요.',
            contents: '발표, 토론, 협상하는 법 / 매체(유튜브 등) 언어 예절 / 한글 맞춤법과 문법 요소',
            standards: '[12화언01-01] 화법과 언어의 본질과 사회적 소통 작용을 이해한다.\n[12화언02-03] 청중을 분석하여 타당한 근거를 들어 설득하는 말을 한다.\n[12화언03-01] 매체 자료를 활용하여 정보를 효과적으로 구성하고 발표한다.',
            student: '아나운서, 법조인, 정치인이 꿈이거나 평소 말하기와 토론을 좋아하는 친구!',
            group: 'general'
        },
        {
            id: 'DokseoJakmun',
            name: '독서와 작문',
            type: '일반 선택',
            goal: '다양한 글을 읽고 논리적으로 내 생각을 글로 쓰는 연습을 해요.',
            contents: '설명문, 논설문, 에세이 쓰기 / 책 제대로 읽는 법 / 나만의 글 한 편 완성하기',
            standards: '[12독작02-01] 다양한 분야의 글을 비판적으로 읽고 능동적으로 의미를 구성한다.\n[12독작03-02] 주제와 독자를 고려하여 타당한 근거를 들어 주장하는 글을 쓴다.',
            student: '기자, 작가, 리포터를 꿈꾸거나 글쓰기로 사람의 마음을 움직이고 싶은 친구!',
            group: 'general'
        },
        {
            id: 'Munhak',
            name: '문학',
            type: '일반 선택',
            goal: '시, 소설, 수필을 읽으며 감수성을 키우고 세상을 이해해요.',
            contents: '현대시, 고전 소설 감상 / 내가 직접 시 써보기 / 문학 작품 비평하기',
            standards: '[12문학02-02] 문학 작품에 드러난 작가의 개성 있는 문체와 표현 방식을 감상한다.\n[12문학03-01] 문학을 통해 자아를 성찰하고 타인과 공감하는 능력을 기른다.',
            student: '웹소설 작가, 시나리오 작가 등 이야기 만드는 걸 좋아하거나 감성이 풍부한 친구!',
            group: 'general'
        },
        {
            id: 'JujeTamguDokseo',
            name: '주제 탐구 독서',
            type: '진로 선택',
            goal: '내가 관심 있는 분야(과학, 예술 등)의 책을 깊이 읽고 탐구해요.',
            contents: '나만의 탐구 주제 정하기 / 관련 도서 찾아 읽기 / 보고서 쓰고 발표하기',
            standards: '[12주탐01-01] 자신의 진로 및 관심사와 관련된 주제를 선정하여 독서 계획을 수립한다.\n[12주탐02-03] 여러 자료를 비교･분석하여 주제에 대한 심층적인 정보를 생성한다.',
            student: '특정 전공(의학, 공학 등)에 관심이 많고 깊이 있는 지식을 쌓고 싶은 친구!',
            group: 'career'
        },
        {
            id: 'MunhakYeongsang',
            name: '문학과 영상',
            type: '진로 선택',
            goal: '소설이 영화가 되면 어떻게 달라질까? 문학과 영상 매체를 비교해요.',
            contents: '웹툰, 드라마, 영화 분석 / 스토리보드 짜기 / 영상 언어 이해하기',
            standards: '[12문영02-01] 문학 작품과 이를 영상화한 작품을 비교하며 매체의 특성을 이해한다.\n[12문영03-02] 영상 언어의 요소와 효과를 고려하여 간단한 영상을 기획하고 제작한다.',
            student: '영화 감독, PD, 유튜버, 웹툰 작가 등 콘텐츠 크리에이터를 꿈꾸는 친구!',
            group: 'career'
        },
        {
            id: 'JikmuUisasotong',
            name: '직무 의사소통',
            type: '진로 선택',
            goal: '회사나 일터에서 실제로 쓰는 실용적인 말하기와 글쓰기를 배워요.',
            contents: '보고서 작성법 / 이메일 예절 / 면접과 프레젠테이션 잘하는 법',
            standards: '[12직의01-02] 직무 상황에 맞는 적절한 어법과 언어 예절을 갖추어 의사소통한다.\n[12직의02-03] 업무 목적에 맞는 문서(보고서, 기획안 등)를 작성하고 공유한다.',
            student: '졸업 후 바로 취업을 생각하거나, 실제 사회생활 스킬을 미리 배우고 싶은 친구!',
            group: 'career'
        },
        {
            id: 'DokseoToronGeulSSeuki',
            name: '독서 토론과 글쓰기',
            type: '융합 선택',
            goal: '책을 읽고 친구들과 뜨겁게 토론하며 내 생각을 글로 정리해요.',
            contents: '찬반 토론 / 서평 쓰기 / 논리적으로 반박하기',
            standards: '[12독토02-01] 사회적 쟁점이나 인문학적 주제를 다룬 도서를 읽고 논제에 대해 토론한다.\n[12독토03-02] 토론 과정을 성찰하고 자신의 관점을 논리적인 글로 표현한다.',
            student: '로스쿨 진학, 정치 외교 분야에 관심 있거나 논리적인 말싸움(?)에 자신 있는 친구!',
            group: 'fusion'
        },
        {
            id: 'MaechcheUisasotong',
            name: '매체 의사소통',
            type: '융합 선택',
            goal: '쏟아지는 미디어 정보 속에서 진짜와 가짜를 구별하고 똑똑하게 소통해요.',
            contents: '가짜 뉴스 판별법 / 카드뉴스 만들기 / SNS 소통 윤리',
            standards: '[12매언01-01] 다양한 매체 자료의 생산 방식과 유통 과정을 비판적으로 이해한다.\n[12매언03-01] 매체의 특성을 고려하여 자신의 생각과 느낌을 효과적으로 표현한다.',
            student: '언론 홍보, 광고 기획, 미디어 콘텐츠 제작에 관심 많은 트렌디한 친구!',
            group: 'fusion'
        },
        {
            id: 'EoneosaenghwalTamgu',
            name: '언어생활 탐구',
            type: '융합 선택',
            goal: '우리가 쓰는 유행어, 신조어, 방언 등 살아있는 언어생활을 탐구해요.',
            contents: '요즘 애들 언어 분석 / 우리 지역 사투리 연구 / 차별 없는 언어 사용',
            standards: '[12언탐02-02] 자신의 언어생활을 성찰하고 타인을 배려하는 언어 태도를 지닌다.\n[12언탐03-01] 다양한 사회･문화적 맥락에서 나타나는 언어 변이 양상을 탐구한다.',
            student: '언어학, 사회학에 관심 있거나 사람들의 말 습관을 관찰하는 걸 좋아하는 친구!',
            group: 'fusion'
        }
    ],
    // Keywords mapping to Subject IDs
    keywords: {
        '기자': ['HwapbeopEoneo', 'DokseoJakmun', 'MaechcheUisasotong', 'JujeTamguDokseo'],
        '언론': ['HwapbeopEoneo', 'DokseoJakmun', 'MaechcheUisasotong'],
        '아나운서': ['HwapbeopEoneo', 'MaechcheUisasotong', 'JikmuUisasotong'],
        '방송': ['MaechcheUisasotong', 'MunhakYeongsang'],
        '국어국문': ['Munhak', 'DokseoJakmun', 'HwapbeopEoneo', 'JujeTamguDokseo'],
        '국어교육': ['HwapbeopEoneo', 'DokseoJakmun', 'Munhak', 'DokseoToronGeulSSeuki', 'EoneosaenghwalTamgu'],
        '교사': ['HwapbeopEoneo', 'DokseoJakmun'],
        '신문방송': ['HwapbeopEoneo', 'DokseoJakmun', 'MunhakYeongsang', 'MaechcheUisasotong'],
        '미디어': ['MaechcheUisasotong', 'MunhakYeongsang', 'HwapbeopEoneo'],
        '광고': ['HwapbeopEoneo', 'MaechcheUisasotong', 'MunhakYeongsang', 'DokseoToronGeulSSeuki'],
        '작가': ['Munhak', 'JujeTamguDokseo', 'DokseoToronGeulSSeuki', 'DokseoJakmun'],
        '변호사': ['DokseoJakmun', 'HwapbeopEoneo', 'DokseoToronGeulSSeuki'],
        '법': ['DokseoJakmun', 'DokseoToronGeulSSeuki'],
        '마케팅': ['HwapbeopEoneo', 'MaechcheUisasotong'],
        '영상': ['MunhakYeongsang', 'MaechcheUisasotong'],
        '영화': ['MunhakYeongsang'],
        '웹툰': ['MunhakYeongsang', 'Munhak'],
        '유튜브': ['MaechcheUisasotong', 'MunhakYeongsang']
    }
};

document.addEventListener('DOMContentLoaded', () => {
    renderTree();
    initModal();
});

// === Visualization Logic: Column Based Tree ===
function renderTree() {
    const mapContainer = document.getElementById('mapContainer');

    // Clean container
    mapContainer.innerHTML = '';

    const groups = [
        { key: 'general', title: '일반 선택', class: 'col-general' },
        { key: 'career', title: '진로 선택', class: 'col-career' },
        { key: 'fusion', title: '융합 선택', class: 'col-fusion' }
    ];

    groups.forEach(group => {
        const colDiv = document.createElement('div');
        colDiv.className = `column ${group.class}`;

        // Title
        const titleDiv = document.createElement('div');
        titleDiv.className = 'col-title';
        titleDiv.innerText = group.title;
        colDiv.appendChild(titleDiv);

        // Subjects (Cards)
        const groupSubjects = data.subjects.filter(s => s.group === group.key);
        groupSubjects.forEach(subj => {
            const card = document.createElement('div');
            card.className = 'subject-card';

            const nameSpan = document.createElement('div');
            nameSpan.className = 'subject-name';
            nameSpan.innerText = subj.name;

            card.appendChild(nameSpan);

            // Add click interaction
            card.onclick = () => showDetail(subj);

            colDiv.appendChild(card);
        });

        mapContainer.appendChild(colDiv);
    });
}


// === Modal Logic ===
function initModal() {
    const closeBtn = document.getElementById('closeModal');
    const modal = document.getElementById('detailModal');
    closeBtn.onclick = () => {
        modal.classList.remove('active');
    };

    // Close on outside click
    window.onclick = (event) => {
        if (event.target == modal) {
            modal.classList.remove('active');
        }
    }
}

function showDetail(subj) {
    const modal = document.getElementById('detailModal');
    document.getElementById('modalTitle').innerText = subj.name;
    document.getElementById('modalType').innerText = subj.type;
    document.getElementById('modalGoal').innerText = subj.goal;
    document.getElementById('modalContents').innerText = subj.contents;
    // Inject Standards with simple line breaks for readability
    document.getElementById('modalStandards').innerHTML = subj.standards.replace(/\n/g, '<br>');
    document.getElementById('modalStudent').innerText = subj.student;

    modal.classList.add('active');
}

// === Chatbot Logic ===
function handleEnter(e) {
    if (e.key === 'Enter') sendMessage();
}

function sendMessage() {
    const input = document.getElementById('chatInput');
    const text = input.value.trim();
    if (!text) return;

    // User Message
    addMessage(text, 'user');
    input.value = '';

    // Simulate thinking delay with "..."
    const loadingId = addMessage('고민 중... 🤔', 'bot');

    setTimeout(() => {
        // Remove loading message
        const loadingMsg = document.getElementById(loadingId);
        if (loadingMsg) loadingMsg.remove();

        const response = getBotResponse(text);
        addMessage(response, 'bot');
    }, 800);
}

function addMessage(text, sender) {
    const container = document.getElementById('chatMessages');
    const div = document.createElement('div');
    const id = 'msg-' + Date.now();
    div.id = id;
    div.className = `message ${sender}`;
    div.innerHTML = text;
    container.appendChild(div);
    container.scrollTop = container.scrollHeight;
    return id; // Return ID so we can remove it if needed (loading state)
}

function getBotResponse(input) {
    const lowerInput = input.toLowerCase();
    let matches = new Set();
    let foundKeyword = '';

    for (const [key, subjects] of Object.entries(data.keywords)) {
        if (lowerInput.includes(key)) {
            subjects.forEach(s => matches.add(s));
            if (!foundKeyword) foundKeyword = key;
        }
    }

    if (matches.size > 0) {
        const subjectList = Array.from(matches)
            .map(id => data.subjects.find(s => s.id === id))
            .filter(s => s)
            .map(s => `<li>${s.name}</li>`)
            .join('');

        return `오! <strong>'${foundKeyword}'</strong>에 관심이 있구나! 😮<br>
                그렇다면 이 과목들을 추천해:<br>
                <div style="background:#fff; border-radius:10px; padding:10px; margin-top:5px; border:2px solid #eee;">
                <ul style="padding-left: 20px; list-style-type: circle;">
                    ${subjectList}
                </ul>
                </div>`;
    } else {
        return `음... '${input}'에 대해서는 아직 잘 모르겠어 😅<br>
                다른 직업이나 학과 이름으로 다시 물어봐줄래? (예: 작가, 영상 등)`;
    }
}
