//1

// let ism = "Abdulloh Buxoriy"; //+prompt('ism kiriting');
// let unli = "AEIOUaeiou";
// let son = 0;

// for (let i = 0; i < ism.length; i++) {
//   for (let j = 0; j < unli.length; j++) {
//     if (ism[i].includes(unli[j])) son += 1;
//   }
// }
// console.log(son);

// ===================================================================

//2

// let matn = "  salom dunyo ";
// console.log(matn.trim().toUpperCase());

//====================================================================

//3

// let matn = "salom dunyo qalaysan";
// let son = 0;
// for (let i = 0; i < matn.length; i++) {
//   if (matn.charAt(i) == "a") son += 1;
// }
// console.log(son);

//====================================================================

//4

// let sayt = "https://najottalim.uz";
// if (sayt.startsWith("https:") && sayt.endsWith(".uz"))
//   console.log("xavfsiz sayt");
// else console.log("Boshqa manzil");

//====================================================================

//5

// let matn = "Men Python organaman";
// let matn2 = matn.replace("Python", "JavaScript");
// let m = matn2.indexOf("J");
// console.log(matn2.slice(m, m + 10));

//====================================================================

//6

// let matn = "JS";
// let natija = `0: ${matn[0]}`;
// for (let i = 1; i < matn.length; i++) {
//   natija += ` , ${i}: ${matn[i]}`;
// }
// console.log(natija);

//====================================================================

//7

// let matn = "assalomu alaykum ustoz";
// console.log(matn.indexOf("a") + matn.lastIndexOf("a"));

//====================================================================

//8

// let soz = "Ha! ";
// console.log(soz.repeat(3).concat("Ketdik"));

//====================================================================

//9

// let matn = "salom bolalar";
// let natija = "";
// for (let i = 0; i < matn.length; i++) {
//   if (matn[i] == " ") natija += "";
//   else natija += matn[i];
// }
// console.log(natija);

//====================================================================

//10

// let kirishRuxsati = false;
// console.log(kirishRuxsati.toString());
// if (kirishRuxsati.toString().length == 5) console.log("ha");
// else console.log("yoq");
