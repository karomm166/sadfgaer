document.addEventListener("DOMContentLoaded", function () {
    var mator = document.querySelector("#mator");
    var distancia = document.querySelector("#km");
    var power = document.querySelector("#power");
    var speed = document.querySelector("#speed");
    var btn = document.querySelector("#btnResult");
    var resultaat = document.querySelector("#resultaat");
    var afto2 = document.querySelector("#afto2");
    if (!mator || !distancia || !power || !speed || !btn || !resultaat || !afto2) {
        console.error("Error");
        return;
    }
    var Engines = /** @class */ (function () {
        function Engines(hp, maxSpeed) {
            this.hp = hp;
            this.maxSpeed = maxSpeed;
        }
        return Engines;
    }());
    ;
    var enginesCatalog = {
        V2: new Engines(150, 180),
        V3: new Engines(100, 200),
        V4: new Engines(200, 220),
        V6: new Engines(400, 250),
        V8: new Engines(700, 320),
        V10: new Engines(800, 350),
        V12: new Engines(1000, 400),
    };
    mator.addEventListener("input", function () {
        var enginesType = mator.value.toUpperCase();
        var engin = enginesCatalog[enginesType];
        if (engin) {
            power.value = "".concat(engin.hp, " Hp");
            speed.max = String(engin.maxSpeed);
            speed.placeholder = "".concat(engin.maxSpeed, " km/h");
        }
        else {
            power.value = "";
            speed.max = "0";
            speed.placeholder = "Unknown engine";
        }
    });
    var Car = /** @class */ (function () {
        function Car(engine, distance, speed) {
            this.engine = engine;
            this.distance = distance;
            if (speed > engine.maxSpeed) {
                throw new Error("Speed ".concat(speed, " exceeds max speed ").concat(engine.maxSpeed));
            }
            this.speed = speed;
        }
        Car.prototype.calculateTravelTime = function () {
            return this.distance / this.speed;
        };
        Car.prototype.animateMovement = function (element, onFinish) {
            var taracutyunPx = this.distance * 20;
            var maxWidth = window.innerWidth - element.offsetWidth - 10;
            var maxPosition = Math.min(taracutyunPx, maxWidth);
            var milivarkyan = (this.distance / this.speed) * 1000;
            var qayl = 20;
            var qaylAnimatia = milivarkyan / qayl;
            var qayleriQanak = taracutyunPx / qaylAnimatia;
            var currentPosition = 0;
            var time = setInterval(function () {
                currentPosition += qayleriQanak;
                if (currentPosition >= maxPosition) {
                    currentPosition = maxPosition;
                    clearInterval(time);
                    if (onFinish)
                        onFinish();
                }
                element.style.transform = "translateX(".concat(currentPosition, "px)");
            }, qayl);
        };
        return Car;
    }());
    btn.addEventListener("click", function () {
        var engineType = mator.value.toUpperCase();
        var engine = enginesCatalog[engineType];
        var distance = Number(distancia.value);
        var speedVal = Number(speed.value);
        if (!engine) {
            alert("Unknown engine");
            return;
        }
        if (distance <= 0 || speedVal <= 0) {
            alert("Please enter valid distance and speed");
            return;
        }
        try {
            var car = new Car(engine, distance, speedVal);
            resultaat.textContent = "Travel time: ".concat(distance, " km, ").concat(speedVal, " km/h, => ").concat(car.calculateTravelTime().toFixed(2), " hours");
            car.animateMovement(afto2, function () {
                mator.value = "";
                distancia.value = "";
                power.value = "";
                speed.value = "";
            });
        }
        catch (error) {
            if (error instanceof Error) {
                alert(error.message);
            }
            else {
                alert("unknow error");
            }
        }
        ;
    });
});
