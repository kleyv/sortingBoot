// /TRAINING

function addDifficultyLevelToChallenges() {
    const difficultyBadges = Array.from(document.querySelectorAll('img')).filter(img => img.src.startsWith('https://www.boot.dev/_nuxt/difficulty_')).forEach(img => {
        // check if img nextSibling is a <b> with class 'challenge-difficulty-level-number'
        const b = img.nextElementSibling;
        if (!b || b.tagName != 'B' || !b.classList.contains('challenge-difficulty-level-number')) {
            const challengeDifficultyLevel = parseInt(img.alt.split(' ')[1]);
            const b = document.createElement('b');
            b.className = 'challenge-difficulty-level-number';
            b.innerText = challengeDifficultyLevel;
            img.parentElement.classList.add('flex', 'gap-2');
            img.after(b);
        }
    });

}

// SEARCH CHALLENGES
function sortSearchChallenges(){
    const searchResults = Array.from(document.querySelector('h1').parentElement.nextElementSibling.nextElementSibling.querySelectorAll('a'));

    if (searchResults.length === 0) {
        console.log('No search challenges found');
    } else {
        const resultsDiv = searchResults[0].parentElement;
        const searchResultsSorted = searchResults.sort((a,b)=>{
            const challengeADifficultyLevel = parseInt(a.querySelectorAll('img')[1].alt.split(' ')[1]);
            const challengeBDifficultyLevel = parseInt(b.querySelectorAll('img')[1].alt.split(' ')[1]);
            return challengeBDifficultyLevel - challengeADifficultyLevel;
        });
        searchResultsSorted.forEach(el => resultsDiv.appendChild(el));
    }
}

// PROFILE
// Achivements
function sortAchievements() {
    const sectionHeading = Array.from(document.querySelectorAll('h2')).find(el => el.textContent.toLowerCase().includes('achievements'));
    const achievementsSorted = Array.from(sectionHeading.nextElementSibling.children).sort((a,b) => {
        const dateA = new Date(a.querySelector('time').textContent);
        const dateB = new Date(b.querySelector('time').textContent);
        return dateA - dateB;
    });
    achievementsSorted.forEach(achievement => sectionHeading.nextElementSibling.appendChild(achievement));
}

// Completed Courses
function sortCompletedCourses() {
    const sectionHeading = Array.from(document.querySelectorAll('h2')).find(el => el.textContent.toLowerCase().includes('courses completed'));
    const coursesSorted = Array.from(sectionHeading.nextElementSibling.children).sort((a,b) => {
        const dateA = new Date(a.querySelector('time').textContent);
        const dateB = new Date(b.querySelector('time').textContent);
        return dateA - dateB;
    });
    coursesSorted.forEach(course => sectionHeading.nextElementSibling.appendChild(course));
}

// Projects Completed
function sortProjectsCompleted() {
    const sectionHeading = Array.from(document.querySelectorAll('h2')).find(el => el.textContent.toLowerCase().includes('projects completed'));
    const projectsSorted = Array.from(sectionHeading.nextElementSibling.children).sort((a,b) => {
        const dateA = new Date(a.querySelector('p').textContent);
        const dateB = new Date(b.querySelector('p').textContent);
        return dateA - dateB;
    });
    projectsSorted.forEach(project => sectionHeading.nextElementSibling.appendChild(project));
}


// LESSONS
function findOrAddCopySection(){
    const h1 = document.querySelector('h1');
    let lessonsHeaderSection = document.getElementById('lessonsHeaderSection');
    if (!lessonsHeaderSection){
        lessonsHeaderSection = document.createElement('div');
        lessonsHeaderSection.id = 'lessonsHeaderSection';
        lessonsHeaderSection.className = 'flex flex items-center gap-1 pb-4';
        h1.insertAdjacentElement('beforebegin', lessonsHeaderSection);
    }

    return lessonsHeaderSection;
}
function addCourseNameToDOM() {
    const courseName = document.title.split('|')[0].split(':')[0].trim();
    let h2 = document.querySelector('h2#course-title');
    if (!h2) {
        h2 = document.createElement('h2');
        h2.id = 'course-title';
        h2.innerText = courseName;
        const h1 = document.querySelector('h1');
        h1.before(h2);
    }
}

