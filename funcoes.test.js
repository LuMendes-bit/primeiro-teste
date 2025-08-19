const funcao = require("./funcoes")

test("Verificando a função de obterNome",function(){

    const result = funcao.obterNome()
    expect(result).toBe("Ana")
})

test("Verificando a função de somar",function(){

    const result = funcao.somar()
    expect(result).toBe(8)
})

test("Verificando a função de multiplicar",function(){

    const result = funcao.multiplicar()
    expect(result).toBe(8)
})

test("Verificando a função de dividir",function(){

    const result = funcao.dividir()
    expect(result).toBe(5)
})

test("Verificando a função de obterIdade",function(){

    const result = funcao.obterIdade()
    expect(result).toBe(20)
})