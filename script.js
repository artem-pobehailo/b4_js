//  Створи об'єкт, що описує автомобіль (виробник, модель, рік випуску, середня швидкість, обсяг паливного баку, середня витрата палива на 100 км., водії), і наступні методи для роботи з цим об'єктом:
// Метод, який виводить на екран інформацію про автомобіль.
// Додавання ім’я водія у список
// Перевірка водія на наявність його ім’я у списку
// Підрахунок необхідного часу та кількості палива для подолання переданої відстані з середньою швидкістю. Враховуй, що через кожні 4 години дороги водієві необхідно робити перерву на 1 годину.
// Норма

const auto = {
  manufacturer: "Hyundai",
  model: "Accent",
  year: 2008,
  average_speed: 90,
  fuel_tank_volume: 40,
  average_fuel_consumption_per_100km: 11,
  drivers: ["Artem"],
  showInfo() {
    console.log(`Виробник: ${this.manufacturer}`);
    console.log(`Модель: ${this.model}`);
    console.log(`Рік випуску: ${this.year}`);
    console.log(`Середня швидкість: ${this.average_speed} км/год`);
    console.log(`Об'єм баку: ${this.fuel_tank_volume} л`);
    console.log(
      `Витрата палива: ${this.average_fuel_consumption_per_100km} л/100км`,
    );
    console.log(`Водії: ${this.drivers.join(", ")}`);
  },
  addDrivers(driverName) {
    this.drivers.push(driverName);
  },
  haveDrivers(driverName) {
    return this.drivers.includes(driverName);
  },
  trip(distance) {
    const tank = (distance / 100) * this.average_fuel_consumption_per_100km;
    const time = distance / this.average_speed;
    const breakTime = Math.floor(time / 4);
    const totalTime = time + breakTime;

    console.log(`--- Розрахунок поїздки на ${distance} км ---`);
    console.log(`Палива потрібно: ${tank.toFixed(1)} л`);
    console.log(`Часу всього (з перервами): ${totalTime.toFixed(1)} год`);

    return {
      fuel: tank.toFixed(1),
      time: totalTime.toFixed(1),
    };
  },
};

auto.showInfo();

auto.addDrivers("Oleg");
console.log("Чи є в списку Artem?", auto.haveDrivers("Artem"));

auto.trip(700);

// Норма

// Створити об'єкт, що описує час (години, хвилини, секунди), і такі функції для роботи з цим об'єктом:
// Для виведення часу на екран.
// Зміни часу на передану кількість секунд.
// Зміни часу на передану кількість хвилин.
// Зміни часу на передану кількість годин.
// Враховуйте, що в останніх 3-х функціях, при зміні однієї частини часу, може змінитися і інша. Наприклад: якщо до часу «20:59:45» додати 30 секунд, то повинно вийти «21:00:15», а не «20:59:75». Також потрібно передбачити можливість того що користувач може передати 150 секунд, або 75 хвилин.

const fullTime = {
  hous: 1,
  min: 1,
  sec: 1,

 
  show() {
  
    const h = String(this.hous).padStart(2, '0');
    const m = String(this.min).padStart(2, '0');
    const s = String(this.sec).padStart(2, '0');
    console.log(`${h}:${m}:${s}`);
  },

 
  addSeconds(s) {
   
    let totalSec = this.hous * 3600 + this.min * 60 + this.sec;
        totalSec += s;


 
    let daySeconds = totalSec % 86400; 
    this.hous = Math.floor(daySeconds / 3600);
    

    let remainingSecAfterHours = daySeconds % 3600;
    this.min = Math.floor(remainingSecAfterHours / 60);
    
    
    this.sec = remainingSecAfterHours % 60;
  },

  addMin(m) {

    this.addSeconds(m * 60);
  },

  addH(h) {
 
    this.addSeconds(h * 3600);
  }
};



fullTime.show(); 

console.log("Додаємо 30 секунд:");
fullTime.addSeconds(30);
fullTime.show(); 

console.log("Додаємо 75 хвилин:");
fullTime.addMin(75);
fullTime.show(); 

console.log("Додаємо 22 години (перехід через добу):");
fullTime.addH(22);
fullTime.show(); 
  
