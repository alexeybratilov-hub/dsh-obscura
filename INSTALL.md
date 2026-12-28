# Установка dsh-obscura — браузер Obscura как приоритетный для DSH

Пакет: `dsh-obscura` · версия `1.0.0` · совместимость с DSH `^0.4.0-rc.1`. Для DSH 0.4 требуется Node.js 24.22.3+ (или 26.13.1+).

## Требования

- Установленная Obscura 0.2.7+ и команда `obscura` в `PATH` (например, `scoop install obscura`; shim Scoop остаётся рабочим после обновления).

## 1. Установка из GitHub Release (рекомендуется)

1. Скачайте на странице релизов
   [`dsh-obscura-1.0.0.tgz`](https://github.com/alexeybratilov-hub/dsh-obscura/releases/latest) и файл
   `SHA256SUMS` из того же релиза.
2. Проверьте целостность архива. В PowerShell:

   ```powershell
   $file = '.\dsh-obscura-1.0.0.tgz'
   (Get-FileHash $file -Algorithm SHA256).Hash.ToLower()
   Select-String -Path .\SHA256SUMS -Pattern ([regex]::Escape('dsh-obscura-1.0.0.tgz'))
   ```

   Строка в `SHA256SUMS` должна содержать тот же SHA-256 (сравнение без учёта регистра).
   В Linux/macOS: `sha256sum -c SHA256SUMS`.
3. Установите пакет в профиль DSH (обычно `desktop`):

   ```powershell
   dsh plugin --profile desktop add .\dsh-obscura-1.0.0.tgz
   ```

   Для другого профиля замените `desktop` на его имя. Если команда `dsh` недоступна в PATH, используйте Plugin Manager в DSH (Plugins → добавить плагин → локальный путь) или `plugin_manager` `action: install_bundle` с абсолютным путём к распакованной папке/архиву.
4. Перезапустите DSH (для клиентских плагинов также обновите страницу). В Plugins или через `plugin_manager list_plugins` убедитесь, что строка плагина активна (`active`).
5. Проверьте работу:
   - Вызовите `mcp__obscura__browser_navigate` и `mcp__obscura__browser_snapshot`; в новом шаге системного промпта появится раздел `Browser priority: Obscura`.

## 2. Установка из исходников

```powershell
git clone https://github.com/alexeybratilov-hub/dsh-obscura.git
cd dsh-obscura
dsh plugin --profile desktop add .
```

Для разработки/сборки: node --check index.js; отдельных unit-тестов в репозитории нет.

## 3. Что нужно знать после установки

- Плагин поднимает MCP-сервер `obscura` по stdio и добавляет приоритет браузера в системный промпт.
- Флаг `--allow-private-network` включён намеренно: без него Obscura блокирует loopback и приватные сети, включая локальный веб-интерфейс DSH. Флаг снимает запрет для всех loopback/RFC1918/link-local адресов; если такой доступ не нужен, уберите его из `args` строки `obscura-mcp` — тогда локальный UI DSH тоже не откроется через Obscura.
- Путь к команде при необходимости меняется в `cordis.patch.yml`: `command: 'obscura'` или полный путь к исполняемому файлу.

## 4. Обновление и удаление

- **Обновление из релиза:** скачайте новый `.tgz` и `SHA256SUMS`, проверьте хеш. Если DSH не предлагает обновить пакет сам, удалите старую версию и установите новую:

  ```powershell
  dsh plugin --profile desktop remove dsh-obscura
  dsh plugin --profile desktop add .\dsh-obscura-1.0.0.tgz
  ```

  Пользовательские данные плагина при этом обычно сохраняются (см. раздел «Безопасность и данные»).
- **Обновление из git:** `git pull` в каталоге плагина, затем `dsh plugin --profile desktop add .` или перезагрузка профиля.
- **Удаление:** `dsh plugin --profile desktop remove dsh-obscura`; при необходимости удалите данные плагина вручную (см. ниже).

## 5. Безопасность и данные

- MCP работает через stdio дочернего процесса, порт не открывается; учётные данные Obscura не требуются.
- Флаг `--allow-private-network` расширяет доступ агента к локальным сетевым ресурсам — используйте осознанно.

## 6. Проверка и разработка

- Вызовите `mcp__obscura__browser_navigate` и `mcp__obscura__browser_snapshot`; в новом шаге системного промпта появится раздел `Browser priority: Obscura`.
- node --check index.js; отдельных unit-тестов в репозитории нет.

## Лицензия

MIT. См. файл [LICENSE](LICENSE) в репозитории.
