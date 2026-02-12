# QR Redirect

A lightweight web application that dynamically redirects users based on link parameters from a Google Sheets configuration.

## Overview

QR Redirect is designed to simplify managing multiple QR codes by centralizing redirect URLs in a single Google Sheets document. Instead of creating separate QR codes for each destination, you can generate QR codes that point to this tool with a link parameter, and manage all redirects from your spreadsheet.

## Features

- **Google Sheets Integration**: Configure all redirects in a single, easy-to-edit Google Sheets document
- **Dynamic Redirects**: Redirect users based on URL query parameters
- **User-Friendly Error Messages**: Clear feedback when links aren't found or errors occur
- **Modern UI**: Clean, responsive interface with loading states
- **Zero Backend**: Pure client-side solution using PapaParse for CSV parsing

## Usage

1. Set up your Google Sheets with two columns: `Link` and `URL`
2. Publish your sheet as CSV (File → Share → Publish to web → CSV)
3. Update the `SHEET_CSV_URL` in `app.js` with your published CSV URL
4. Access the tool with a link parameter:
   ```
   https://your-domain.com/?link=home
   ```

## Example

If your Google Sheets has:
| Link | URL |
|---------|-----|
| home   | https://example.com/home |
| about   | https://example.com/about |

Then visiting `?link=home` will redirect to `https://example.com/home`

## Technologies Used

- HTML5
- Vanilla JavaScript
- PapaParse (CSV parsing)
- Google Sheets (data source)
