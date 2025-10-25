async function conselhoNovo() {
    document.getElementById("btn").value
    DadosApi()
}

async function DadosApi() {
    let dados = await fetch(`https://api.adviceslip.com/advice`).then(res => res.json())
    console.log(dados)
    trocaDados(dados)
}

async function trocaDados(dados) {
    let adviceOriginal = dados.slip.advice
    let traducao = await traduzirTexto(adviceOriginal)
    document.getElementById("advice").textContent = traducao
}

async function traduzirTexto(texto) {
    let url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(texto)}&langpair=en|pt`
    let res = await fetch(url)
    let dados = await res.json()
    return dados.responseData.translatedText
}