async function waitForSpanWithText(regex, timeout = 5000) {
    const startTime = Date.now();
    return new Promise((resolve, reject) => {
        const interval = setInterval(() => {
            const span = [...document.querySelectorAll('span')].find(span => span.textContent.match(regex));
            if (span) {
                clearInterval(interval);
                resolve(span);
            } else if (Date.now() - startTime > timeout) {
                clearInterval(interval);
                reject(new Error('Timeout waiting for span with text'));
            }
        }, 100);
    });
}
function addCopyLessonLinkButton(){
    let copyLinkB = document.getElementById('copyLessonLinkButton');
    if (!copyLinkB){
        const copyLinkBHTML = `
        <div id="copyLessonLinkButtonSection" class="flex flex-col items-center gap-4 p-4">
        <button id="copyLessonLinkButton"  class="border-gray-500 text-gray-500 hover:border-yellow-500 hover:text-yellow-500 cursor-pointer rounded-full border px-2.5 py-1 text-lg disabled:cursor-not-allowed"><!--[--> Copy Lesson Link<!--]--></button>
        </div>`;

        const lessonsHeaderSection = findOrAddCopySection();
        lessonsHeaderSection.insertAdjacentHTML('beforeend', copyLinkBHTML);
        copyLinkB = document.getElementById('copyLessonLinkButton');
        
        // course title: Learn Memory Management in C
        const courseTitle = document.querySelector('h2#course-title');
        // these span are slow to appear so we need to wait for them
        const lessonTextPromise = waitForSpanWithText(/L\d+:/g);
        const chapterTextPromise = waitForSpanWithText(/CH\d+:/g);

        async function writeClipboardText(text) {
            try {
                await navigator.clipboard.writeText(text);
            } catch (error) {
                console.error(error.message);
            }
        }
        copyLinkB.addEventListener("click", async () => {
            copyLinkB.innerText = 'Lesson link copied to clipboard';
            copyLinkB.disabled = true;

            // find lesson text: L1: Welcome to Memory Management
            const lessonText = await lessonTextPromise;
            // find chapter text: CH1: C Basics
            const chapterText = await chapterTextPromise;
            // get url: https://www.boot.dev/lessons/44a4421c-cc49-4472-bbad-a14f81f860b4
            const url = window.location.href;
            // final text: [Learn Memory Management in C > CH1: C Basics > L1: Welcome to Memory Management](https://www.boot.dev/lessons/44a4421c-cc49-4472-bbad-a14f81f860b4)
            const finalText = `[${courseTitle.textContent.trim()} > ${chapterText.textContent.trim()} > ${lessonText.textContent.trim()}](${url})`;

            setTimeout(() => {
                copyLinkB.innerText = 'Copy Lesson Link';
                copyLinkB.disabled = false;
            }, 2000);
            writeClipboardText(finalText)
        });
    }
}

function addCopyCodeButton(){

    const sourceFiles = Array.from(document.querySelectorAll('[data-language]'));
    if (sourceFiles.length < 1) return;

    let copyCodeB = document.getElementById('copyCodeButton');
    if (!copyCodeB){
        const copyCodeBHTML = `
        <div id="copyCodeButtonSection" class="flex flex-col items-center gap-4 p-4">
        <button id="copyCodeButton"  class="border-gray-500 text-gray-500 hover:border-yellow-500 hover:text-yellow-500 cursor-pointer rounded-full border px-2.5 py-1 text-lg disabled:cursor-not-allowed"><!--[--> Copy Code<!--]--></button>
        </div>`;

        const lessonsHeaderSection = findOrAddCopySection();
        lessonsHeaderSection.insertAdjacentHTML('beforeend', copyCodeBHTML);
        copyCodeB = document.getElementById('copyCodeButton');
    }
    
    async function writeClipboardText(text) {
        try {
            await navigator.clipboard.writeText(text);
        } catch (error) {
            console.error(error.message);
        }
    }
    copyCodeB.addEventListener("click", () => {
        copyCodeB.innerText = 'Code copied to clipboard';
        copyCodeB.disabled = true;

        const fileNames = Array.from(document.querySelectorAll('ul[role="tablist"] li')).map(el => el.textContent.trim());
        const contentList = [];
        for (let i = 0; i < fileNames.length; i++) {
            let fileName = fileNames[i];
            let fileContent = Array.from(sourceFiles[i].children).map( line => line.textContent).join('\n');
            // debugger;
            contentList.push({fileName, fileContent});
        }
        const sourceFilesContent = contentList.map(file => `// File: ${file.fileName}\n${file.fileContent}`).join('\n\n');

        setTimeout(() => {
            copyCodeB.innerText = 'Copy Code';
            copyCodeB.disabled = false;
        }, 2000);
        writeClipboardText(sourceFilesContent)
    });
}

