let p = document.querySelector(".p1");
let end = document.querySelector(".end");
let start = document.querySelector(".start");
let justify = document.querySelector(".justify");
let center = document.querySelector(".center");

end.addEventListener("click", () => {
    p.style.textAlign = "end";
});
start.addEventListener("click", () => {
    p.style.textAlign = "start";
});
justify.addEventListener("click", () => {
    p.style.textAlign = "justify";
});
center.addEventListener("click", () => {
    p.style.textAlign = "center";
});

 
let p2 = document.querySelector(".p2");
let five = document.querySelector(".g5px");
let ten = document.querySelector(".g10px");
let fifty = document.querySelector(".g50px");
let hundred = document.querySelector(".g100px");

five.addEventListener("click", () => {
    p2.style.lineHeight = "5px";
});
ten.addEventListener("click", () => {
    p2.style.lineHeight = "10px";
});
fifty.addEventListener("click", () => {
    p2.style.lineHeight = "50px";
});
hundred.addEventListener("click", () => {
    p2.style.lineHeight = "100px";
});

console.log(p);
let p3 = document.querySelector(".p3");
let wfive = document.querySelector(".w5px");
let w12 = document.querySelector(".w12px");
let w20 = document.querySelector(".w20px");
let w50 = document.querySelector(".w50px");

wfive.addEventListener("click", () => {
    p3.style.wordSpacing = "5px";
});
w12.addEventListener("click", () => {
    p3.style.wordSpacing = "12px";
});
w20.addEventListener("click", () => {
    p3.style.wordSpacing = "20px";
});
w50.addEventListener("click", () => {
    p3.style.wordSpacing = "50px";
});

let p4 = document.querySelector(".p4");
let s2 = document.querySelector(".s2px");
let s5 = document.querySelector(".s5px");
let s10 = document.querySelector(".s10px");
let s13 = document.querySelector(".s13px");

s2.addEventListener("click", () => {
    p4.style.letterSpacing = "2px";
});
s5.addEventListener("click", () => {
    p4.style.letterSpacing = "5px";
});
s10.addEventListener("click", () => {
    p4.style.letterSpacing = "10px";
});
s13.addEventListener("click", () => {
    p4.style.letterSpacing = "13px";
});

let p5 = document.querySelector(".p5");
let f200 = document.querySelector(".f200");
let f500 = document.querySelector(".f500");
let f600 = document.querySelector(".f600");
let f900 = document.querySelector(".f900");

f200.addEventListener("click", () => {
    p5.style.fontWeight = "200";
});
f500.addEventListener("click", () => {
    p5.style.fontWeight = "500";
});
f600.addEventListener("click", () => {
    p5.style.fontWeight = "600";
});
f900.addEventListener("click", () => {
    p5.style.fontWeight = "900";
});

let p6 = document.querySelector(".p6");
let tcap = document.querySelector(".tcap");
let tup = document.querySelector(".tup");
let tlo = document.querySelector(".tlo");
let tno = document.querySelector(".tno");

tcap.addEventListener("click", () => {
    p6.style.textTransform = "capitalize";
});
tup.addEventListener("click", () => {
    p6.style.textTransform = "uppercase";
});
tlo.addEventListener("click", () => {
    p6.style.textTransform = "lowercase";
});
tno.addEventListener("click", () => {
    p6.style.fontWeight = "none";
});

let p7 = document.querySelector(".p7 a"); 
let dnone = document.querySelector(".dnone");
let dgr = document.querySelector(".dgr");
let dre = document.querySelector(".dre");
let dov = document.querySelector(".dov");

dnone.addEventListener("click", () => {
    p7.style.textDecoration = "none";
});
dgr.addEventListener("click", () => {
    p7.style.textDecoration = "green wavy underline";
});
dre.addEventListener("click", () => {
    p7.style.textDecoration = "underline dotted red";
});
dov.addEventListener("click", () => {
    p7.style.textDecoration = "underline overline red";
});