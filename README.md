# 비유서버 공식 위키 (GitHub Pages + MkDocs Material)

이 폴더는 GitHub Pages에 바로 올릴 수 있도록 구성된 비유서버 공식 위키 프로젝트입니다.

## 빠른 배포 방법 (최초 1회)

1. GitHub에서 Public 저장소(예: `biyu-wiki`)를 생성합니다.
2. 저장소 상단 `Settings` → 왼쪽 `Pages` → `Source`를 **`GitHub Actions`**로 변경합니다.
3. 압축을 푼 뒤, 폴더 안의 **`mkdocs.yml`**, **`README.md`**, **`docs/`** 폴더를 저장소 루트에 업로드합니다.
4. *(주의)* GitHub 웹의 드래그 업로드는 숨김 폴더(`.github`)를 건너뛰는 경우가 있습니다. 업로드 후 `.github/workflows/deploy.yml` 파일이 없다면 `Add file` → `Create new file`로 `.github/workflows/deploy.yml`을 직접 생성해 내용을 붙여넣어 주세요.
5. `mkdocs.yml` 상단의 `site_url`을 본인 주소(`https://본인아이디.github.io/저장소명/`)로 수정합니다.
6. 약 1분 뒤 `Actions` 탭에 초록색 체크가 뜨면 위키가 공개됩니다!

## 문서 수정 방법
- `docs/` 폴더 안의 `.md` 파일을 수정하고 저장(Commit)하면 1분 안에 사이트에 자동 반영됩니다.
- 저장소 화면에서 키보드 마침표(`.`) 키를 누르면 웹 VS Code가 열려 여러 파일을 편하게 편집할 수 있습니다.