// LEADERBOARD
function updateDOMForZenMode(zenActive) {
    if (!zenActive || zenActive === 'false') {
        // hide unnecessary elements
        // hide global stats
        document.querySelector('h1').parentElement.nextElementSibling.nextElementSibling.style.display = 'none';
        document.querySelector('h1').parentElement.nextElementSibling.nextElementSibling.nextElementSibling.style.display = 'none';

        // hide scrolling updates
        document.querySelector('.max-h-full.overflow-hidden').parentElement.style.display = 'none';

        // hide top daliy learners twice
        Array.from(document.querySelectorAll('h2')).find(h2 => h2.textContent.toLowerCase().includes('global leaderboards')).nextElementSibling.style.display = 'none';
        Array.from(document.querySelectorAll('h2')).find(h2 => h2.textContent.toLowerCase().includes('global leaderboards')).nextElementSibling.nextElementSibling.style.display = 'none';

        // hide recent archmages
        Array.from(document.querySelectorAll('h3')).find(h3 => h3.textContent.toLowerCase().includes('recent archmages')).parentElement.parentElement.style.display = 'none';
    } else {
        // show revert style display of unnecessary elements
        document.querySelector('h1').parentElement.nextElementSibling.nextElementSibling.style.display = '';
        document.querySelector('.max-h-full.overflow-hidden').parentElement.style.display = '';
        Array.from(document.querySelectorAll('h2')).find(h2 => h2.textContent.toLowerCase().includes('global leaderboards')).nextElementSibling.style.display = '';
        Array.from(document.querySelectorAll('h2')).find(h2 => h2.textContent.toLowerCase().includes('global leaderboards')).nextElementSibling.nextElementSibling.style.display = '';
        Array.from(document.querySelectorAll('h3')).find(h3 => h3.textContent.toLowerCase().includes('recent archmages')).parentElement.parentElement.style.display = ''; 
    }
}
function toggleZenMode() {
    observer.disconnect();
    
    // Initial load: Get current value from storage and update DOM
    chrome.storage.local.get(['zenActive'], (result) => {
        const zenActive = result.zenActive === undefined ? 'false' : result.zenActive;
        updateDOMForZenMode(zenActive);
    });

    let zenButtonSection = document.getElementById('toggleZenModeButtonSection');
    if (!zenButtonSection) {
        // add zen mode button
        zenButtonSection = `
        <div id="toggleZenModeButtonSection" class="flex flex-col items-center gap-4 p-4">
        <button id="toggleZenModeButton"  class="border-gray-500 text-gray-500 hover:border-yellow-500 hover:text-yellow-500 cursor-pointer rounded-full border px-2.5 py-1 text-xs disabled:cursor-not-allowed"><!--[--> Toggle Zen Mode<!--]--></button>
        </div>`;
        const h1Section = document.querySelector('h1').parentElement;
        h1Section.insertAdjacentHTML('afterend', zenButtonSection);

        const zenButton = document.getElementById('toggleZenModeButton');
        zenButton.addEventListener('click', ()=>{
            // Get current value from storage
            chrome.storage.local.get(['zenActive'], (result) => {
                let zenActive = result.zenActive === undefined ? 'false' : result.zenActive;
                // Toggle value
                zenActive = (zenActive === 'true') ? 'false' : 'true';
                // Save new value to storage
                chrome.storage.local.set({zenActive: zenActive}, () => {
                    console.log('Zen mode set to ' + zenActive);
                    // Update DOM based on new value
                    updateDOMForZenMode(zenActive);
                });
            });
        });
    }

    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
}

document.addEventListener('DOMContentLoaded', () => {
    updateDebounce();
});

// debounce function to wait for all mutations to finish
function debounce(callbackFuction, delay = 200){
    let timeout;
    return (...args)=>{
        clearTimeout(timeout);
        timeout = setTimeout(()=>{
            callbackFuction(...args);
        }, delay);
    }
}
const updateDebounce = debounce(()=>{
    observer.disconnect();
    if (window.location.href.startsWith('https://www.boot.dev/training/search')) {
        console.log('Mutations finished');
        sortSearchChallenges();
    }
    if (window.location.href.startsWith('https://www.boot.dev/training')){
        console.log('Mutations finished');
        addDifficultyLevelToChallenges();
    } else if (window.location.href.startsWith('https://www.boot.dev/u/')) {
        console.log('Mutations finished');
        sortAchievements();
        sortCompletedCourses();
        sortProjectsCompleted();
    } else if (window.location.href.startsWith('https://www.boot.dev/lessons/')) {
        addCourseNameToDOM();
        addCopyLessonLinkButton();
        addCopyCodeButton();
    } else if (window.location.href.startsWith('https://www.boot.dev/leaderboard')) {
        toggleZenMode();
    }
    console.log('DOM updated');

    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
});

// mutation observer
const observer = new MutationObserver((mutationsList, observer) => {
    mutationsList.forEach(()=>{
        updateDebounce();
    });
});

observer.observe(document.body, {
    childList: true,
    subtree: true
});
