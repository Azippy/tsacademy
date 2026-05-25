// const greetMe = document.getElementById("greetMe");
// const message = document.getElementById("message");
// const nameInput = document.getElementById("nameInput");

// greetMe.addEventListener('click', function(){

// const name = nameInput.value; 
// if (name === "") {

//     message.textContent = 'Please type your name';
//     message.style.color = 'red';
    
// } else { 
//     message.textContent = 'Hello, ' + name + '! Welcome to javascript';
//     message.style.color = 'green';

// }})
const btn = document.getElementsByClassName('btn')[0];
const primaryHeading = document.querySelector('h1');
const greet = document.querySelector('span')


	btn.addEventListener('click', function() {
		btn.textContent = 'Subscribed';
       btn.classList.add('subscribe-btn');
        let title = 'Lekan is '
        const name = title.toUpperCase()
        greet.textContent = name;
        primaryHeading.style.textTransform = 'uppercase';
        primaryHeading.style.fontFamily = 'arial'
	});
