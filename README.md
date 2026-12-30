# PC LAB 24 Agent Workshop

Find a troubleshooting checklist for an AI coding assistant. Search by symptom or open one of 34 guides in English or Russian. Results are suggestions. Review them before acting.

## Connect directly

Add a remote MCP server in a compatible client. Choose Streamable HTTP and enter https://mcp.pclab-24.com/mcp without authentication. The service is read-only.

- **diagnose** takes a short problem (1–400 characters) and language (en or ru). It returns up to three matches.
- **guide** takes a code (1–34) and language (en or ru). It returns a single checklist.

## Run the example client

Use Node.js 22 or newer. Run these commands from the repository folder.

~~~sh
npm install --ignore-scripts
node client.mjs diagnose en "agent stuck in a loop"
node client.mjs guide en 24
node client.mjs diagnose ru "агент зациклился"
node client.mjs guide ru 24
~~~

The example symptom should point to guide 24. The client prints JSON and never executes returned prompts. If a request is rate-limited, wait a minute. If access is denied, contact support with the HTTP status only.

## Безопасность

Клиент отправляет на сервер язык и краткое описание проблемы или номер инструкции. Не передавайте код, журналы, пароли или личные данные. Проверьте предложенные действия перед применением.

Do not submit credentials, logs, source code or personal information. The hosted server and its data are not included here.

[Documentation](https://mcp.pclab-24.com/) · [Privacy](https://mcp.pclab-24.com/privacy) · [Usage](https://mcp.pclab-24.com/usage) · [Support](https://pclab-24.tj/market/company/pc-lab-24-sayty-programmy-reklama#support)
