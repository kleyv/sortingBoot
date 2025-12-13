// SEARCH CHALLENGES
function sortSearchChallenges(){
    // Temporarily disconnect observer to prevent feedback loop
    observer.disconnect();
    
    searchResults = Array.from(document.querySelector('h1').nextElementSibling.nextElementSibling.querySelectorAll('a'));
    if (searchResults.length === 0) {
        console.log('No search challenges found');
    } else {
        resultsDiv = searchResults[0].parentElement;
        searchResults = searchResults.sort((a,b)=>{
            challengeADifficultyLevel = parseInt(a.querySelectorAll('img')[1].alt.split(' ')[1]);
            challengeBDifficultyLevel = parseInt(b.querySelectorAll('img')[1].alt.split(' ')[1]);
            return challengeBDifficultyLevel - challengeADifficultyLevel;
        });
    
        // append difficulty the the dom as <b>
        searchResults.forEach(el => {
            let b = el.querySelector('.challenge-difficulty-level-number');
            challengeDifficultyLevel = parseInt(el.querySelectorAll('img')[1].alt.split(' ')[1]);

            if (!b){
                b = document.createElement('b');
                b.className = 'challenge-difficulty-level-number';
                b.innerText = challengeDifficultyLevel;
            }
            el.firstElementChild.children[1].children[1].firstElementChild.firstElementChild.after(b);
            
        });
        
        searchResults.forEach(el => resultsDiv.appendChild(el));
    }

    // Reconnect observer after DOM changes are complete
    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
}

// PROFILE
// Achivements
function sortAchievements() {
    observer.disconnect();

    sectionHeading = Array.from(document.querySelectorAll('h2')).find(el => el.textContent.toLowerCase().includes('achievements'));
    achievementsSorted = Array.from(sectionHeading.nextElementSibling.children).sort((a,b) => {
        const dateA = new Date(a.querySelectorAll('p')[2].textContent);
        const dateB = new Date(b.querySelectorAll('p')[2].textContent);
        return dateA - dateB;
    });
    achievementsSorted.forEach(achievement => sectionHeading.nextElementSibling.appendChild(achievement));
    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
}

// Completed Courses
function sortCompletedCourses() {
    observer.disconnect();

    sectionHeading = Array.from(document.querySelectorAll('h2')).find(el => el.textContent.toLowerCase().includes('courses completed'));
    
    coursesSorted = Array.from(sectionHeading.nextElementSibling.children).sort((a,b) => {
        const dateA = new Date(a.querySelector('p').textContent);
        const dateB = new Date(b.querySelector('p').textContent);
        return dateA - dateB;
    });
    coursesSorted.forEach(course => sectionHeading.nextElementSibling.appendChild(course));

    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
}

// Projects Completed
function sortProjectsCompleted() {
    observer.disconnect();

    sectionHeading = Array.from(document.querySelectorAll('h2')).find(el => el.textContent.toLowerCase().includes('projects completed'));
    projectsSorted = Array.from(sectionHeading.nextElementSibling.children).sort((a,b) => {
        const dateA = new Date(a.querySelector('p').textContent);
        const dateB = new Date(b.querySelector('p').textContent);
        return dateA - dateB;
    });
    projectsSorted.forEach(project => sectionHeading.nextElementSibling.appendChild(project));
    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
}


// LESSONS
function addCourseNameToDOM() {
    observer.disconnect();

    const courseName = document.title.split('|')[0].split(':')[0].trim();
    let h2 = document.querySelector('h2#course-title');
    if (!h2) {
        h2 = document.createElement('h2');
        h2.id = 'course-title';
    }
    h2.innerText = courseName;
    const h1 = document.querySelector('h1');
    h1.before(h2);

    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
}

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
    if (window.location.href.startsWith('https://www.boot.dev/training/search')) {
        console.log('Mutations finished');
        sortSearchChallenges();
    } else if (window.location.href.startsWith('https://www.boot.dev/u/')) {
        console.log('Mutations finished');
        sortAchievements();
        sortCompletedCourses();
        sortProjectsCompleted();
    } else if (window.location.href.startsWith('https://www.boot.dev/lessons/')) {
        addCourseNameToDOM();
    }
    console.log('DOM updated');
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
