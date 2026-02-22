const initialQuestions = [
  {
    id: 1,
    text: 'What is the primary purpose of the HTML language?',
    source: 'Alex',
    category: 'html',
    createdAt: 2020,
  },
  {
    id: 2,
    text: 'How does CSS help in web development?',
    source: 'Martin',
    category: 'css',
    createdAt: 2021,
  },
  {
    id: 3,
    text: 'Why is JavaScript considered the backbone of modern web development?',
    source: 'Mihail',
    category: 'javascript',
    createdAt: 2022,
  },
  {
    id: 4,
    text: 'What are the main advantages of using React for frontend development?',
    source: 'Georgi',
    category: 'react',
    createdAt: 2019,
  },
];

const CATEGORIES = [
  { name: 'html', color: '#ff5722' },
  { name: 'css', color: '#2196f3' },
  { name: 'javascript', color: '#ffeb3b' },
  { name: 'react', color: '#61dafb' },
  { name: 'next.js', color: '#1a1a1a' },
];
const headers = {
  "Content-Type": "application/json",
  apikey:
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlqdmxjaGVrdG52ZG16c3l3ZnBjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzE2NzQ0NjIsImV4cCI6MjA4NzI1MDQ2Mn0.DKwQneCvnF2dWDVt5eRYRO4fPWxmld45J3Xi4wHImN8",
  Authorization:
    "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlqdmxjaGVrdG52ZG16c3l3ZnBjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzE2NzQ0NjIsImV4cCI6MjA4NzI1MDQ2Mn0.DKwQneCvnF2dWDVt5eRYRO4fPWxmld45J3Xi4wHImN8",
};
async function getQuestions() {
  const res = await fetch(
    "https://yjvlchektnvdmzsywfpc.supabase.co/rest/v1/question",
    {
      headers,
    },
  );
  // console.log(res);
   const data = await res.json();
  console.log(data);
}
getQuestions();

// const res = fetch("https://yjvlchektnvdmzsywfpc.supabase.co", {
//   headers: "sb_publishable_DY3KZQTvrYHngfhUWvnwrw_574usSe8",
//   authorization: "Bearer sb_publishable_DY3KZQTvrYHngfhUWvnwrw_574usSe8",
// });

// const res =  fetch("https://yjvlchektnvdmzsywfpc.supabase.co", {
//   headers: {
//     apikey: "sb_publishable_DY3KZQTvrYHngfhUWvnwrw_574usSe8",
//     Authorization: "sb_publishable_DY3KZQTvrYHngfhUWvnwrw_574usSe8",
//     "Content-Type": "application/json",
//   },
// });
/*
curl 'https://nrsluyqukepxdpfqdsfj.supabase.co/rest/v1/question?select=id' \
-H "apikey: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5yc2x1eXF1a2VweGRwZnFkc2ZqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDY5NjE3NzcsImV4cCI6MjA2MjUzNzc3N30.G9ocdurhZWkriMRPLLSJipjE6e7cB27zy-49k2r_BDg" \
-H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5yc2x1eXF1a2VweGRwZnFkc2ZqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDY5NjE3NzcsImV4cCI6MjA2MjUzNzc3N30.G9ocdurhZWkriMRPLLSJipjE6e7cB27zy-49k2r_BDg"
*/

//https://yjvlchektnvdmzsywfpc.supabase.co
//eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlqdmxjaGVrdG52ZG16c3l3ZnBjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzE2NzQ0NjIsImV4cCI6MjA4NzI1MDQ2Mn0.DKwQneCvnF2dWDVt5eRYRO4fPWxmld45J3Xi4wHImN8

const btnAskQuestion = document.querySelector('.btn-open');
const form = document.querySelector('.form');
const questionsList = document.querySelector('.questions');
const btnCategories = document.querySelectorAll('.category .btn');
const btnPostQuestion = document.querySelector('.btn-post');



/*async function getQuestions() {
  const res = await fetch(
    'https://nrsluyqukepxdpfqdsfj.supabase.co/rest/v1/question?select=id',
    { headers });

  const data = await res.json();
 
  createQuestionsList(data);
  console.log(data);
  //const filterData = data.filter(question => question.category === 'html');
 // createdQuestionList(filterData); 
}*/
async function getQuestions(category = 'all') {
  const res = await fetch(
    "https://yjvlchektnvdmzsywfpc.supabase.co/rest/v1/question",
    {
      method: "Get",
      headers,
    },
  );
  let data = await res.json();

if(category !== 'all'){
data = data.filter(question => question.category === category)
}
console.log(data);
  createQuestionsList(data);
}


/*function createQuestionsList(questions) {
  questionsList.innerHTML='';

  questions.forEach(question => questionsList.insertAdjacentHTML(
      'beforeend',
      `<li class = "question">
            <p>${question.text}
            <a class="source" target="_blank">${question.source}</a>
            </p>
            <span class="tag" style="background-color:${CATEGORIES.find(category => category.name === question.category)
            .color}">${question.category}</span>
            </li>`
    )
  );
}*/

function createQuestionsList(questions) {
  questionsList.innerHTML = '';

  questions.forEach(question => {
    const category = CATEGORIES.find(category => category.name === question.category);
    const color = category ? category.color : '#1a1a1a'; // Заменете '#defaultColor' с желан цвят по подразбиране.

    questionsList.insertAdjacentHTML(
      'beforeend',
      `<li class="question">
            <p>${question.text}
            <a class="source" target="_blank">${question.source}</a>
            </p>
            <span class="tag" style="background-color:${color}"> ${question.category} </span>
            </li>`
    );
  });
}
   function toggleForm(){
 if (form.classList.contains('hidden')){
    form.classList.remove('hidden');
    btnAskQuestion.textContent = 'Close';
  } else {
    form.classList.add('hidden');
    btnAskQuestion.textContent = 'Ask a question';
  }
}
btnAskQuestion.addEventListener('click', toggleForm);
 
