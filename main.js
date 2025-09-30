function formattedPhone(phone) {

    phone = phone.replace(/\D/g, '');

    if (phone.startsWith('380') && phone.length === 12) {
        phone = '+' + phone;
    } else if (phone.startsWith('0') && phone.length === 10) {
        phone = '+38' + phone;
    } else if (phone.startsWith('80') && phone.length === 11) {
        phone = '+3' + phone;
    } else if (phone.startsWith('+380') && phone.length === 13) {
    } else {
        return '❌ Неправильний формат номера';
    }

    if (phone.length !== 13) {
        return '❌ Неправильна кількість цифр у номері';
    }

    let code = phone.slice(3, 6);
    let part1 = phone.slice(6, 9);
    let part2 = phone.slice(9, 11);
    let part3 = phone.slice(11);

    return `+38 (${code}) ${part1}-${part2}-${part3}`;
}

function runPhoneFormatter() {
    let input = prompt("Введіть номер телефону у форматі: +380XXXXXXXXX, 380XXXXXXXXX, 0XXXXXXXXX або 80XXXXXXXXX");
    let result = formattedPhone(input);
    alert(result);
}
