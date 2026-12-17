


const day = '1';

// Q1



// switch (day) {
//     case '1':
//         console.log('bazar ertesi');
//         break;
//     case '2':
//         console.log('cershenbe axshami');
//         break;
//     case '3':
//         console.log('cershenbe');
//         break;
//     case '4':
//         console.log('cume axshami');
//         break;
//     case '5':
//         console.log('cume');
//         break;
//     case '6':
//         console.log('shenbe');
//         break;
//     case '7':
//         console.log('bazar');
//     default:
//         console.log('bele bir gun yoxdur');
// }


// if (day === '1') {
//     console.log('bazar ertesi')
// } else if (day === '2') {
//     console.log('cershenbe axshami')
// } else if (day === '3') {
//     console.log('cershenbe')
// } else if (day === '4') {
//     console.log('cume axshami')
// } else if (day === '5') {
//     console.log('cume')
// } else if (day === '6') {
//     console.log('shenbe')
// } else if (day === '7') {
//     console.log('bazar')
// } else {
//     console.log('bele bir gun yoxdur')
// }


//Q2

// switch (day) {
//     case '1':
//         console.log('yanvar');
//         break;
//     case '2':
//         console.log('fevral');
//         break;
//     case '3':
//         console.log('mart');
//         break;
//     case '4':
//         console.log('aprel');
//         break;
//     case '5':
//         console.log('may');
//         break;
//     case '6':
//         console.log('iyun');
//         break;
//     case '7':
//         console.log('iyul');
//         break;
//     case '8':
//         console.log('avqust');
//         break;
//     case '9':
//         console.log('sentyabr');
//         break;
//     case '10':
//         console.log('oktyabr');
//         break;
//     case '11':
//         console.log('noyabr');
//         break;
//     case '12':
//         console.log('dekabr');
//         break;
//     default:
//         console.log('bele bir ay yoxdur');
// }


// if (day === '1') {
//     console.log('yanvar')
// } else if (day === '2') {
//     console.log('fevral')
// } else if (day === '3') {
//     console.log('mart')
// } else if (day === '4') {
//     console.log('aprel')
// } else if (day === '5') {
//     console.log('may')
// } else if (day === '6') {
//     console.log('iyun')
// } else if (day === '7') {
//     console.log('iyul')
// } else if (day === '8') {
//     console.log('avqust')
// } else if (day === '9') {
//     console.log('sentyabr')
// } else if (day === '10') {
//     console.log('oktyabr')
// } else if (day === '11') {
//     console.log('noyabr')
// } else if (day === '12') {
//     console.log('dekabr')
// } else {
//     console.log('bele bir ay yoxdur')
// }



// const name = 'elirza';
// const gender = 'man';

//Q3


// if (gender === 'man') {
//     console.log('salamlar ' + name);
// } else if (gender === 'woman') {
//     console.log('salam xanim');
// } else {
//     console.log('sizin cinsiniz yoxdur');
// }


// switch (gender) {
//     case 'man':
//         console.log('salamlar ' + name);
//         break;
//     case 'woman':
//         console.log('salam xanim');
//         break;
//     default:
//         console.log('sizin cinsiniz yoxdur');
// }




// const age = 16;
// const gender = 'woman';
// const womanName = 'Jennifer Lopez';

// // Q4


// if (age > 18) {
//     if (gender === 'woman') {
//         console.log('salam ' + womanName + ' xanim');
//     } else if (gender === 'man') {
//         console.log('salam cenab');
//     } else {
//         console.log('sizin cinsiniz yoxdur');
//     }
// } else {
//     console.log('girishe icazeniz yoxdur get eve');
// }


// if (age > 18) {
//     switch (gender) {
//         case 'woman':
//             console.log('salam ' + womanName + ' xanim');
//             break;
//         case 'man':
//             console.log('sizin cinsiniz yoxdur');
//             break;
//         default:
//             console.log('sizin cinsiniz yoxudur');
//     }
// } else {
//     console.log('girishe icazeniz yoxdur get eve');
// }


