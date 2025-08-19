const calculadora = require("./calculadora")

test("A soma de 2 + 2 deve ser igual a 4",function(){

    const result = 2 + 2
    expect(result).toBe(4)
})

test("a multiplicaçãode de 2 * 3 deve ser 6", function(){
    
    expect(2 * 3).toBe(6)
})

test("Verificando a função d somar",function(){

    const result = calculadora.somar()

    expect(result).toBe(18)
    
})

