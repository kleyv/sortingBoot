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
    
        searchResults.forEach(el => resultsDiv.appendChild(el));
    }
    // Reconnect observer after DOM changes are complete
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
    }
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