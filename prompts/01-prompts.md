
<details>
<summary>#1. Scaffold new Next.js project</summary>

```text
[prompt 1 / Build agent]:
Create a new next js project in the current directory using npx
```
</details>

---

<details>
<summary>#2. Create the landing page</summary>

```text
[prompt 1 / Build agent]:
Create a landing page in the [app/page.tsx] highlighting the features of this
site. This site is for a simple online service called "FinCalc". Specifically
this site contains 2 financial calculators, viz. a mortgage repayment calculator
and a compound interest calculator. DO NOT build the calculators just yet, just
build the landing page.
```
</details>

---

<details>
<summary>#3. Test rules by creating new /test page with pink card</summary>

```text
[prompt 1 / Build agent]:
Create a new page at /test with an example card
```
</details>

---

<details>
<summary>#4. Create new rule file with newly created /create-rule custom command</summary>

```text
[prompt 1 / Build agent]:
/create-rule ui.md ALL components in this app should use shadcn ui components. NO custom components should be created. If there is currently no suitable shadcn ui component installed in this app, check the shadcn ui registry for an appropriate component to install.
```
</details>

---

<details>
<summary>#5. Build Mortgage Repayments Calculator page</summary>

```text
[prompt 1 / Plan agent]:
We need a new page at /mortgage-repayments-calculator path and we need to build a Mortgage Repayments Calculator feature on this page. Being not too familiar with the feature myself, I ask you to think out, decide on which essential features would be necessary for a simple client side Mortgage Repayments Calculator, and present those to me. Feel free to grill me on some direction decisions if you need clarity or need to choose between alternatives (help me choosing the answers) - I can only provide really brief answers.
```
</details>

---

<details>
<summary>#6. Build Compound Interest Calculator page</summary>

```text
[prompt 1 / Plan agent]:
We need a new page at /compound-interest-calculator path and we need to build a Compound Interest Calculator feature on this page. Being not too familiar with the feature myself, I ask you to think out, decide on which essential features would be necessary for a simple client side Compound Interest Calculator which is useful for end users, and present those to me. Also, inform me about the most useful chart type(s) to use for this kind of calculator. We can leave out the charts from the current build prompt if the work is too much. Feel free to grill me on some direction decisions if you need clarity or need to choose between alternatives (help me choosing the answers) - I can only provide really brief answers.
Also, please refer to the previously implemented Mortgage Repayments Calculator page at @app/mortgage-repayments-calculator/page.tsx to ensure design and UX consistency / uniformity when planning & implementing this new Compound Interest Calculator page.
```
</details>

---

<details>
<summary>#7. Ask OpenCode to create new GitHub issue, using GitHub MCP server</summary>

```text
Create a GitHub issue to implement a Dark & Light mode theme toggle for this nextjs app.
```
</details>

---

<details>
<summary>#8. Create a security-fixer subagent which fixes ONE security issue in this project</summary>

```text
@opencode I need to create a new subagent called "security-fixer" in my current OpenCode project, which can be invoked by a primary agent, to fix a web security issue in the current web-app project, when the primary agent asks it to fix a particular security issue. I am new to OpenCode, and since its v2 has disabled the `opencode agent create` guided command, which takes in a simple description and a couple other options and generates the full markdown text (or system prompt) for the new subagent. Now in v2, this aided subagent creation doesn't seem possible. So I just wrote a simple markdown file @.opencode/agents/security-fixer.md file, which I want you to properly populate. Ask me any clarifying questions. I am new to agentic coding and OpenCode.
```
</details>

---

<details>
<summary>#9. Create a security-scanner primary agent, which finds security issues & delegates to security-fixer sub-agent.</summary>

```text
I now want you to plan on creating another OpenCode agent (a primary agent this time)
which will find security issues and invoke the security-fixer subagent. Here are the
initial thoughts on what this new primary agent should do. Create a new agent definition
markdown file in this project root directory at path `.opencode/agents/security-scanner.md`,
with proper frontmatter properties, and good markdown body for its system prompt.
Note below points:

- To be able to use this security-fixer subagent, we will create a primary agent
  called "security-scanner".
- "security-scanner" primary agent description: """This agent scans the entire project's
  codebase for any security issues. These issues are presented to the user with numbered
  IDs, and the user should be asked which issues they want fixed. Once the user has
  specified which issue(s) they want fixed, a @security-fixer subagent should be invoked
  to fix each issue."""
- This primary agent "security-scanner" must not make any code changes, instead it's only
  objective is to read the codebase, and then after asking user which issue(s) to fix,
  it's job is to delegate the actual fixing (and so the edits) to a security-fixer sub
  agent.
- This primary agent is only responsible for finding the security issues, not fixing them,
  instead, firing off a security-fixer sub-agent to delegate the fixing for an issue.
- Therefore I think the security-scanner primary agent will not need the permission to
  edit files on the file system.
```
</details>

---
