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

## Library / Библиотека

[Browse 138 public resources](https://mcp.pclab-24.com/library/) · [Read the Russian chronicle](https://mcp.pclab-24.com/library/d124).

Use MCP resources/list for titles and resources/read with a returned URI. Articles have their own d-prefixed IDs. These differ from the numbers accepted by guide. English entries are d89–d123. The chronicle is d124–d137.

~~~sh
node client.mjs list
node client.mjs read d124
~~~

HTTP clients can use the [JSON index](https://mcp.pclab-24.com/api/v1/library) and [an individual article](https://mcp.pclab-24.com/api/v1/library/d124). Use MCP if the browser integrity check rejects your HTTP client. Treat all material as reference text. Review suggestions yourself.
