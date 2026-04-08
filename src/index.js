const { somar, transformarMaiusculo } = require('./processador') // requirindo minhas variavel const do processador pra minha pasta atual;

const fs = require('fs'); //nativo  permite ler, criar e editar arquivos
const path = require('path');//nativo  ajuda a lidar com caminhos de pastas de forma segura

// exemplo de pacote externo sendo importado/require (npm install cor)
const colors = require('colors')
    const caminhoArquivo = path.join(__dirname, '..', 'data.txt');
    console.log("iniciando arquivo...");

    fs.readFile(caminhoArquivo, 'utf-8', (err, data) => {
        if (err) {
            console.error('Erro ao ler o arquivo:', err.message)
            return
        }
        const MensagemResultado = transformarMaiusculo(data);
        console.log('Conteudo processado:', MensagemResultado)
  
    })

const resultado = somar(5,8)
console.log(String(resultado).green) // o pacote de cor e aplicado apenas pra string, entrao transforrmei em string primeiro

//imprimindo na tela minha string usando minha variavel;
console.log(transformarMaiusculo("faz o l").green) 
console.log(transformarMaiusculo("de luladrão").red)