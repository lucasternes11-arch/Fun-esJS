const turma = []

function definirSituacao(situacao) {
    const nome = document.getElementById('iptNome').value
    const n1 = Number(document.getElementById('iptNota1').value)
    const n2 = Number(document.getElementById('iptNota2').value)
    console.log(nome, n1, n2)

    const media = (n1 + n2) / 2

    console.log(media)

    if (media >= 7.0) {situacao = 'Aprovado'}
    else if (media >= 5.0 && media < 7.0) {situacao = 'Recuperação'}
    else {situacao = 'Reprovado'}

    console.log(situacao)

    const aluno = {
        Nome: nome,
        Nota1: n1,
        Nota2: n2,
        Média: media,
        Situação: situacao
    }

    turma.push(aluno)
}

function cadastrarAluno() {
    const button = document.querySelector('#btnCadastrar')

    button.addEventListener('click', definirSituacao)

}

cadastrarAluno()

function renderizarTabela() {
    
}