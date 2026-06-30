import inquirer from "inquirer";
import chalk from "chalk";

class Calculadora {
    constructor(num1, num2) {
        this.num1 = num1;
        this.num2 = num2;
    }

    sumar() {
        return this.num1 + this.num2;
    }

    restar() {
        return this.num1 - this.num2;
    }

    multiplicar() {
        return this.num1 * this.num2;
    }

    dividir() {
        if (this.num2 === 0) {
            return "Error: No se puede dividir entre cero.";
        }
        return this.num1 / this.num2;
    }
}

async function pedirNumeros() {
    const respuestas = await inquirer.prompt([
        {
            type: "number",
            name: "num1",
            message: "Ingrese el primer número:"
        },
        {
            type: "number",
            name: "num2",
            message: "Ingrese el segundo número:"
        }
    ]);

    return respuestas;
}

async function main() {
    let salir = false;

    console.clear();
    console.log(chalk.blue.bold());
    console.log(chalk.blue.bold("CALCULADORA"));
    console.log(chalk.blue.bold());

    while (!salir) {

       const { opcion } = await inquirer.prompt([
    {
        type: "select",
        name: "opcion",
        message: "Seleccione una operación:",
        choices: [
            { name: "➕ Sumar", value: "Sumar" },
            { name: "➖ Restar", value: "Restar" },
            { name: "✖ Multiplicar", value: "Multiplicar" },
            { name: "➗ Dividir", value: "Dividir" },
            { name: "🚪 Salir", value: "Salir" }
        ]
    }
]);

        if (opcion === "Salir") {
            console.log(chalk.yellow("\n¡Gracias por usar la calculadora!"));
            salir = true;
            continue;
        }

        const { num1, num2 } = await pedirNumeros();

        const calculadora = new Calculadora(num1, num2);

        let resultado;

        switch (opcion) {
            case "Sumar":
                resultado = calculadora.sumar();
                break;

            case "Restar":
                resultado = calculadora.restar();
                break;

            case "Multiplicar":
                resultado = calculadora.multiplicar();
                break;

            case "Dividir":
                resultado = calculadora.dividir();
                break;
        }

        console.log(chalk.green(`\nResultado: ${resultado}\n`));
    }
}

main();