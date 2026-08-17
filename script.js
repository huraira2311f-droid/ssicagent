function toggleChat(){

let box=document.getElementById("chatBox");

if(box.style.display=="block")
box.style.display="none";
else
box.style.display="block";

}

function enter(e){

if(e.key==="Enter")
sendMessage();

}

function sendMessage(){

let input=document.getElementById("message");

let text=input.value.trim();

if(text=="")
return;

let body=document.getElementById("chatBody");

body.innerHTML+=`
<div class="user">
${text}
</div>
`;

let reply=getReply(text.toLowerCase());

setTimeout(()=>{

body.innerHTML+=`
<div class="bot">
${reply}
</div>
`;

body.scrollTop=body.scrollHeight;

},500);

input.value="";

}

function getReply(msg){

if(msg.includes("login"))
return "Go to the Login page and enter your Email/CNIC and Password.";

if(msg.includes("register"))
return "Click the Register button and complete the registration form.";

if(msg.includes("contact"))
return "Please visit the Contact Us page for phone number and email.";

if(msg.includes("form"))
return "You can fill the required online form from the Forms section.";

if(msg.includes("service"))
return "SSIC provides online government services and application processing.";

if(msg.includes("help"))
return "I can help you with Login, Registration, Forms, Services and Contact information.";

if(msg.includes("hello"))
return "Hello 👋 Welcome to SSIC.";

if(msg.includes("hi"))
return "Hi 👋 How can I help you?";

return "Sorry, I don't have an answer for this question. Please visit the Contact Us page.";

}