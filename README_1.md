# Label Lens — 원재료 분석기

긴 식품 원재료명을 사진이나 텍스트로 붙여넣으면, AI가 영양성분·알레르기·주의 화학성분을 분석해주는 프로젝트입니다.

## 📁 파일 구조

```
.
├── index.html          ← 메인 페이지 (프론트엔드)
├── api/
│   └── proxy.js        ← Claude API 중개 함수 (서버리스)
├── vercel.json         ← Vercel 배포 설정
├── .gitignore          ← Git 제외 파일
└── README.md           ← 이 파일
```

## 🚀 배포 방법 (GitHub → Vercel)

### 1단계: GitHub 저장소 만들기

```bash
git init
git add .
git commit -m "initial commit: Label Lens portfolio project"
git branch -M main
git remote add origin https://github.com/[당신의아이디]/label-lens.git
git push -u origin main
```

### 2단계: Vercel에 연동 (자동 배포)

1. https://vercel.com 접속 → 무료 계정 가입
2. "Import Git Repository" 클릭
3. 위에서 만든 GitHub 저장소 선택
4. 배포 설정 화면에서:
   - **Framework**: "Other" 선택
   - **Environment Variables** 섹션에서:
     - **Key**: `CLAUDE_API_KEY`
     - **Value**: 당신의 Claude API 키 입력 (https://console.anthropic.com)
5. "Deploy" 클릭 → 자동 배포 시작

### 3단계: 동작 확인

배포 완료 후 Vercel이 할당한 URL(예: `https://label-lens.vercel.app`)로 접속하면 끝!

## 🔧 작동 원리

1. **브라우저** → index.html에서 사용자 입력(텍스트/이미지)를 받음
2. **POST 요청** → `/api/proxy`로 입력 데이터 전송
3. **Vercel 서버** → api/proxy.js가 Claude API 호출
   - API 키는 Vercel 환경변수에만 저장 (GitHub에 올라가지 않음)
4. **Claude** → 성분 분석 결과를 JSON으로 반환
5. **브라우저** → JSON을 파싱해 표·배지 UI로 렌더링

## 💡 비유로 이해하기

**구조 변경 전**: 브라우저가 직접 Claude에 전화를 걸되, 전화기에 전화번호가 붙어 있음 (보안 위험)

**구조 변경 후**: 비서(Vercel)가 전화를 받아서 회사(Claude)에 전달함. 전화기에는 비서번호만 적혀 있음 (안전)

## ⚠️ 트러블슈팅

### "Server not configured" 에러
→ Vercel 환경변수에 `CLAUDE_API_KEY` 제대로 설정됐는지 확인 (https://vercel.com/dashboard)

### 변경사항이 적용 안 됨
→ GitHub push 후 1분 기다리면 Vercel이 자동으로 재배포함

### 로컬 테스트하려면?
→ 당신의 `.env.local` 파일 생성:
```
CLAUDE_API_KEY=sk-ant-xxxxxxxx
```
그 후 간단한 Node.js 로컬 서버 구성 필요 (별도 요청 시 지원)

---

**포트폴리오 공개 완료!** GitHub 저장소 링크를 자기소개서에 붙여넣으면 됩니다.
