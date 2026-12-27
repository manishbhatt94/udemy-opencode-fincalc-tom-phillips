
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


<details>
<summary>#5. Build Mortgage Repayments Calculator page</summary>

```text
[prompt 1 / Plan agent]:
We need a new page at /mortgage-repayments-calculator path and we need to build a Mortgage Repayments Calculator feature on this page. Being not too familiar with the feature myself, I ask you to think out, decide on which essential features would be necessary for a simple client side Mortgage Repayments Calculator, and present those to me. Feel free to grill me on some direction decisions if you need clarity or need to choose between alternatives (help me choosing the answers) - I can only provide really brief answers.
```
</details>


<details>
<summary>#6. Build Compound Interest Calculator page</summary>

```text
[prompt 1 / Plan agent]:
We need a new page at /compound-interest-calculator path and we need to build a Compound Interest Calculator feature on this page. Being not too familiar with the feature myself, I ask you to think out, decide on which essential features would be necessary for a simple client side Compound Interest Calculator which is useful for end users, and present those to me. Also, inform me about the most useful chart type(s) to use for this kind of calculator. We can leave out the charts from the current build prompt if the work is too much. Feel free to grill me on some direction decisions if you need clarity or need to choose between alternatives (help me choosing the answers) - I can only provide really brief answers.
Also, please refer to the previously implemented Mortgage Repayments Calculator page at @app/mortgage-repayments-calculator/page.tsx to ensure design and UX consistency / uniformity when planning & implementing this new Compound Interest Calculator page.
```
</details>


<details>
<summary>Ask OpenCode to create new GitHub issue, using GitHub MCP server</summary>

```text
Create a GitHub issue to implement a Dark & Light mode theme toggle for this nextjs app.
```
</details>
