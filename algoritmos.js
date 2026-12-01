async function ordenarBurbuja(numeros, mostrarPaso) {

    let comparaciones = 0;
    let intercambios = 0;

    for (let i = 0; i < numeros.length - 1; i++) {

        for (let j = 0; j < numeros.length - 1 - i; j++) {

            comparaciones++;

            await mostrarPaso(numeros, comparaciones,
                intercambios, j, j + 1, "comparando");

            if (numeros[j] > numeros[j + 1]) {

                let auxiliar = numeros[j];
                numeros[j] = numeros[j + 1];
                numeros[j + 1] = auxiliar;

                intercambios++;

                await mostrarPaso(numeros, comparaciones,
                    intercambios, j, j + 1, "intercambiando");
            }
        }
    }

    return {
        numeros,
        comparaciones,
        intercambios
    };
}

async function ordenarSeleccion(numeros, mostrarPaso) {

    let comparaciones = 0;
    let intercambios = 0;

    for (let i = 0; i < numeros.length - 1; i++) {

        let minimo = i;

        for (let j = i + 1; j < numeros.length; j++) {

            comparaciones++;

            await mostrarPaso(numeros, comparaciones,
                intercambios, j, minimo, "comparando");

            if (numeros[j] < numeros[minimo]) {
                minimo = j;
            }
        }

        if (minimo !== i) {

            let auxiliar = numeros[i];
            numeros[i] = numeros[minimo];
            numeros[minimo] = auxiliar;

            intercambios++;

            await mostrarPaso(numeros, comparaciones,
                intercambios, i, minimo, "intercambiando");
        }
    }

    return {
        numeros,
        comparaciones,
        intercambios
    };
}

async function ordenarInsercion(numeros, mostrarPaso) {

    let comparaciones = 0;
    let intercambios = 0;

    for (let i = 1; i < numeros.length; i++) {

        let j = i;

        while (j > 0) {

            comparaciones++;

            await mostrarPaso(numeros, comparaciones,
                intercambios, j, j - 1, "comparando");

            if (numeros[j] < numeros[j - 1]) {

                let auxiliar = numeros[j];
                numeros[j] = numeros[j - 1];
                numeros[j - 1] = auxiliar;

                intercambios++;

                await mostrarPaso(numeros, comparaciones,
                    intercambios, j, j - 1, "intercambiando");

                j--;

            } else {
                break;
            }
        }
    }

    return {
        numeros,
        comparaciones,
        intercambios
    };
}