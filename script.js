function sayHello() {
    document.getElementById("welcomeMessage").textContent =
        "أهلاً بك في صفحة البحث عن الذكاء الاصطناعي التوليدي ودوره في مساعدة المبرمجين!";
}

function changeColor() {
    if (document.body.style.backgroundColor === "lightyellow") {
        document.body.style.backgroundColor = "#f0f0f0";
    } else {
        document.body.style.backgroundColor = "lightyellow";
    }
}
