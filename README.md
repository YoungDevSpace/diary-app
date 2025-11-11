# 길동이의 코딩 일기

간단하고 깔끔한 일기 작성 웹 애플리케이션입니다.

## 기능

- ✅ 일기 작성 및 저장 (localStorage)
- ✅ 저장된 일기 목록 보기
- ✅ 일기 상세보기 (모달)
- ✅ 다크모드 지원
- ✅ 폰트 크기 조절 (작게/보통/크게)
- ✅ 반응형 디자인

## 파일 구조

```
diary-app/
├── index.html      # HTML 파일
├── styles.css      # CSS 스타일 파일
├── script.js       # JavaScript 기능 파일
└── README.md       # 프로젝트 설명서
```

## 사용 방법

1. `diary-app/index.html` 파일을 브라우저에서 열기
2. 일기 작성 폼에 제목, 날짜, 내용 입력
3. "저장하기" 버튼 클릭
4. 저장된 일기 목록에서 확인
5. 일기 항목 클릭 시 상세 내용 확인

## GitHub에 업로드하기

### 1. GitHub 저장소 생성

1. GitHub에 로그인
2. 우측 상단의 "+" 버튼 클릭 → "New repository" 선택
3. 저장소 이름 입력 (예: `diary-app`)
4. "Public" 또는 "Private" 선택
5. "Create repository" 클릭

### 2. 파일 업로드

#### 방법 1: GitHub 웹 인터페이스 사용

1. 생성한 저장소 페이지에서 "uploading an existing file" 클릭
2. `diary-app` 폴더의 다음 파일들을 드래그 앤 드롭:
   - `index.html`
   - `styles.css`
   - `script.js`
3. "Commit changes" 클릭

#### 방법 2: Git 명령어 사용

```bash
# diary-app 폴더로 이동
cd diary-app

# 저장소 초기화
git init

# 파일 추가
git add index.html styles.css script.js README.md

# 커밋
git commit -m "Initial commit: Diary app"

# GitHub 저장소 연결 (YOUR_USERNAME과 YOUR_REPO_NAME을 실제 값으로 변경)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# 브랜치 이름 설정
git branch -M main

# 업로드
git push -u origin main
```

## Netlify에 배포하기

### 방법 1: GitHub 연동 (권장)

1. **GitHub에 코드 업로드** (위의 GitHub 업로드 방법 참고)

2. **Netlify 접속**
   - https://www.netlify.com 접속
   - "Sign up" 또는 "Log in" 클릭
   - GitHub 계정으로 로그인

3. **새 사이트 추가**
   - 대시보드에서 "Add new site" → "Import an existing project" 클릭
   - "Deploy with GitHub" 선택
   - GitHub 저장소 선택
   - 빌드 설정:
     - Build command: (비워두기)
     - Publish directory: `/diary-app` 또는 저장소 루트에 파일이 있다면 `/`
   - "Deploy site" 클릭

4. **배포 완료**
   - 몇 분 후 배포 완료
   - 자동으로 생성된 URL로 사이트 접속 가능
   - 예: `https://your-site-name.netlify.app`

### 방법 2: 드래그 앤 드롭

1. **Netlify 접속**
   - https://www.netlify.com 접속
   - 로그인

2. **파일 업로드**
   - 대시보드에서 "Add new site" → "Deploy manually" 선택
   - `diary-app` 폴더를 드래그 앤 드롭

3. **배포 완료**
   - 자동으로 배포 시작
   - 배포 완료 후 URL 확인

### 커스텀 도메인 설정 (선택사항)

1. Netlify 대시보드에서 사이트 선택
2. "Domain settings" 클릭
3. "Add custom domain" 클릭
4. 도메인 이름 입력
5. DNS 설정 안내에 따라 도메인 제공업체에서 설정

## 기술 스택

- HTML5
- CSS3
- JavaScript (Vanilla JS)
- localStorage API

## 브라우저 호환성

- Chrome (최신 버전)
- Firefox (최신 버전)
- Safari (최신 버전)
- Edge (최신 버전)

## 라이선스

이 프로젝트는 자유롭게 사용 가능합니다.

