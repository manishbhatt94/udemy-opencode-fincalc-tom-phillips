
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
We need a new page at /mortgage-repayments-calculator path and we need to build a mortgage repayments calculator feature on this page.

```
</details>
