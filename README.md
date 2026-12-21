# Ibn Al Sham Careers Form

Application page for Ibn Al Sham restaurant hiring: cashier, call center / customer service, and host.
A single Arabic RTL page, gold on black, with no external libraries beyond Google Fonts.

## Important: this repo is the frontend only

What is here is the page (HTML/CSS/JS) only. The backend that receives applications, logs them to a Google Sheet and sends the confirmation email lives in the Google Apps Script project and is not included in this repo. The project is therefore not complete on its own, and the page will not submit applications without that backend.

## What's in the repo

| File | What it is |
|---|---|
| `index.html` | The whole page: header, open positions, the form, footer, and the Ibn Al Sham logo as inline SVG |
| `styles.css` | The full design |
| `script.js` | Role selection, showing fields based on the chosen role, form validation, and email typo suggestions |
| `preview.png` | Screenshot of the page |

## How the form submits

`script.js` sends the data with:

```js
google.script.run.submitApplication(payload)
```

That means the page has to run inside **Google Apps Script** (the HtmlService), not as a plain HTML file on any server.
The backend (receiving the application, logging it to a Google Sheet, sending the applicant a confirmation email) lives in the Apps Script project itself and is not part of this repo.

The live page runs at (this is the public application link that gets shared, it contains no private data):

https://script.google.com/macros/s/AKfycbwaRUCAuFIydoayKIkWx9A2QnE9Mt560IhTKsSYdd-UXLWh2V77y1FVVVG_dPCmDqUe/exec

## Running locally

Open `index.html` in a browser: the design and the validation work normally, but the submit button will not send anything because `google.script.run` does not exist outside Apps Script (it shows a message saying so).

## Deploying to Google Apps Script

1. Create a new project at [script.google.com](https://script.google.com).
2. Add an HTML file named `index` and put the contents of `index.html` in it.
3. If you keep the files separate, add `styles.html` and `script.html` with the CSS and JS, and reference them inside `index.html`:
   ```
   <style><?!= include('styles') ?></style>
   <script><?!= include('script') ?></script>
   ```
   with a helper in `Code.gs`:
   ```js
   function include(name) {
     return HtmlService.createHtmlOutputFromFile(name).getContent();
   }
   ```
   Or, more simply, put the CSS and JS inline in `index.html` inside `<style>` and `<script>`.
4. In `Code.gs`, keep the `submitApplication(data)` function that receives the form data.
5. Deploy → New deployment → Web app → Execute as: Me, Who has access: Anyone.

## Notes

- Applications are collected in a Google Sheet, and each applicant gets an automatic confirmation email.
- The form asks applicants to agree that their data is used for recruitment purposes only.
- Restaurant hotline: 15155.

---

Ibn Al Sham Restaurant - Fifth Settlement / Rehab