btnCategories.forEach(btn =>
  btn.addEventListener('click', function (e) {
    const category = btn.textContent.toLowerCase().split('.').join('');
console.log(category);
    getQuestions(category);
  })
);
btnPostQuestion.addEventListener('click', async function (e) {
  e.preventDefault();
  const questionTextEl = document.querySelector('.question-text');
  const questionSourceEl = document.querySelector('.question-source');
  const questionCategoryEl = document.querySelector('.question-category');
  if (!questionTextEl.value || !questionSourceEl.value || !questionCategoryEl) {
    alert('Please fill all fields!');
    return;
  }

  //console.log(questionTextEl.value, questionSourceEl.value, questionCategoryEl.value);
  //'https://nrsluyqukepxdpfqdsfj.supabase.co/rest/v1/question'
  await fetch("https://yjvlchektnvdmzsywfpc.supabase.co/rest/v1/question", {
    method: "POST",
    headers,
    body: JSON.stringify({
      text: questionTextEl.value,
      source: questionSourceEl.value,
      category: questionCategoryEl.value,
    }),
  });
  questionTextEl.value = '';
  questionSourceEl.value = '';
  questionCategoryEl.value = '';
  toggleForm();
  getQuestions();
});



/*getQuestions();
async function getQuestions() {
  const res = await fetch(
    'https://nrsluyqukepxdpfqdsfj.supabase.co/rest/v1/question',
    { headers });
  const data = await res.json();
  createQuestionsList(data);
}*/

/*btnCategories.forEach(btn =>
  btn.addEventListener('click', function () {
    
    const category1 = btn.textContent.toLowerCase().split('.').join('');
getQuestions(category1);
  })
);

// DOM Document object model
//const question = ['How does SS help in web development?', 2020, 'Martin', 'CSS'];

/*const question1 = {
  text: 'How does CSS help in web development?',
  source: 'Martin',
  category: 'css',
  createdAt: 2021,
  
  createdSummary: function () {
    return `Текста на нашия въпрос е ${this.text} , а годината в 
която е създаден е  ${this.createdAt}.`;
  }
};

const initialQuestionsSorceName = initialQuestions.map(question1 => question1.source);
console.log(initialQuestionsSorceName);

/*const arr = [2, 6, 3, 2, 5];

//arr.forEach(function (el) {
  //console.log(el);
//});
//const newArr = arr.map(function (el) {
 // return el * 100;
//});
const newArr = arr.map(el => el * 100);

console.log(newArr);


/*console.log(question1.text);
console.log(question1['text']);
const { text, source } = question1;
console.log(text);
console.log(source);

console.log(question1.createdSummary());
/*console.log(question);
console.log(question[3]);
console.log(question.length);
console.log(question[question.length - 1]);

const [text, createdAt, src, category] = question;
console.log(text);
console.log(createdAt);
console.log(src);
console.log(category);

//const newQuestion = [question[0], category];
//console.log(newQuestion);
//const newQuestion = [...question, 'newvalue', 'newvalue2'];

/*function calcQuestionAge(yearCreatedAt) {
  // const curentYear = 2025;
  //  const age = curentYear - yearCreatedAt;
  // return age;
  const currentYear = new Date().getFullYear();
  if (yearCreatedAt >= currentYear) return 0;
  return currentYear - yearCreatedAt;
}
const questionAgeArrow = yearCreatedAt => yearCreatedAt >= 
  new Date().getFullYear() ? 0 : yearCreatedAt;
console.log(calcQuestionAge(2020));

/*const balagariaCapital = 'София';
const text = "София е столица на България";
const uperText = text.toUpperCase();
console.log(uperText);

const name = 'Мартин';
const str = `Столица на Бг: ${balagariaCapital}`;
  console.log(str);
const str2 = `Въпроса зададен от ${name === 'Alex' ? 'Алекс' : 'НЕПОЗНАТ ПОТРЕБИТЕЛ'} ${calcQuestionAge(2020)}`;
  console.log(str2);
/*const questionHTML = 25;
const questionCSS = 25;
const questionHTMLCSSEqualMassge = questionHTML === questionCSS
  ? 'Equal' : 'Not equal';
alert(questionHTMLCSSEqualMassge);
/*
let number = 17;
let number1 = 3;

const text = 'София е столица на България';
console.log(number);


const progressComplete = true;
null, undefined;
number = 5;
console.log(number);
console.log(number === number1);
console.log(parseInt('5'));
console.log('5');
console.log(text);

function calcQuestionAge(yearCreatedAt) {
 // const curentYear = 2025;
//  const age = curentYear - yearCreatedAt;
  // return age;
  return new Date().getFullYear() - yearCreatedAt;
}
const age = calcQuestionAge(2023);
console.log(age);*/

/*function calcQuestionAge(yearCreatedAt) {
  // const curentYear = 2025;
  //  const age = curentYear - yearCreatedAt;
  // return age;
  const currentYear = new Date().getFullYear();
  if (yearCreatedAt >= currentYear) return 0;
  return currentYear - yearCreatedAt;
  
}*/
/*const questionHTML = 25;
const questionCSS = 23;
if (questionCSS === questionHTML) {
  alert('Equal');
}
else if (questionHTML >= questionCSS) {
  alert('Question HTML are more');
}
else {
  alert('Not equal');
}
/*if (0) {
  console.log('0 is truthi value');
}
else {
  console.log('0 is false value');
}*/
// falsy value: fales,0, '', null, undefined, NaN

