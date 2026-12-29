# avibho.github.io

My personal website. Plain HTML, CSS and JavaScript, with nothing to install or build.

## Editing on the site

1. Open the site and add `#edit` to the address: `https://avibho.github.io/#edit`
2. Click any outlined text and type. Use the buttons to add, move, link or remove entries and sections.
3. Press **Publish to GitHub**. The first time, it asks for a GitHub token:
   - Create a fine-grained token at GitHub > Settings > Developer settings.
   - Choose **Only select repositories** and pick this one. Under permissions, set **Contents** to **Read and write**.
   - Keep the token in a password manager. The site forgets it when you close the tab. Never put it in a file here.

Anyone can open `#edit`, but only someone with your token can publish.

You can also edit offline: open `index.html` from a folder on your computer, press **Edit this site**, then **Download content.js** and replace the old file.

## Contact form

The contact section points to LinkedIn. To show a message form there instead, add a key as below.

Messages are delivered by [Web3Forms](https://web3forms.com), so your email address never appears on the site.

1. Enter your email at web3forms.com. It sends you an access key.
2. On the site, open the editor, press **Settings**, paste the key into **Contact form key**, and publish.

The key is safe to publish. It can only send messages to you.

## Files

| File | What it holds |
| --- | --- |
| `content.js` | All the words |
| `style.css` | Colors and layout |
| `art/` | Background illustrations and the Lucy film. The asteroid in the film is a NASA image (NASA/Goddard/SwRI/Johns Hopkins APL); keep that credit. |
| `portrait.jpg` | Your picture |
| `site.js`, `figures.js` | The page and the two animations |
| `gw150914.js` | LIGO data and model wave for the black hole animation, with sources |
| `shuttle.js` | The Space Shuttle that flies around the page when clicked |
| `editor.js`, `format.js` | The on-page editor |

To add a CV, upload the PDF here, then enter its name (for example `cv.pdf`) under **Settings**.

## Keeping it private, then publishing

1. Create a repository named exactly `avibho.github.io` and choose **Private**. Upload these files, including the `art` folder.
2. When ready, go to **Settings > General > Danger Zone > Change visibility** and make it public. On GitHub Free, Pages works only from public repositories.
3. Go to **Settings > Pages**, choose **Deploy from a branch**, then `main` and `/ (root)`.

Making the repository public also shows its history, so never commit anything private, such as a CV with a phone number.
