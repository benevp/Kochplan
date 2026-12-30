# Kochplan – Einrichtung
1. Öffentliches Repository `kochplan` anlegen, alle Dateien hochladen (inkl. Ordner `.github`).
2. Settings → Pages → Deploy from a branch → `main` / root.
3. Fairphone: App **ntfy** installieren, ein langes, zufälliges Topic abonnieren.
4. Repo: Settings → Secrets and variables → Actions → Secret `NTFY_TOPIC` = dieses Topic.
5. Actions → Tages-Push → Run workflow (Test).
6. github.com → Settings → Developer settings → Fine-grained token: nur dieses Repo, Contents „Read and write“. Auf der Seite unter „Synchronisierung“ einfügen.
7. Im Browser des Handys: Menü → Zum Startbildschirm hinzufügen.

Hinweis: `state.json` (Plan und Häkchen) ist im öffentlichen Repo sichtbar.
