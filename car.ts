document.addEventListener("DOMContentLoaded", () => {

    const mator = document.querySelector<HTMLInputElement>("#mator");
    const distancia = document.querySelector<HTMLInputElement>("#km");
    const power = document.querySelector<HTMLInputElement>("#power");
    const speed = document.querySelector<HTMLInputElement>("#speed");
    const btn = document.querySelector<HTMLButtonElement>("#btnResult");
    const resultaat = document.querySelector<HTMLElement>("#resultaat");
    const afto2 = document.querySelector<HTMLElement>("#afto2");

    

    if (!mator || !distancia || !power || !speed || !btn || !resultaat || !afto2) {
        console.error("Error");
        return;
    }

    class Engines {
        hp: number;
        maxSpeed: number;
        constructor(hp: number, maxSpeed: number) {
            this.hp = hp;
            this.maxSpeed = maxSpeed;
        }
    };
    const enginesCatalog: { [key: string]: Engines } = {
        V2: new Engines(150, 180),
        V3: new Engines(100, 200),
        V4: new Engines(200, 220),
        V6: new Engines(400, 250),
        V8: new Engines(700, 320),
        V10: new Engines(800, 350),
        V12: new Engines(1000, 400),
    };
    mator.addEventListener("input", () => {
        const enginesType = mator.value.toUpperCase();
        const engin = enginesCatalog[enginesType];

        if (engin) {
            power.value = `${engin.hp} Hp`;
            speed.max = String(engin.maxSpeed);
            speed.placeholder = `${engin.maxSpeed} km/h`
        } else {
            power.value = "";
            speed.max = "0";
            speed.placeholder = "Unknown engine";
        }
    });

    class Car {
        engine: Engines;
        distance: number;
        speed: number

        constructor(engine: Engines, distance: number, speed: number) {
            this.engine = engine;
            this.distance = distance;

            if (speed > engine.maxSpeed) {
                throw new Error(`Speed ${speed} exceeds max speed ${engine.maxSpeed}`);
            }
            this.speed = speed;
        }
        calculateTravelTime(): number {
            return this.distance / this.speed
        }



        animateMovement(element: HTMLElement, onFinish?: () => void) {

            const taracutyunPx = this.distance * 20;

            const maxWidth = window.innerWidth - element.offsetWidth - 10;

            const maxPosition = Math.min(taracutyunPx, maxWidth)

            const milivarkyan = (this.distance / this.speed) * 1000;

            const qayl = 20;
            const qaylAnimatia = milivarkyan / qayl;
            const qayleriQanak = taracutyunPx / qaylAnimatia;

            let currentPosition = 0;


            const time = setInterval(() => {
                currentPosition += qayleriQanak;

                if (currentPosition >= maxPosition) {
                    currentPosition = maxPosition;
                    clearInterval(time)
                    if (onFinish) onFinish();
                }


                element.style.transform = `translateX(${currentPosition}px)`
            }, qayl);

        }
    }


    btn.addEventListener("click", () => {
        const engineType = mator.value.toUpperCase();
        const engine = enginesCatalog[engineType];
        const distance = Number(distancia.value);
        const speedVal = Number(speed.value);

        if (!engine) {
            alert("Unknown engine");
            return;
        } if (distance <= 0 || speedVal <= 0) {
            alert("Please enter valid distance and speed");
            return;
        } try {
            const car = new Car(engine, distance, speedVal);

            resultaat.textContent = `Travel time: ${distance} km, ${speedVal} km/h, => ${car.calculateTravelTime().toFixed(2)} hours`;

            car.animateMovement(afto2, () => {

                mator.value = "";
                distancia.value = "";
                power.value = "";
                speed.value = "";

            })
        } catch (error) {
            if (error instanceof Error) {
                alert(error.message)
            } else {
                alert("unknow error")
            }
        };

    });
})
