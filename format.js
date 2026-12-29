/* Writes the site's content back out as the text of content.js. Used by the editor. */
window.siteFile = site => `/* All the words on the website. The easiest way to change them is on the site
   itself: add #edit to the address. You can also edit this file by hand: change
   the words between the quote marks and keep the quotes and commas. */
const SITE = ${JSON.stringify(site, null, 2).replace(/^(\s*)"([A-Za-z]\w*)":/gm, "$1$2:")};
`;
