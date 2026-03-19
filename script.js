function calcular() {

    let salario = parseFloat(document.getElementById("salario").value);

    if (isNaN(salario)) {
        alert("Digite um salário válido");
        return;
    }

    let inss = calcularINSS(salario);
    let base = salario - inss;
    let irrf = calcularIRRF(base);
    let liquido = salario - inss - irrf;

    document.getElementById("inss").value = inss.toFixed(2);
    document.getElementById("irrf").value = irrf.toFixed(2);
    document.getElementById("liquido").value = liquido.toFixed(2);

    if (irrf === 0) {
        document.getElementById("mensagem").innerText =
        "Você está isento de Imposto de Renda em 2026!";
    } else {
        document.getElementById("mensagem").innerText = "";
    }
}

function calcularINSS(salario) {

    let inss = 0;

    if (salario > 0) {
        let faixa1 = Math.min(salario, 1621.00);
        inss += faixa1 * 0.075;
    }

    if (salario > 1621.00) {
        let faixa2 = Math.min(salario, 2902.84) - 1621.00;
        inss += faixa2 * 0.09;
    }

    if (salario > 2902.84) {
        let faixa3 = Math.min(salario, 4354.27) - 2902.84;
        inss += faixa3 * 0.12;
    }

    if (salario > 4354.27) {
        let faixa4 = salario - 4354.27;
        inss += faixa4 * 0.14;
    }

    // Teto do INSS 2026
    if (inss > 988.09) {
        inss = 988.09;
    }

    return inss;
}

function calcularIRRF(base) {

    if (base <= 5000) {
        return 0;
    }

    let excedente = base - 5000;
    return excedente * 0.275;
}