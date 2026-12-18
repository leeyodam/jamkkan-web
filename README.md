# 잠깐만 (Jamkkan) 웹사이트

잠깐만 소개, 지원, 개인정보처리방침, 이용약관을 담은 정적 사이트입니다. 빌드 과정 없이 파일을 그대로 GitHub Pages에 올리면 됩니다.

## 구성

| 파일 | 내용 |
|:--|:--|
| `index.html` | 소개 페이지 (히어로, 작동 방식, 기기 안 저장 안내) |
| `privacy.html` | 개인정보처리방침 (한국어 / English 전환, 시행일 2026-12-19) |
| `terms.html` | 이용약관 (한국어 / English 전환, 시행일 2026-12-19) |
| `support.html` | 지원 및 자주 묻는 질문 (한국어 + English summary) |
| `404.html` | 없는 주소로 들어왔을 때 보이는 페이지 |
| `styles.css` | 공통 스타일 (DESIGN.md 토큰 사용) |
| `assets/` | 앱 아이콘, 파비콘, OG 이미지, 캐릭터, 앱 스크린샷 |
| `.nojekyll` | GitHub Pages가 Jekyll 처리를 하지 않도록 하는 빈 파일 |

모든 링크는 상대 경로라서 `https://jamkkan.yodams.com/` 같은 하위 경로에서도 그대로 동작합니다.

개인정보처리방침과 이용약관은 `privacy.html?lang=en`, `terms.html?lang=en`으로 영어 화면을 바로 열 수 있습니다. 스토어 등록 정보에 개인정보처리방침 URL을 넣을 때 활용하세요.

## GitHub Pages에 게시하기

1. GitHub에서 공개 저장소를 새로 만듭니다. 예: `jamkkan-web`
2. 이 폴더의 파일을 저장소 루트에 올립니다.

   ```bash
   cd D:\DEV\Jamkkan-web
   git init
   git add .
   git commit -m "Add Jamkkan website"
   git branch -M main
   git remote add origin https://github.com/leeyodam/jamkkan-web.git
   git push -u origin main
   ```

3. 저장소의 **Settings → Pages**로 이동합니다.
4. **Build and deployment**의 Source를 **Deploy from a branch**로 고르고, Branch를 `main`, 폴더를 `/ (root)`로 선택한 뒤 저장합니다.
5. 잠시 뒤 `https://jamkkan.yodams.com/`에서 사이트를 확인할 수 있습니다.

## 사용자 도메인 연결 (선택)

`jamkkan.yodams.com`을 쓰려면 다음 순서로 진행합니다.

1. 도메인 DNS 관리 화면에서 `jamkkan` 이름으로 CNAME 레코드를 추가하고, 값은 `leeyodam.github.io`로 지정합니다.
2. 저장소의 **Settings → Pages → Custom domain**에 `jamkkan.yodams.com`을 입력하고 저장합니다. GitHub가 저장소 루트에 `CNAME` 파일을 만듭니다.
3. DNS 확인이 끝나면 **Enforce HTTPS**를 켭니다.

## 로컬에서 확인하기

```bash
cd D:\DEV\Jamkkan-web
python -m http.server 8000
```

브라우저에서 `http://localhost:8000/`을 엽니다.

## 문의

info@yodams.com
