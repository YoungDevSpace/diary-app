// 다크모드 토글 기능
const darkModeToggle = document.getElementById('darkModeToggle');
const body = document.body;

// localStorage에서 다크모드 설정 불러오기
function loadDarkMode() {
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    if (isDarkMode) {
        body.classList.add('dark-mode');
        darkModeToggle.textContent = '☀️ 라이트모드';
    } else {
        body.classList.remove('dark-mode');
        darkModeToggle.textContent = '🌙 다크모드';
    }
}

// 다크모드 토글 함수
function toggleDarkMode() {
    body.classList.toggle('dark-mode');
    
    if (body.classList.contains('dark-mode')) {
        localStorage.setItem('darkMode', 'true');
        darkModeToggle.textContent = '☀️ 라이트모드';
    } else {
        localStorage.setItem('darkMode', 'false');
        darkModeToggle.textContent = '🌙 다크모드';
    }
}

// 버튼 클릭 이벤트
darkModeToggle.addEventListener('click', toggleDarkMode);

// 페이지 로드 시 저장된 설정 적용
loadDarkMode();

// 폰트 크기 조절 기능
const fontSmallBtn = document.getElementById('fontSmall');
const fontMediumBtn = document.getElementById('fontMedium');
const fontLargeBtn = document.getElementById('fontLarge');

// localStorage에서 폰트 크기 설정 불러오기
function loadFontSize() {
    const fontSize = localStorage.getItem('fontSize') || 'medium';
    setFontSize(fontSize);
}

// 폰트 크기 설정 함수
function setFontSize(size) {
    // 기존 클래스 제거
    body.classList.remove('font-small', 'font-medium', 'font-large');
    
    // 새 클래스 추가
    body.classList.add(`font-${size}`);
    
    // 버튼 active 상태 업데이트
    fontSmallBtn.classList.remove('active');
    fontMediumBtn.classList.remove('active');
    fontLargeBtn.classList.remove('active');
    
    if (size === 'small') {
        fontSmallBtn.classList.add('active');
    } else if (size === 'medium') {
        fontMediumBtn.classList.add('active');
    } else if (size === 'large') {
        fontLargeBtn.classList.add('active');
    }
    
    // localStorage에 저장
    localStorage.setItem('fontSize', size);
}

// 버튼 클릭 이벤트
fontSmallBtn.addEventListener('click', () => setFontSize('small'));
fontMediumBtn.addEventListener('click', () => setFontSize('medium'));
fontLargeBtn.addEventListener('click', () => setFontSize('large'));

// 페이지 로드 시 저장된 폰트 크기 설정 적용
loadFontSize();

// 일기 저장 기능
const diaryForm = document.getElementById('diaryForm');
const diaryListContainer = document.getElementById('diaryListContainer');
const diaryModal = document.getElementById('diaryModal');
const closeModal = document.getElementById('closeModal');

// localStorage에서 일기 목록 불러오기
function getDiaries() {
    const diaries = localStorage.getItem('diaries');
    return diaries ? JSON.parse(diaries) : [];
}

// localStorage에 일기 목록 저장하기
function saveDiaries(diaries) {
    localStorage.setItem('diaries', JSON.stringify(diaries));
}

// 일기 추가하기
function addDiary(title, date, content) {
    const diaries = getDiaries();
    const newDiary = {
        id: Date.now(), // 고유 ID 생성
        title: title,
        date: date,
        content: content,
        createdAt: new Date().toISOString()
    };
    diaries.unshift(newDiary); // 최신 일기를 맨 위에 추가
    saveDiaries(diaries);
    displayDiaries();
}

// 일기 목록 표시하기
function displayDiaries() {
    const diaries = getDiaries();
    diaryListContainer.innerHTML = '';

    if (diaries.length === 0) {
        diaryListContainer.innerHTML = '<div class="empty-message">저장된 일기가 없습니다. 첫 번째 일기를 작성해보세요!</div>';
        return;
    }

    diaries.forEach(diary => {
        const diaryItem = document.createElement('div');
        diaryItem.className = 'diary-item';
        diaryItem.setAttribute('data-id', diary.id);

        // 날짜 포맷팅
        const formattedDate = new Date(diary.date).toLocaleDateString('ko-KR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });

        // 내용 미리보기 (50자 제한)
        const preview = diary.content.length > 50 
            ? diary.content.substring(0, 50) + '...' 
            : diary.content;

        diaryItem.innerHTML = `
            <div class="diary-item-title">${diary.title}</div>
            <div class="diary-item-date">${formattedDate}</div>
            <div class="diary-item-preview">${preview}</div>
        `;

        // 일기 클릭 시 상세보기
        diaryItem.addEventListener('click', () => {
            showDiaryDetail(diary);
        });

        diaryListContainer.appendChild(diaryItem);
    });
}

// 일기 상세보기 모달 표시
function showDiaryDetail(diary) {
    const modalTitle = document.getElementById('modalTitle');
    const modalDate = document.getElementById('modalDate');
    const modalContent = document.getElementById('modalContent');

    modalTitle.textContent = diary.title;
    
    const formattedDate = new Date(diary.date).toLocaleDateString('ko-KR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        weekday: 'long'
    });
    modalDate.textContent = formattedDate;
    modalContent.textContent = diary.content;

    diaryModal.style.display = 'block';
}

// 모달 닫기
function closeDiaryModal() {
    diaryModal.style.display = 'none';
}

// 폼 제출 이벤트
diaryForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const title = document.getElementById('title').value;
    const date = document.getElementById('date').value;
    const content = document.getElementById('content').value;

    if (title && date && content) {
        addDiary(title, date, content);
        
        // 폼 초기화
        diaryForm.reset();
        
        // 성공 메시지 (선택사항)
        alert('일기가 저장되었습니다!');
    }
});

// 모달 닫기 이벤트
closeModal.addEventListener('click', closeDiaryModal);

// 모달 외부 클릭 시 닫기
window.addEventListener('click', (e) => {
    if (e.target === diaryModal) {
        closeDiaryModal();
    }
});

// 페이지 로드 시 일기 목록 표시
displayDiaries();

