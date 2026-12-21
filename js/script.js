// DOM Element gulo select korci
const userForm = document.getElementById('userForm');
const faqList = document.getElementById('faqList');
const clearBtn = document.getElementById('clearBtn');

// LocalStorage theke purano data anchi (kisu na thakle faka Array thakbe)
let submissions = JSON.parse(localStorage.getItem('faqData')) || [];

// Save kora data gulo line-by-line dekhajonno main function
function displaySubmissions() {
  faqList.innerHTML = '';

  if (submissions.length === 0) {
    faqList.innerHTML = '<p class="empty-msg">No submissions yet. Fill out the form above!</p>';
    return;
  }

  // Protita submission upor theke niche sequence onushare dekhabe
  submissions.forEach((item, index) => {
    const faqItem = document.createElement('div');
    faqItem.classList.add('faq-item');

    // Sequence: 1st Entry #, 2nd Name, 3rd Email, 4th Location, 5th Question
    faqItem.innerHTML = `
      <div style="margin-bottom: 5px;"><strong>Entry #${index + 1}</strong></div>
      <div style="margin-bottom: 4px;"><strong>Name:</strong> ${item.name}</div>
      <div style="margin-bottom: 4px;"><strong>Email:</strong> ${item.email}</div>
      <div style="margin-bottom: 4px;"><strong>Location:</strong> ${item.location}</div>
      <div><strong>Question/Detail:</strong> ${item.question}</div>
    `;

    faqList.appendChild(faqItem);
  });
}

// Form Submit korle ei event cholbe
userForm.addEventListener('submit', (e) => {
  e.preventDefault();

  // Input field gulo theke value/text collect korci
  const name = document.getElementById('username').value.trim();
  const email = document.getElementById('email').value.trim();
  const location = document.getElementById('location').value.trim();
  const question = document.getElementById('question').value.trim();

  // Shob data diye ekta object toiri korci
  const newSubmission = { name, email, location, question };

  // Nuton submission ke array er seshe (niche) push korci
  submissions.push(newSubmission);

  // Array ke LocalStorage a string format a save korci
  localStorage.setItem('faqData', JSON.stringify(submissions));

  // Form er text reset korci ebong screen a update dekhacche
  userForm.reset();
  displaySubmissions();
});

// Clear button a click korle shob data delete hoye jabe
clearBtn.addEventListener('click', () => {
  if (confirm('Are you sure you want to delete all saved data?')) {
    submissions = [];
    localStorage.removeItem('faqData');
    displaySubmissions();
  }
});

// Browser/Page refresh dilei fast time ei function ta run hobe
displaySubmissions();