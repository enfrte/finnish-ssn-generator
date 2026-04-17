# Finnish SSN Generator (Chrome Extension)

A lightweight Chrome extension that generates valid Finnish personal identity codes (SSN / henkilötunnus) with one click.

Designed for testing, development, and form autofill scenarios.

---

## Features

* Generates **valid Finnish SSNs** (correct checksum, format compliant)
* Starts from a **date of birth = 18 years old (today)**
* Each click:

  * Copies SSN to clipboard
  * Increments date of birth by 1 day
* Automatically resets when age exceeds **50 years**
* Persists state using `chrome.storage.local`
* Simple UI with instant feedback

---

## Installation (Developer Mode)

1. Clone or download this repository
2. Open Chrome and go to:

   ```
   chrome://extensions/
   ```
3. Enable **Developer mode** (top right)
4. Click **Load unpacked**
5. Select the project folder

---

## Usage

1. Click the extension icon
2. Press **"Generate SSN"**
3. The SSN is:

   * Copied to clipboard
   * Displayed in the popup

---

## Technical Details

* **Manifest Version:** 3
* **Storage:** `chrome.storage.local`
* **Clipboard:** `navigator.clipboard.writeText()`
* **Language:** Vanilla JavaScript

