// LOGIN
function login(){
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if(user === "admin" && pass === "12345"){
        window.location.href = "index.html";
    }else{
        document.getElementById("loginResult").innerText = "Invalid Credentials";
    }
}

// GRADE CALCULATOR
function calculateGrade(){
    let name = document.getElementById("studentName").value || 'Unknown';
    let marks = Array.from(document.getElementsByClassName("mark"));
    let total = marks.reduce((sum, m) => sum + Number(m.value || 0), 0);

    let avg = total / marks.length;
    let grade = avg>=90?"A+":avg>=75?"A":avg>=60?"B":avg>=50?"C":"Fail";
    let gradeClass;
    if(grade === 'A+') gradeClass = 'grade-Aplus';
    else gradeClass = 'grade-' + (grade === 'Fail' ? 'Fail' : grade);
    let gradeHTML = `<span class="badge ${gradeClass}">${grade}</span>`;

    document.getElementById("gradeResult").innerHTML =
        `Name: ${name}<br>Total: ${total} | Average: ${avg.toFixed(2)} | Grade: ${gradeHTML}`;

    addHistory(`Grade calculated for ${name}: ${grade}`);
}


// PALINDROME
function checkPalindrome(){
    let text = document.getElementById("palInput").value.toLowerCase();
    let rev = text.split('').reverse().join('');

    let result = (text===rev)?"Palindrome":"Not Palindrome";
    document.getElementById("palResult").innerText=result;

    addHistory("Palindrome checked: "+result);
}

// NUMBER ANALYZER
function analyzeNumber(){
    let num = Number(document.getElementById("numberInput").value);
    let result = "";

    if(num>0) result+="Positive ";
    else if(num<0) result+="Negative ";
    else result+="Zero ";

    result += (num%2===0)?"Even":"Odd";

    document.getElementById("numberResult").innerText=result;

    // bonus: list numbers from 1 to num if positive integer
    let listEl = document.getElementById('numberList');
    if(listEl){
        if(Number.isInteger(num) && num > 0){
            let listStr = '';
            for(let i=1;i<=num;i++) listStr += i + ' ';
            listEl.innerText = listStr.trim();
        } else {
            listEl.innerText = '';
        }
    }

    addHistory("Number analyzed: "+result);
}

// HISTORY
function addHistory(text){
    let timestamp = new Date().toLocaleString();
    let entry = `${timestamp}: ${text}`;
    let log = JSON.parse(localStorage.getItem("history")||"[]");
    log.unshift(entry);
    localStorage.setItem("history", JSON.stringify(log));
}

// THEME HANDLING
function toggleTheme(){
    document.body.classList.toggle('light-theme');
    let isLight = document.body.classList.contains('light-theme');
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
    let btn = document.getElementById('themeToggle');
    if(btn) btn.innerText = isLight ? '🌙' : '☀️';
}

function applyStoredTheme(){
    let theme = localStorage.getItem('theme');
    if(theme === 'light'){
        document.body.classList.add('light-theme');
    }
    let btn = document.getElementById('themeToggle');
    if(btn) btn.innerText = (theme==='light' ? '🌙' : '☀️');
}

// UTILITY
function updatePalCount(){
    let text = document.getElementById('palInput').value;
    let el = document.getElementById('palCount');
    if(el) el.innerText = `Characters: ${text.length}`;
}

function resetFields(){
   document.querySelectorAll('input').forEach(i=>i.value='');
   ['gradeResult','palResult','numberResult'].forEach(id=>{
      let el=document.getElementById(id);
      if(el)el.innerText='';
   });
   if(document.getElementById('palCount')) document.getElementById('palCount').innerText='Characters: 0';
   if(document.getElementById('numberList')) document.getElementById('numberList').innerText='';
}

window.onload=function(){
    applyStoredTheme();
    let palInput = document.getElementById('palInput');
    if(palInput){
        palInput.addEventListener('input', updatePalCount);
    }

    let list=document.getElementById("historyList");
    if(list){
        let log=JSON.parse(localStorage.getItem("history")||"[]");
        list.innerHTML=log.map(i=>`<li>${i}</li>`).join('');
    }
}