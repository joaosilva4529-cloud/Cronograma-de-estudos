const prompt = require("prompt-sync")()

console.log("================================") //menu enterativo que vai aparecer para o cliente
console.log("       CRONOGRAMA DE ESTUDOS")
console.log("================================")

console.log("Bem-vindo ao seu cronograma de estudos!")
console.log("Aqui voce pode consultar suas materias e horarios") 
//descrição rapida
let continuar = prompt("Deseja conferir seus dias de estudo?")

while (continuar !== "sim" && continuar !== "nao") { //o ! serve para
    console.log("Resposta invalida! Digite")
    continuar = prompt("Deseja continuar? (sim/nao)")
}

if (continuar === "nao") {
    console.log("Programa encerrado. Bons estudos!")
} else { //Se eu digitar não o progama ensserra caso alcontrário eu avanço

let opcao
//opçoes com numeros em vez de sim ou não
do {
    console.log("========== MENU ==========") //2º menu enterativo
    console.log("1 - Ver dias de estudo")
    console.log("2 - Ver horarios de estudo")
    console.log("3 - Sair do programa")

    opcao = prompt("Escolha uma opcao")

    if (opcao === "1") {

        let dia = prompt("Digite o dia da semana") //pergunta o dia e descreve oque sera estudado

        if (dia === "segunda") {
        console.log("Materia: Matematica")
        console.log("Estudar função quadratica, porcentagem, leitura e calcude gráficos e potenciação ")
        } else if (dia === "terca") {
        console.log("Materia: Portugues")
        console.log("Estudar gramatica e interpretacao de texto")
        } else if (dia === "quarta") {
        console.log("Materia: Historia")
        console.log("História Egípcia, Período pre-Homérico, guerra de Tróia, arte e mitologia de cada época citada")
        } else if (dia === "quinta") {
        console.log("Materia: html e css")
        console.log("Reveja a funcionabilidade das tags mais complicadas, criação e manipulação de bjetos ex-> cartões que girão, estilisamentos dos sites, domínio e hospedagem")
        } else if (dia === "sexta") {
        console.log("Materia: Geografia")
        console.log("dominios morfocimáticos")
        } else if (dia === "sabado") {
        console.log("Materia: Revisao geral")
        console.log("Revisar todas as materias da semana")
        } else if (dia === "domingo") {
        console.log("Domingo e dia de descanso!")
        } else {
        console.log("Dia invalido ó, Tente novamente")
        }

        } else if (opcao === "2") {    //praticamente que esta em cima porém com os horários

            let dia = prompt("Digite o dia para consultar o horario")

            if (dia === "segunda") {
                console.log("Horario: das 14:00 ate as 15:30 ja ta bom")
            } else if (dia === "terca") {
                console.log("Horario: de 14:00 ate 15:00")
            } else if (dia === "quarta") {
                console.log("Horario: 15:00 ate 16:00")
            } else if (dia === "quinta") {
                console.log("Horario: 14:00 ate 15:30")
            } else if (dia === "sexta") {
                console.log("Horario: 14:00 ate 15:00")
            } else if (dia === "sabado") {
                console.log("Horario: a partir das 09:00 ate mei dia ó")
            } else if (dia === "domingo") {
                console.log("O caba tem que descançar ne?")
            } else {
                console.log("Dia invalido! Tente novamente")
            }

        } else if (opcao === "3") {
            console.log("Programa encerrando...")
        } else {
            console.log("Opcao invalida! Escolha 1, 2 ou 3")
        }

    } while (opcao !== "3") //Se o wile der falsso o prgama fecha ! troca os valores 

const resumo =`
===== Resumo do cronograma =====

Segunda-feira: Matematica
Terca-feira: Portugues
Quarta-feira: Historia
Quinta-feira: Desenvolvimento de sites
Sexta-feira: Geografia
Sabado: Revisao geral
Domingo: Descanso
`

console.log(resumo)
} //acabou