// // yash chox oldugu ucun 18 den boyuk bele yazdim




// Q5


// const squareMeter = 2001;
// const homePrice = 99.999;
// const currency = 'azn';

// if (squareMeter > 2000 && homePrice === 99.999 && currency === 'azn') {
//     console.log('getdik notariusa');
// } else {
//     console.log('Hec bir hal mene maraqli deyil.Evi almiram makler deyilem.Alverciler narahat etmesin')
// }


// switch (squareMeter, homePrice, currency) {
//     case '2001', 99.999, 'azn':
//         console.log('getdik notariusa');
//     default:
//         console.log('Hec bir hal mene maraqli deyil.Evi almiram makler deyilem.Alverciler narahat etmesin')
// }




// const number = 3;
// let numberSign = " ";



// if (number > 0) {
//     console.log('bu eded musbetdir');
// } else if (number < 0) {
//     console.log('bu eded menfidir');
// } else {
//     console.log('bu eded sifirdir');
// }




// const PASSWORD = '12345';


// if (PASSWORD === '12345') {
//     console.log('"Duzgun parol!"');
// } else {
//     console.log('"Yanlis parol!"');
// }


// switch (PASSWORD) {
//     case '12345':
//         console.log('"Duzgun parol!"');
//         break;
//     default:
//         console.log('"Yanlis parol!"');
//         break;
// }




// let num1 = 5;
// let num2 = 5;


// if (num1 > num2) {
//     console.log('num1');
// } else if (num2 > num1) {
//     console.log('num2');
// } else {
//     console.log('"Beraberdir"');
// }



// switch (num1, num2) {
//     case num1 > num2:
//         console.log('num1');
//     case num1 < num2:
//         console.log('num2');
//     default:
//         console.log('"Beraberdir"');
// }




// const temprature = 30;

// if (temprature > 25) {
//     console.log('“İsti hava”');
// } else if (temprature <= 25) {
//     console.log('“Serin hava”');
// }


// const point = 51;


// if (point >= 50) {
//     console.log('Keçdin”');
// } else {
//     console.log('Kəsildin”');
// }




// let eded = 10;


// if (eded >= 0 && eded <= 10) {
//     console.log('“Aralıqdadır”');
// } else {
//     console.log('Aralıqda deyil”');
// }




// let eded1 = 1;
// let eded2 = 2;
// let eded3 = 3;


// if (eded1 > eded2 && eded2 > eded3) {
//     console.log(eded1);
// } else if (eded2 > eded1 && eded1 > eded3) {
//     console.log(eded2)
// } else if (eded3 > eded2 && eded2 > eded1) {
//     console.log(eded3);
// } else {
//     console.log('“Hamısı bərabərdir”')
// }


// const BAL = 90;


// if (BAL >= 90) {
//     console.log('"Əla"');
// } else if (BAL >= 70) {
//     console.log('"Yaxşı"');
// } else if (BAL >= 50) {
//     console.log('"Kafi');
// } else {
//     console.log('"Zəif"');
// }



// const username = "admin";
// const password = "12124";

// if (username === 'admin') {
//     if (password === '1234') {
//         console.log('“Giriş uğurlu!”')
//     } else {
//         console.log('“Giriş uğursuz!”');
//     }
// } else {
//     console.log('“Giriş uğursuz!”');
// }



// const age1 = 66;



// if (age1 <= 6) {
//     console.log("“Endirimli bilet!”");
// } else if (age1 >= 65) {
//     console.log("“Endirimli bilet!”");
// } else {
//     console.log('“Tam qiymət!”');
// }




let side1 = 10;
let side2 = 10;
let side3 = 10;


//Task1

