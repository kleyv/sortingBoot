# Sorting Boot

Chrome Extensions to sort elements on the boot.dev UI.

```sh
git clone https://github.com/kleyv/sortingBoot.git
```


[Hello World extension](https://developer.chrome.com/docs/extensions/get-started/tutorial/hello-world#load-unpacked)
> To load an unpacked extension in developer mode:  
> 1. Go to the Extensions page by entering chrome://extensions in a new tab. (By design chrome:// URLs are not linkable.)
> - Alternatively, click the Extensions menu puzzle button and select Manage Extensions at the bottom of the menu.
> - Or, click the Chrome menu, hover over More Tools, then select Extensions.
> 2. Enable Developer Mode by clicking the toggle switch next to Developer mode.
> 3. Click the Load unpacked button and select the extension directory.



## Features
- [x] sort Search Challenges in /training/search/* by difficulty (descending)
- [x] sort Achievements in /u/* by date ascending
- [x] sort Completed Courses in /u/* by date ascending
- [x] sort Projects Completed in /u/* by date ascending
- [x] add current course name near lesson title in /lessons/*
- [x] zenButton to hide noisy elements on /leaderboard


<div style="display: flex;flex-wrap: wrap;">
  <img src="./images/searchChallengesDefault.png" alt="Search Challenges Default" width="400"/>
  <img src="./images/searchChallengesSorted.png" alt="Search Challenges Sorted" width="400"/>
<div>


## To be improved
- [ ] store zenMode status on localStorage to preserve as we travel the site
- [ ] /lessons/* has as chest timer that updates every second, consider whether it's worth it targeting it for MutationObservesr purposes
- [ ] think about handling errors as the website changes often
- [ ] remove duplicated code and find how to import modules with content_scripts