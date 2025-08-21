const faqQuestion = document.querySelectorAll('.faq-qus');
        
    const faqQuestions = document.querySelectorAll('.faq-qus');

        faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            
            question.classList.toggle('open');

            
            const answer = question.nextElementSibling;
            answer.classList.toggle('show');
});
});


const searchimg= document.getElementById("searchimage");
const navbar= document.getElementById("Nav");
const searchbar = document.getElementById("searchbar");

searchimg.addEventListener('click', ()=>{
    navbar.style.display = 'none';
    searchimg.style.display = 'none';
    searchbar.style.display = 'flex';
})