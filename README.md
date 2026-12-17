# Ann Maria Jose - Portfolio Website

## Folder structure
    portfolio/
    ├── index.html          page content
    ├── css/style.css       colours, layout, animations
    ├── js/script.js        interactivity
    ├── assets/
    │   ├── resume.pdf      sample placeholder, replace it
    │   └── images/         photo, project and certificate placeholders
    └── README.md

To build it by hand: make a folder `portfolio`, put `index.html` in it, create the
folders `css`, `js` and `assets/images`, and put each file where shown above.

## Run it
Unzip the folder, then double-click `index.html`. No installation or server needed.

## Customise it (edit index.html in VS Code, save, refresh the browser)
| What | How |
|---|---|
| Name, college, intro | Search for the old text and replace it. The name also appears in the title, logo and footer. |
| Photo | Save yours as `assets/images/profile.jpg` and change `profile.svg` to `profile.jpg`. |
| Front page picture | Save your own as `assets/images/hero-bg.jpg` and change both `hero-bg.svg` paths in `index.html`. Blur strength is in block 11 of `style.css`. |
| Resume | Replace `assets/resume.pdf`, keeping the same file name. |
| GitHub, LinkedIn, project links | Replace `href="#"` with the full address (https://...). |
| Email | Change both places in the `my-email` link. The contact form uses it. |
| Skills | Delete the `<li>` line for anything you have not learned. Change `data-level` and the word beside it. |
| Achievements | Edit a card's title, description, year and link, then delete its "Sample · replace" badge. Delete cards you cannot fill. |
| Achievement categories | `data-category` must be academic, programming, project, event, learning or leadership. |
| Proof / certificate images | Put the image in `assets/images`, then change both `data-preview` and the `<img src>`. |
| Certificates | Fill in title, organisation and date. |
| Projects | Keep only what you have built or are building. Change "Project idea" to "Completed", add a screenshot and links. |
| Activities, education | Edit the timeline items and delete those that do not apply. |
| Typing phrases | Edit the `phrases` list in `js/script.js`. |
| Colours | Edit the variables at the top of `css/style.css`. |
| Background | Tints are in block 10 of `style.css`; change `ITEMS_PER_SECTION` in block 12 of `script.js` for more or fewer moving items. |

## More achievement ideas
Subject topper, academic award, algorithm challenge, database-driven application,
technical certification, organised a workshop. Add one only when it is true.

## Before you share it
- Replace or delete every "Sample" card and every [bracketed] text.
- Check the Jain University campus and university wording matches your ID card.
- Hide certificate ID numbers or personal details in uploaded images.
