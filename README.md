# 비유서버 공식 위키 (BUserver Wiki)

GitHub Pages + MkDocs Material 기반 비유서버 공식 위키 저장소입니다.

## 업데이트 방법 (v5 · 모바일 최적화)

1. 압축을 푼 뒤 **`mkdocs.yml`**, **`README.md`**, **`docs/`** 폴더를 저장소 최상단에 덮어씌웁니다.
2. 이전 버전에 있던 삭제된 파일(`docs/growth/roadmap.md`, `docs/combat/quests.md`, `docs/equipment/weapons.md`, `docs/equipment/items.md`)이 저장소에 남아 있다면 삭제해 주세요.
3. `.github/workflows/deploy.yml`에 `cancel-in-progress: false`가 적용되어 있는지 확인합니다.
4. 커밋 후 약 1분 뒤 `Actions` 탭에 초록색 체크(✔)가 뜨면 [https://bluestaion.github.io/BUserver/](https://bluestaion.github.io/BUserver/) 에 자동 반영됩니다.
