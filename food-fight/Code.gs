/**
 * Cafeteria Food Fight (5th grade, Ms. Tesnar) — Google Apps Script web app.
 *
 * This script ONLY shows the game. No Sheet, no scores, no names, no emails.
 * Paste this into Code.gs. Add an HTML file named  Game  and paste the game page into it.
 * Full steps: TEACHER_SETUP.md (next to this file).
 */
function doGet() {
  return HtmlService.createHtmlOutputFromFile('Game')
    .setTitle('Cafeteria Food Fight')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.DEFAULT);
}
