
const modal = document.getElementById('modal');


const openButtons = [
    document.getElementById('openEnroll'),
    document.getElementById('openEnroll2'),
    document.getElementById('quickEnroll'),
    document.getElementById('choosePlan')
];


openButtons.forEach(button => {
    if (button) {
        button.addEventListener('click', () => {
            modal.style.display = 'flex';
        });
    }
});


document.getElementById('closeModal').addEventListener('click', () => {
    modal.style.display = 'none';
});


modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});


document.getElementById('enrollForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const plan = document.getElementById('plan').value;

    if (!name || !email) {
        alert('Please fill required fields');
        return;
    }

    alert('Thank you, ' + name + '! Your request for ' + plan + ' has been received.');
    modal.style.display = 'none';
    this.reset();
});


document.getElementById('downloadSyllabus').addEventListener('click', () => {
    const syllabusText = 
`Syllabus:
1. Computer Basics
2. MS Office
3. Intro to Web
4. Networking & Security

Duration: 4 Weeks`;
    const blob = new Blob([syllabusText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'syllabus.txt';
    a.click();
    URL.revokeObjectURL(url);
});


document.getElementById('contactBtn').addEventListener('click', () => {
    window.location.href = 'mailto:info@example.com?subject=Course%20Enquiry';
});
