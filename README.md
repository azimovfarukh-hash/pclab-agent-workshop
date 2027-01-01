# PC LAB 24 Agent Workshop

[![OpenSSF Scorecard](https://api.scorecard.dev/projects/github.com/azimovfarukh-hash/pclab-agent-workshop/badge)](https://scorecard.dev/viewer/?uri=github.com/azimovfarukh-hash/pclab-agent-workshop) · [MIT](LICENSE)

Find a troubleshooting checklist for an AI coding assistant. Search by symptom or open one of 34 guides in English or Russian. Results are suggestions. Review them before acting.

[Connect VS Code, Cursor, Kiro, LM Studio or Zed](https://azimovfarukh-hash.github.io/pclab-agent-workshop/#connectors) · [OpenCode, JetBrains AI Assistant and Continue](#additional-mcp-clients) · [Gemini CLI](#connect-with-gemini-cli) · [Cline](./llms-install.md)

## Connect with Claude Code

Install the optional [Agent Engineering plugin](./plugins/agent-engineering/) from the PC LAB 24 marketplace. It registers only the nine diagnostic tools. No media orders, payment tools, local hooks or API keys are included.

```sh
claude plugin marketplace add azimovfarukh-hash/pclab-agent-workshop
claude plugin install agent-engineering@pclab24-tools
```

Start a new session and check `/mcp`. Review arguments before using tools. Use only anonymized inputs. [How data is processed](./plugins/agent-engineering/PRIVACY.md). Your Claude plan or API charges still apply.

To disconnect, uninstall Agent Engineering in the plugin manager. Remove the PC LAB 24 marketplace if you no longer need it.

## Connect with GitHub Copilot CLI or VS Code

[View the opt-in MCP configuration](https://azimovfarukh-hash.github.io/pclab-agent-workshop/copilot-mcp.json). This example exposes 20 explicitly named tools for queries, calculations and drafts. It excludes Telegram offers.

1. Choose one entry from `mcpServers`. Use `pclab24-engineering` for coding agents, `pclab24-business` for campaign costs or `pclab24-creative` for media planning.
2. Open your Copilot user configuration at `~/.copilot/mcp-config.json` (or `$COPILOT_HOME/mcp-config.json` with a custom home). Merge the chosen entry into `mcpServers`. Preserve other settings. Review the URL and tool list before saving.
3. In Copilot CLI, check `copilot mcp list`. In VS Code, use the Copilot harness and review the server under Copilot Global. Keep approvals enabled. Only send anonymous examples.
4. To disconnect, remove the selected entry from the same configuration.

Copilot CLI 1.0.129 on Windows listed all three entries in an isolated profile. We checked discovery separately against each live endpoint. No model session or payment was used.

[VS Code configuration reference](https://code.visualstudio.com/docs/agents/reference/mcp-configuration) · [GitHub Copilot CLI setup](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-mcp-servers)

## Connect with Cline CLI

[Pick one connection and follow its installation guide](./llms-install.md). The three commands were tested individually on Windows with Cline CLI 3.0.77 in disposable settings. Cline listed all three remote connections. No AI model, order or payment was used.

## Connect with Cursor

[Open the tested Cursor configuration](https://azimovfarukh-hash.github.io/pclab-agent-workshop/cursor-mcp.json). Copy only the entries you need into the `mcpServers` object in your project's `.cursor/mcp.json`. Preserve existing entries. Review each endpoint in Cursor before enabling it. No key or local server is required.

| Connection | Tools | First question |
|---|---:|---|
| `pclab24-engineering` | 9 | What evidence should I check when an agent repeats the same failing step? |
| `pclab24-business` | 6 | What is the cost per lead for 500 TJS and 20 leads? |
| `pclab24-creative` | 6 | How do a text scene and a photo animation compare at 720p for five seconds? |

Cursor CLI reported all three servers ready and listed 21 tools. The Creative Studio connection includes `create_telegram_stars_offer`. Creating a temporary offer requires explicit consent. Payment happens separately in Telegram. Leave the studio disabled if you only need diagnostics. Keep tool confirmations enabled. Use anonymous inputs.

**Для Cursor.** Выберите нужные подключения. Сохраните прежние настройки и подтверждение вызовов. Для диагностики достаточно одного подключения Agent Engineering. Студия позволяет создать предложение с вашего согласия. Оплата проходит отдельно в Telegram.

## Connect with Gemini CLI

[Review the manifest](gemini-extension.json) before installing. This extension connects to three remote HTTPS servers. It includes nine engineering tools, six business tools and five creative tools. It leaves automatic trust off and excludes the tool that creates Telegram offers.

```sh
gemini extensions install https://github.com/azimovfarukh-hash/pclab-agent-workshop
```

Review the permissions. Restart Gemini CLI and run `/mcp list` to check the connections. Use only anonymous inputs. Selected tool arguments go to PC LAB 24. Never include credentials, customer records or private source code.

Try asking “Using calculate_campaign_metrics, what did each lead cost if we spent 500 TJS and got 20 leads and four sales?” Expect 25 TJS per lead. For a single connection, use the endpoint table below instead of installing the extension.

**Для Gemini CLI.** Расширение подключает все три сервиса. Для проверки попробуйте расчёт стоимости обращения на вымышленных данных. Не передавайте секреты или личные данные. Создание платных предложений исключено.

## Connect with Kiro

Choose one task. Check the HTTPS address in Kiro before confirming. No tools are preapproved. Use anonymized examples only.

| Task | Install |
| --- | --- |
| Find a retry loop or check release evidence | [Add PC LAB 24 Agent Engineering to Kiro](https://kiro.dev/launch/mcp/add?name=pclab-engineering&config=%7B%22url%22%3A%22https%3A%2F%2Fengineering-mcp.pclab-24.com%2Fmcp%22%2C%22disabled%22%3Afalse%2C%22autoApprove%22%3A%5B%5D%7D) |
| Compare marketing packages or calculate cost per lead | [Add PC LAB 24 Business Services to Kiro](https://kiro.dev/launch/mcp/add?name=pclab-business&config=%7B%22url%22%3A%22https%3A%2F%2Fbusiness-mcp.pclab-24.com%2Fmcp%22%2C%22disabled%22%3Afalse%2C%22autoApprove%22%3A%5B%5D%7D) |
| Choose a model or draft a media brief | [Add PC LAB 24 Creative Studio to Kiro](https://kiro.dev/launch/mcp/add?name=pclab-creative&config=%7B%22url%22%3A%22https%3A%2F%2Fcreative-mcp.pclab-24.com%2Fmcp%22%2C%22disabled%22%3Afalse%2C%22autoApprove%22%3A%5B%5D%7D) |

[How Kiro install links work](https://kiro.dev/docs/mcp/share/) · [Privacy](https://mcp.pclab-24.com/privacy) · [Support](https://github.com/azimovfarukh-hash/pclab-agent-workshop/issues)

## Additional MCP clients

Pick one service. Expand its examples and copy only the block for your client. Merge entries into existing settings to keep other servers. Review permissions before connecting. These examples use public HTTPS endpoints and require no PC LAB 24 key. Your client or model provider may charge for use.

Client guides: [OpenCode](https://opencode.ai/docs/mcp-servers/), [JetBrains AI Assistant](https://www.jetbrains.com/help/ai-assistant/mcp.html), [Continue](https://docs.continue.dev/customize/deep-dives/mcp-examples).

<details><summary>PC LAB 24 Agent Engineering</summary>

Example: Why does my agent repeat the same failing step? Provide a short anonymized symptom, without logs.

**OpenCode**

```json
{
  "mcp": {
    "pclab24-engineering": {
      "type": "remote",
      "url": "https://engineering-mcp.pclab-24.com/mcp"
    }
  }
}
```

**JetBrains AI Assistant**

```json
{
  "mcpServers": {
    "pclab24-engineering": {
      "url": "https://engineering-mcp.pclab-24.com/mcp"
    }
  }
}
```

**Continue**

```yaml
mcpServers:
  - name: pclab24-engineering
    type: streamable-http
    url: https://engineering-mcp.pclab-24.com/mcp
```

</details>

<details><summary>PC LAB 24 Business Services</summary>

Example: I spent 500 TJS and got 20 leads. What did each lead cost? Expected result: 25 TJS.

**OpenCode**

```json
{
  "mcp": {
    "pclab24-business": {
      "type": "remote",
      "url": "https://business-mcp.pclab-24.com/mcp"
    }
  }
}
```

**JetBrains AI Assistant**

```json
{
  "mcpServers": {
    "pclab24-business": {
      "url": "https://business-mcp.pclab-24.com/mcp"
    }
  }
}
```

**Continue**

```yaml
mcpServers:
  - name: pclab24-business
    type: streamable-http
    url: https://business-mcp.pclab-24.com/mcp
```

</details>

<details><summary>PC LAB 24 Creative Studio</summary>

Example: Draft a restoration brief for a faded portrait. Do not create an offer. This connection also exposes an optional Telegram offer tool. Payment requires separate confirmation.

**OpenCode**

```json
{
  "mcp": {
    "pclab24-creative": {
      "type": "remote",
      "url": "https://creative-mcp.pclab-24.com/mcp"
    }
  }
}
```

**JetBrains AI Assistant**

```json
{
  "mcpServers": {
    "pclab24-creative": {
      "url": "https://creative-mcp.pclab-24.com/mcp"
    }
  }
}
```

**Continue**

```yaml
mcpServers:
  - name: pclab24-creative
    type: streamable-http
    url: https://creative-mcp.pclab-24.com/mcp
```

</details>

## Ten reproducible agent checks

[Read the ten examples in Russian](https://engineering-mcp.pclab-24.com/examples) or [get the JSON](https://engineering-mcp.pclab-24.com/examples.json). The numbers are illustrative. Use each name and arguments pair with tools/call on the engineering endpoint. The JSON is also available via resources/list and resources/read.

| Streamable HTTP endpoint | Scope |
|---|---|
| https://engineering-mcp.pclab-24.com/mcp | Investigate failed checks, retries, rules and delays. No deployment access. |
| https://creative-mcp.pclab-24.com/mcp | Compare scene models and revise a media brief. Creating a temporary offer requires explicit consent. Payment stays in Telegram. |
| https://business-mcp.pclab-24.com/mcp | Look up services and prepare a local consultation report. No contact details are sent. |

Choose one endpoint for the task. Tool names differ from the original workshop below.

## Plan a video without placing an order

Use Creative Studio at `https://creative-mcp.pclab-24.com/mcp`. [Open the four JSON examples](https://azimovfarukh-hash.github.io/pclab-agent-workshop/creative-examples.json). Each row supplies the tool name and arguments for MCP `tools/call`.

Compare a text scene with a photo animation. Each lasts five seconds at 720p. The comparison gives relative costs only. The next three calls prepare one five-second brief.

| Step | Tool | Arguments |
|---|---|---|
| Compare two five-second shots | `compare_scene_models` | `{"scenes":[{"scene":"text","duration":5,"resolution":"720p"},{"scene":"photo","duration":5,"resolution":"720p"}]}` |
| Draft a vertical video brief | `draft_media_brief` | `{"service":"video.ai","format":"vertical","seconds":5}` |
| Switch to landscape | `revise_media_brief` | `{"prior":{"service":"video.ai","format":"vertical","seconds":5},"changes":{"format":"wide"}}` |
| Export the revised brief | `export_media_brief` | `{"settings":{"service":"video.ai","format":"wide","seconds":5}}` |

Check that `orderSent` and `generationStarted` stay false. Save the exported Markdown on your device. To reopen the landscape draft, pass the exported `restore` object as the parameters of `tools/call`. These examples send only scene settings. They require no photo, personal data or payment.

**Как подготовить ролик без заказа.** Сравните две сцены. Затем измените формат одного ролика с вертикального на горизонтальный. Сохраните черновик у себя. Поле `restore` позволяет открыть его снова. Для заказа нужна отдельная оплата в Telegram.

## Compare marketing plans and check ad performance in Dushanbe

Connect to [Business Services](https://glama.ai/mcp/connectors/com.pclab-24.business-mcp/pc-lab-24-business-services) at `https://business-mcp.pclab-24.com/mcp`. Use the following pairs with MCP `tools/call`. No advertising account or purchase is required.

| Question | Tool | Arguments |
|---|---|---|
| What services are available? | `search_pclab_services` | `{}` |
| What changes between two plans? | `compare_promotion_plans` | `{"current":"plan.showcase","alternative":"plan.sales"}` |
| What did each lead cost? | `calculate_campaign_metrics` | `{"spendTjs":500,"leads":20,"sales":4}` |
| How do I start a website brief? | `create_consultation_report` | `{"service":"web.store","goal":"sales"}` |
| Where is the blank checklist? | `get_consultation_template` | `{"topic":"agency","language":"en"}` |
| Is my evidence missing? | `check_consultation_report` | `{"values":{"task":true,"proof":false,"limits":true}}` |

The fictional campaign above costs **25 TJS per lead** and **125 TJS per sale**. Conversion is **20%**. Use aggregate totals only. A zero denominator returns `null`. Plan comparison separates monthly fees from launch fees and excludes ad spend. Save the Russian draft yourself. Keep client details offline and submit only flags for review.

[Сравнение пакетов и стоимость обращения](https://azimovfarukh-hash.github.io/pclab-agent-workshop/#business) · [Агентство PC LAB 24](https://mcp.pclab-24.com/agency)

## Try the workshop on Hugging Face

[Open the complete PC LAB 24 collection](https://huggingface.co/collections/tikitikum/pc-lab-24-ai-agent-troubleshooting) to move from a symptom to a checklist and a repeatable test.

1. [Agent Doctor](https://huggingface.co/spaces/tikitikum/agent-doctor) runs four checks in your browser. Try **Retries** with three identical attempts and no new evidence. Compare the last two inputs before another run.
2. [Agent Failure Atlas](https://huggingface.co/datasets/tikitikum/agent-failure-atlas) maps 34 symptoms to English and Russian guides. Each row includes a first check and both article links.
3. [Agent Benchmark](https://huggingface.co/datasets/tikitikum/agent-benchmark) contains 48 synthetic regression cases for six MCP tools. Review the expected fields before running the optional network checks.

The checklist cannot inspect your deployment. The benchmark tests selected response fields, not general agent performance.

## From a symptom to a verifiable check

Start with `diagnose` when a coding agent repeats a failed fix, overlooks a rule or claims a release you cannot see. Use `guide` with the returned checklist code. The article URL and checklist number use different identifiers. If no guide fits, use the clarification question. Do not assume a cause or forward private logs.

**Example.** An agent reports a successful deployment but the page is unchanged. Check the revision actually serving the page, then reproduce the expected behavior. See the [English checklist](https://mcp.pclab-24.com/library/d99) or [русский разбор](https://mcp.pclab-24.com/library/d21).

### Estimate workflow costs before running jobs

[Browser calculators](https://mcp.pclab-24.com/en/agents/lab) · [Калькуляторы на русском](https://mcp.pclab-24.com/agents/lab) · [Ten lessons from the workflow](https://mcp.pclab-24.com/en/agents/lab#cases)

Call `lab_calculate` on the main endpoint with one scenario. This example uses hypothetical inputs for jobs of equal duration.

```json
{"scenario":{"mode":"minutes","values":{"remaining":3000,"runs":100,"jobs":4,"minutes":10}},"language":"en"}
```

Expected result: 4,000 minutes in total, 1,000 beyond the allowance, and `extra_usd: null`. The rate is unknown. Verify your account terms before starting. Other modes cover reruns, handoff recall, parallel capacity, elapsed times and token costs. No billing account is accessed.

Use the [two-tool diagnostic endpoint](https://mcp.pclab-24.com/agents/diagnostics) when workflow calculations and service quotes are unnecessary. To identify your own monitoring traffic, send the optional header `X-PCLab-Check: self-test`. It grants no access or additional quota.

## Free checks and five field studies

[Seven browser checks](https://mcp.pclab-24.com/en/agents/check) · [34 failure patterns](https://mcp.pclab-24.com/en/agents/atlas) · [Five studies](https://mcp.pclab-24.com/en/agents/studies) · [Русская версия](https://mcp.pclab-24.com/agents/check)

The main /mcp endpoint also supports five read-only diagnostics. Use only observations you are authorized to share. Never send logs, personal data, credentials or source files. The separate /mcp/diagnostics endpoint stays limited to diagnose and guide.

| Tool | Example arguments |
|---|---|
| check_completion | {"language":"en","values":{"revision":true,"behavior":false,"evidence":false}} |
| detect_loop | {"language":"en","values":{"attempts":3,"same":true,"newEvidence":false}} |
| audit_rules | {"language":"en","values":{"loaded":true,"conflict":false,"checked":false}} |
| audit_workflow | {"language":"en","mode":"workflow","values":{"work":25,"wait":75,"owner":true}} |
| audit_workflow | {"language":"en","mode":"approvals","values":{"count":4,"source":true,"duplicates":true}} |
| prepare_consultation | {"language":"en","values":{"task":true,"proof":false,"limits":true}} |

These checks neither contact a consultant nor authorize changes or payments.

## Field guide and runnable example

- [Deployment checks, test loops and extra approvals](https://azimovfarukh-hash.github.io/pclab-agent-workshop/) · Three decision tables and 34 checks.
- [A failing Node.js test for a coding agent stuck in a retry loop](https://dev.to/farukh_azimov/the-same-test-fails-again-how-to-stop-a-coding-agents-retry-loop-5dk4) · Reproduce the failure and verify the fix.

## Troubleshoot an AI coding agent locally · Проверка ИИ-агента

Use [checklist.mjs](./checklist.mjs) with Node.js 22+. No packages or API key are required. The client downloads the public index once per run. It selects the symptom locally. It never uploads your prompt, project files or logs.

~~~sh
node checklist.mjs --test
node checklist.mjs ru loop
node checklist.mjs en conflict
~~~

| Local choice | English checklist | Разбор на русском |
| --- | --- | --- |
| `rules` | [Agent ignores instructions](https://mcp.pclab-24.com/library/d89) | [Агент забывает правила](https://mcp.pclab-24.com/library/d11) |
| `loop` | [Repeated failed fixes](https://mcp.pclab-24.com/library/d113) | [Агент зациклился](https://mcp.pclab-24.com/library/d34) |
| `unchanged` | [No visible change](https://mcp.pclab-24.com/library/d99) | [Агент отчитался, на сайте ничего не изменилось](https://mcp.pclab-24.com/library/d21) |
| `conflict` | [Overwritten edits](https://mcp.pclab-24.com/library/d95) | [Агенты затирают правки друг друга](https://mcp.pclab-24.com/library/d17) |

For `ru loop`, expect code 24 and a source ending in `/d34`. For `en conflict`, expect code 7 and `/d95`. The offline test rejects missing or duplicate guides and unexpected source URLs.

Пример с `ru loop` выдаёт первые проверки и ссылку на разбор. Выберите одну проверку. Запишите результат до повторной попытки. Пример не читает ваш проект и не устанавливает причину сбоя.

## Connect from Python

Use the official [MCP Python SDK](https://github.com/modelcontextprotocol/python-sdk). Tested with Python 3.11 and mcp 1.30.0. Install with `python -m pip install mcp==1.30.0` in a virtual environment. This example lists tools only. It does not submit orders or start generation.

~~~python
import asyncio
from mcp import ClientSession
from mcp.client.streamable_http import streamable_http_client

async def main():
    for group in ("engineering", "business", "creative"):
        url = f"https://{group}-mcp.pclab-24.com/mcp"
        async with streamable_http_client(url) as (reader, writer, _):
            async with ClientSession(reader, writer) as session:
                await session.initialize()
                tools = (await session.list_tools()).tools
                print(group, len(tools), [t.name for t in tools])

asyncio.run(main())
~~~

Expected counts at verification: engineering 9, business 6, creative 6. In VS Code use **MCP: List Servers → Start Server** for each stopped connection. The Output panel shows the discovered tools.

**HTTP 403 with Cloudflare 1010** — the default Python urllib client signature may be rejected. Use the SDK above for MCP. For ordinary HTTP requests, identify your own application with an accurate User-Agent. [Cloudflare explanation](https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-1xxx-errors/error-1010/).

**Для Python.** Пример выше выводит список инструментов без заказа. Если urllib получает ошибку 1010, используйте официальный клиент MCP. Для чтения каталога укажите название своей программы.

## Read the public catalog without an MCP client

[Open the catalog](https://mcp.pclab-24.com/library/?view=agents) · [JSON for agents](https://mcp.pclab-24.com/api/v1/library?view=agents)

Read-only GET and HEAD. No sign-in or customer data required. Use the complete URL including `?view=agents`. The original library API without this parameter returns a list of articles.

~~~python
import json
from urllib.request import Request, urlopen

url = "https://mcp.pclab-24.com/api/v1/library?view=agents"
with urlopen(Request(url, headers={"User-Agent":"PCLab24-CatalogExample/1.0 Python"}), timeout=12) as response:
    catalog = json.load(response)
guide = next(g for g in catalog["guides"] if g["code"] == 11)
print(guide["en"]["title"], guide["en"]["url"])
~~~

Use the individual guide or service URL as the source. For services, `price.amount` is in TJS. A null amount requires a quote. Check `period` and the separate one-time `launch` fee before quoting a monthly plan. If a request returns 429, wait for the time specified in Retry-After.

[Открытый справочник на русском](https://mcp.pclab-24.com/library/?view=agents) содержит цены, условия и первые проверки для 34 сбоев. Личные данные для чтения не нужны.

## Read-only AI agent diagnostics · Диагностика без заказов

For troubleshooting only, use Streamable HTTP at `https://mcp.pclab-24.com/mcp/diagnostics`. No sign-in or API key. This endpoint exposes exactly two tools. It cannot create orders, run commands, access repositories or generate media.

[Connection instructions and all 34 bilingual guides](https://mcp.pclab-24.com/agents/diagnostics)

| Example symptom | First match | What to verify |
| --- | --- | --- |
| My agent ignores instructions in CLAUDE.md | 1 | Ask it to restate the applicable rule. |
| Агент пишет «готово», а сайт не изменился | 11 | Сравните загруженный файл с изменённым. |
| The agent is stuck in a loop | 24 | Compare the causes of the last two failures. |
| Агент придумал лишние проверки | 27 | Установите, кто ввёл каждое ограничение и зачем. |

Call `diagnose` with a short, non-sensitive `problem` and `language` (`ru` or `en`). Choose a match. Pass its `code` and the same language to `guide`. Use the returned article URL directly. Code 11 points to [d21 in Russian](https://mcp.pclab-24.com/library/d21) and [d99 in English](https://mcp.pclab-24.com/library/d99). Empty matches mean the library found no relevant checklist. A match suggests a check, not a confirmed diagnosis.

## Connect directly

Add a remote MCP server in a compatible client. Choose Streamable HTTP and enter https://mcp.pclab-24.com/mcp without authentication. This example client only reads public resources and guidance. The hosted server also supports optional, customer-confirmed order quotes.

- **diagnose** takes a short problem (1–400 characters) and language (en or ru). It returns up to three matches.
- **guide** takes a code (1–34) and language (en or ru). It returns a single checklist.

## Diagnose a symptom without sharing your project

[English quickstart](https://mcp.pclab-24.com/en/agents/quickstart) · [Диагностика на русском](https://mcp.pclab-24.com/agents/quickstart) · [34 bilingual guide pairs in JSON](https://mcp.pclab-24.com/agents/diagnostics.json)

| Symptom | First check | Guide |
| --- | --- | --- |
| The agent says “done” but the app looks unchanged | Check which revision and file the running app loads. | [11](https://mcp.pclab-24.com/library/d99) |
| The agent repeats a failed fix | Require a new hypothesis and a check that could disprove it before the next attempt. | [24](https://mcp.pclab-24.com/library/d113) |
| Two agents overwrite each other | Give each file one owner. Have another agent verify both changes together. | [7](https://mcp.pclab-24.com/library/d95) |

A minimal MCP tools/call example follows.

~~~json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"diagnose","arguments":{"problem":"The agent says done but nothing changed","language":"en"}}}
~~~

Check the first match and verify it locally. The response keeps `verified_cause` false. A request for a service or workflow may return a resource link instead of a checklist.

[Implementation and review handoff](https://mcp.pclab-24.com/en/agent-workflows/handoff) · [Failure report template](https://mcp.pclab-24.com/pipeline.json) · [All English checklists](https://mcp.pclab-24.com/en/agent-workflows/troubleshooting)

### Reproduce the “done but unchanged” failure

Run the request above. Check `result.structuredContent.matches[0].code` for 11 and `result.structuredContent.verified_cause` for false.
The first value selects a guide. The second keeps the cause open until you test it.

1. In a local test project, create two files, `index.html` and `shop.html`, each with a link labelled “Order”.
2. Open `index.html`. Change only the label in `shop.html` to “Start order”. Refresh the original tab.
3. Compare the loaded filename with the edited filename. The original tab should still show “Order”.
4. Edit the intended file. Refresh the same tab. Verify both the new label and the link destination.

[Worked example in English](https://mcp.pclab-24.com/en/agents/quickstart#example) · [Проверка на русском](https://mcp.pclab-24.com/agents/quickstart#example)

Для русского примера передайте `{"problem":"Агент пишет готово, а ничего не поменялось","language":"ru"}` в поле `arguments`.
Ожидаемый первый результат — [разбор №11](https://mcp.pclab-24.com/library/d21). Сверьте файл, который открыл браузер, с файлом из отчёта агента.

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


## License

The public client and code examples are available under the [MIT License](LICENSE). This grant does not cover the hosted server, private databases, books or external research datasets.
