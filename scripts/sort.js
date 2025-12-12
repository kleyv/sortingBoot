// Run when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        console.log('Hello boot');
    });
    
} else {
    console.log('Hello boot');
}