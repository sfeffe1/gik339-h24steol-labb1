
console.log("Hej")

let meFly = 100;
{
    let meFly = 80;
    var whyNotFly = 66;
    
}
const handsOn = 45;
{
    const handsOff = 33;
    console.log(handsOff);
}

console.log(meFly);
console.log(whyNotFly);
console.log(handsOn);
//console.log(handsOff)detta ger felmeddelande eftersom handsoff inte är definerat utanför blocket.
/* Reflektion 2:

Fråga 1: 
Var fungerar varsomhelst, den struntar i om 
den sitter i block och kommer skriva oavsett vart du 
lägger en console.log()
         
Let och const fungerar på liknande samma sätt, finns dem 
utanför ett block går de att anropa men innaför ett block 
så måste de också anropas inuti för att fungera korrekt, 
annars får jag felmeddelande i consolen, handsOff är ett bra 
exempel, där jag får reference-error utanför blocket men fungerar 
innanför blocket.

Fråga 2:
Var inne på denna tidigare när jag skrev om let och const, 
att är de utanför blocket är det inga problem att anropa dem, 
men anropar jag utanför när de ligger innanför blocket så blir 
det reference-error. 

Var kan användas inom och utanför blocket, ignorerar om den är 
innanför.
*/



console.log('3' == 3); //true
console.log('3' === 3); //false
console.log(NaN === NaN); //false   
console.log(NaN == NaN); //false
console.log(null == undefined); //true?
console.log(null === undefined); //false
console.log(undefined == undefined); //true
console.log(undefined == null); //true
console.log(undefined === null); //false

console.log(undefined ? 'truthy' : 'falsy'); //falsy
console.log(undefined ? 'bra' : 'anus'); // anus

/* Reflektion 3

Fråga 1: 
Hur skiljer ==, och === sig åt? Jo om jag fattat rätt 
så betyder 2 == att det är en lös jämförelse mellan olika ting 
medans 3 === betyder att det är en strikt jämförelse och därför 
så kan det skilja en hel del på (3 = 3). I en lös jämförelse ses 
detta som 3 omvandlas till siffran 3 och därför är true
medans i strikt så ser den 3(string) vs 3(nummer) vilket är false 
eftersom dem inte är lika. Om det är begripligt

Fråga 2:
Ett utrryck som står för sig självt antingen i en ternary eller 
if sats behandlas som ett boolean värde - true eller false eller i 
detta fall truthy/falsy eller mitt egna bra eller anus

Fråga 3: 
NaN- Detta är inget nummer, brukar kunna hända när man räknar 
med något som inte går att räkna med.

undefined- Betyder att något inte fått något värde ännu.

Null- Betyder "inget värde" det är bara tomt eller inget.
*/


function greet(name) {
    console.log('hej' + name)
    return 'hej ' + name;
}
const greetValue = greet('Stefan')
console.log(greetValue);

const greetExpr = function (name) {
    return 'hej' + name;
}
const greetArrow = (name) => 'hej' + name;
console.log(greetExpr('Stefan'));
console.log(greetArrow('Stefan'));


let name = "Stefan";
console.log('hej' + name);

/* Reflektion 4 
Fråga 1:
Jag skapade en funktion som tar parametern (name) och returnerar den som en sträng som har "hej" och namnet Stefan.
Fråga 2:
Skillnaden på parameter och argument är att parameten är namnet på värdet inne i funktionen (name),medan argumentet är det riktigta värdet jag skcikar in när jag anropar funktionen, som mitt namn "Stefan" om man ska lyfta ett exempel.
Fråga 3:
När jag skriver ut name inuti denna funktion får jag parameterns värde.Skriver jag ut name utanför funktionen får jag den stora variabeln eller globala.Dom krokar inte eftersom parametern bara finns inne i funktionen(inuti blocket).
Fråga 4:
Jag provade tre olika sätt att skriva ut funktioner, funktionesdekleration, funktionsuttryck och arrowfunktion, de gör samma sak men syntaxen är inet den samma. 
*/
