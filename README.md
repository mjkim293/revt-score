# REVT 어휘력검사 자동 산출기

REVT(수용·표현어휘력검사)의 백분위, 등가연령, 표준점수를 자동으로 계산하는 웹 애플리케이션입니다.

## 기능

- ✅ 아동 연령 및 점수 입력
- ✅ 백분위 자동 산출
- ✅ 등가 월령 자동 산출
- ✅ 발달 수준(-2SD~평균 이상) 자동 산출
- ✅ 결과 복사 기능

## 로컬 개발

### 설치

```bash
npm install
```

### 개발 서버 실행

```bash
npm run dev
```

브라우저에서 `http://localhost:5173`을 열어 확인하세요.

### 빌드

```bash
npm run build
```

빌드된 파일은 `dist` 폴더에 생성됩니다.

## 배포 방법

### Vercel 배포 (추천)

1. **GitHub에 프로젝트 업로드**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Vercel에 배포**
   - [Vercel](https://vercel.com)에 가입/로그인
   - "New Project" 클릭
   - GitHub 저장소 선택
   - 프로젝트 설정:
     - Framework Preset: Vite
     - Build Command: `npm run build`
     - Output Directory: `dist`
   - "Deploy" 클릭

3. **완료!** 
   - 배포가 완료되면 자동으로 URL이 생성됩니다 (예: `https://your-project.vercel.app`)
   - 연구실 멤버들에게 이 URL을 공유하세요

### Netlify 배포

1. GitHub에 프로젝트 업로드 (위와 동일)

2. [Netlify](https://www.netlify.com)에 가입/로그인

3. "Add new site" → "Import an existing project" → GitHub 저장소 선택

4. 빌드 설정:
   - Build command: `npm run build`
   - Publish directory: `dist`

5. "Deploy site" 클릭

### Cloudflare Pages 배포

1. GitHub에 프로젝트 업로드

2. [Cloudflare Pages](https://pages.cloudflare.com)에 로그인

3. "Create a project" → GitHub 저장소 선택

4. 빌드 설정:
   - Framework preset: Vite
   - Build command: `npm run build`
   - Build output directory: `dist`

5. "Save and Deploy" 클릭

## 사용 방법

1. 아동의 연령을 선택하세요
2. 수용어휘 점수를 입력하세요
3. 표현어휘 점수를 입력하세요
4. "계산하기" 버튼을 클릭하세요
5. 결과에서 백분위, 등가연령, 표준점수를 확인하고 복사할 수 있습니다

## 기술 스택

- React 18
- Vite
- Tailwind CSS
- Lucide React (아이콘)

## 라이선스

연구실 내부 사용을 위한 프로젝트입니다.
