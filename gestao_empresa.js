class Telefone {
    constructor(ddd, numero) {
        this.ddd = ddd;
        this.numero = numero;
    }
    // Métodos para caixa alta e baixa
    get dddUC() { return String(this.ddd).toUpperCase(); }
    get dddLC() { return String(this.ddd).toLowerCase(); }
    get numeroUC() { return String(this.numero).toUpperCase(); }
    get numeroLC() { return String(this.numero).toLowerCase(); }
}

class Endereco {
    constructor(estado, cidade, rua, numero) {
        this.estado = estado;
        this.cidade = cidade;
        this.rua = rua;
        this.numero = numero;
    }
    get estadoUC() { return this.estado.toUpperCase(); }
    get estadoLC() { return this.estado.toLowerCase(); }
    get cidadeUC() { return this.cidade.toUpperCase(); }
    get cidadeLC() { return this.cidade.toLowerCase(); }
    get ruaUC() { return this.rua.toUpperCase(); }
    get ruaLC() { return this.rua.toLowerCase(); }
    get numeroUC() { return String(this.numero).toUpperCase(); }
    get numeroLC() { return String(this.numero).toLowerCase(); }
}

class Cliente {
    #cpf; // Atributo privado
    constructor(nome, cpf, endereco) {
        this.nome = nome;
        this.#cpf = cpf;
        this.endereco = endereco;
        this.telefones = new Set(); // Conjunto de telefones
    }
    get cpf() { return this.#cpf; }
    get cpfUC() { return this.#cpf.toUpperCase(); }
    get cpfLC() { return this.#cpf.toLowerCase(); }
    get nomeUC() { return this.nome.toUpperCase(); }
    get nomeLC() { return this.nome.toLowerCase(); }

    detalhe() {
        let out = `Nome: ${this.nome}\n`;
        out += `Estado: ${this.endereco.estado} cidade: ${this.endereco.cidade} rua: ${this.endereco.rua} numero: ${this.endereco.numero}\n`;
        this.telefones.forEach(t => {
            out += `ddd: ${t.ddd} numero: ${t.numero}\n`;
        });
        return out;
    }
}

class Empresa {
    #cnpj; // Atributo privado
    constructor(razaoSocial, nomeFantasia, cnpj, endereco) {
        this.razaoSocial = razaoSocial;
        this.nomeFantasia = nomeFantasia;
        this.#cnpj = cnpj;
        this.endereco = endereco;
        this.clientes = new Set();
        this.telefones = new Set();
    }
    get cnpj() { return this.#cnpj; }
    get cnpjUC() { return this.#cnpj.toUpperCase(); }
    get cnpjLC() { return this.#cnpj.toLowerCase(); }
    get razaoSocialUC() { return this.razaoSocial.toUpperCase(); }
    get razaoSocialLC() { return this.razaoSocial.toLowerCase(); }
    get nomeFantasiaUC() { return this.nomeFantasia.toUpperCase(); }
    get nomeFantasiaLC() { return this.nomeFantasia.toLowerCase(); }

    detalhe() {
        let out = `Razão Social: ${this.razaoSocial}\n`;
        out += `Nome fantasia: ${this.nomeFantasia}\n`;
        out += `----------------\n`;
        this.clientes.forEach(c => {
            out += c.detalhe() + "\n";
        });
        return out;
    }
}

// --- TESTE E VALIDAÇÃO (Parte 2 e 3) ---
const empEnd = new Endereco("SP", "São José dos Campos", "Av. Paulista", "1000");
const empresa = new Empresa("ABC LTDA", "Mercado Online", "12.345.678/0001-99", empEnd);
empresa.telefones.add(new Telefone("11111111", "22222222"));
empresa.telefones.add(new Telefone("11111111", "33333333"));

const nomes = ["João", "Gabriel", "Barbara", "Márcia", "Carlos"];
const ruas = ["Av Andrômeda", "Av Andrômeda", "Av São João", "Av Andrômeda", "Rua Central"];
const numeros = [987, 412, 789, 452, 123];

nomes.forEach((nome, i) => {
    const end = new Endereco("SP", "São José dos Campos", ruas[i], numeros[i]);
    const cli = new Cliente(nome, `111.222.333-0${i}`, end);
    cli.telefones.add(new Telefone("99999999", "99999999"));
    cli.telefones.add(new Telefone("88888888", "88888888"));
    empresa.clientes.add(cli);
});

console.log(empresa.detalhe());

//https://wwẉ.clonacartao.com
//https://wwẉ.clonacartao.com