if (side1 < side2 + side3) {
    console.log('bele ucbucaq var');
    if (side1 ** 2 + side2 ** 2 === side3 ** 2 || side1 ** 2 + side3 ** 2 === side2 ** 2 || side2 ** 2 + side3 ** 2 === side1 ** 2) {
        console.log('duzbucaqli ucbucag');
    } else if (side1 ** 2 + side2 ** 2 < side3 ** 2 || side1 ** 2 + side3 ** 2 < side2 ** 2 || side2 ** 2 + side3 ** 2 < side1 ** 2) {
        console.log('korbucaqli ucbucag');
    } else {
        console.log('itibucaqli');
    }
    if (side1 === side2) {
        if (side2 === side3) {
            console.log('beraberterefli');
        } else {
            console.log('beraberyanli');
        }
    } else {
        console.log('muxtelifterefli');
    }

} else {
    console.log('bele ucbucag yoxdur');
}



//Task2 


const gun = 13;
const ay = 9;



if (ay > 0 && ay <= 12 && gun > 0) {
    switch (ay) {
        case 1:

            if (gun <= 31) {
                if (gun <= 19) {
                    console.log('Oglaq')
                } else if (gun >= 20) {
                    console.log('Dolça')
                }
            } else {
                console.log('bele gun yoxdu sayti dondurma');
            }
            break;
        case 2:
            if (gun <= 29) {
                if (gun <= 18) {
                    console.log('Dolça')
                } else if (gun >= 19) {
                    console.log("Baliqlar");
                }
            } else {
                console.log('bele gun yoxdu sayti dondurma');
            }
            break;
        case 3:

            if (gun <= 31) {
                if (gun <= 20) {
                    console.log("Baliqlar");
                } else if (gun >= 21) {
                    console.log("Qoch");
                }
            } else {
                console.log('bele gun yoxdu sayti dondurma');
            }

            break;
        case 4:

            if (gun <= 30) {
                if (gun <= 19) {
                    console.log("Qoch");
                } else if (gun >= 20) {
                    console.log('Buga')
                }
            } else {
                console.log('bele gun yoxdu sayti dondurma');
            }

            break;
        case 5:

            if (gun <= 30) {
                if (gun <= 20) {
                    console.log('Buga')
                } else if (gun >= 21) {
                    console.log('Ekizler')
                }
            } else {
                console.log('bele gun yoxdu sayti dondurma');
            }

            break;
        case 6:

            if (gun <= 30) {
                if (gun <= 20) {
                    console.log('Ekizler')
                } else if (gun >= 21) {
                    console.log('Xerceng')
                }
            } else {
                console.log('bele gun yoxdu sayti dondurma');
            }

            break;
        case 7:
            if (gun <= 31) {
                if (gun <= 22) {
                    console.log('Xerceng')
                } else if (gun >= 23) {
                    console.log('Shir')
                }
            } else {
                console.log('bele gun yoxdu sayti dondurma');
            }
            break;
        case 8:
            if (gun <= 31) {
                if (gun <= 22) {
                    console.log('Shir')
                } else if (gun >= 23) {
                    console.log('Qiz')
                }
            } else {
                console.log('bele gun yoxdu sayti dondurma');
            }
            break;
        case 9:
            if (gun <= 30) {
                if (gun <= 23) {
                    console.log('Qiz')
                } else if (gun >= 23) {
                    console.log("Terezi");
                }
            } else {
                console.log('bele gun yoxdu sayti dondurma');
            }

            break;
        case 10:
            if (gun <= 30) {
                if (gun <= 22) {
                    console.log("Terezi");
                } else if (gun >= 23) {
                    console.log("Eqreb");
                }
            } else {
                console.log('bele gun yoxdu sayti dondurma');
            }

            break;
        case 11:
            if (gun <= 30) {
                if (gun <= 21) {
                    console.log("Eqreb");
                } else if (gun >= 22) {
                    console.log("Oxatan");
                }
            } else {
                console.log('bele gun yoxdu sayti dondurma');
            }

            break;
        case 12:
            if (gun <= 31) {
                if (gun <= 21) {
                    console.log("Oxatan");
                } else if (gun >= 22) {
                    console.log("Oglaq");
                }
            } else {
                console.log('bele gun yoxdu sayti dondurma');
            }
    }
} else {
    console.log('bele ay ve ya gun yoxdur');
}



