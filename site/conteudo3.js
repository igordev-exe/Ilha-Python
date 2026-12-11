(() => {
const r = String.raw;
window.MUNDOS = window.MUNDOS || [];
window.MUNDOS.push(
/* ================= MUNDO 8 ================= */
{ id: 'm8', nome: 'Erros e arquivos', curto: 'Erros e arquivos',
  desc: 'Programas de verdade lidam com o inesperado: entradas erradas, arquivos que não existem. Aqui você aprende a tratar erros e a ler e gravar arquivos.',
  licoes: [
  { id: 'm8l1', titulo: 'try e except', min: 10, passos: [
    { t: 'teoria', h: 'Plano B para quando algo dá errado', b: `<p>Quando algo dá errado, o Python lança uma <b>exceção</b> (ValueError, ZeroDivisionError...). Com <code>try</code>/<code>except</code> você captura e reage, em vez de o programa quebrar.</p><ul><li>Capture tipos <b>específicos</b>: <code>except ValueError:</code></li><li><code>else:</code> roda se não deu erro; <code>finally:</code> roda sempre</li><li>Padrão clássico: <code>while True</code> + <code>try</code> até a entrada ser válida</li></ul>`,
      code: r`while True:
    try:
        n = int(input("Divisor: "))
        print(100 / n)
        break
    except ValueError:
        print("Isso não é um número inteiro.")
    except ZeroDivisionError:
        print("Não dá para dividir por zero.")`, stdin: ['abc', '0', '4'] },
    { t: 'prever', code: r`try:
    x = int("12a")
    print("ok")
except ValueError:
    print("erro")
finally:
    print("fim")`, o: ['erro\nfim', 'ok\nfim', 'erro', 'ok\nerro\nfim'], a: 0, e: 'int("12a") falha antes do print("ok"), pula para o except, e o finally roda de qualquer jeito.' },
    { t: 'quiz', q: 'Por que evitar um except que captura tudo (except: ou except Exception:) em volta de muito código?', o: ['Esconde bugs que você nem sabia que existiam', 'Deixa o programa mais lento', 'Não é permitido em Python', 'Faz o programa fechar'], a: 0, e: 'Capture só o erro que você espera e sabe tratar. O resto deve aparecer para ser corrigido.' },
    { t: 'desafio', h: 'Conversão segura', q: `<p>Escreva <code>para_int(texto, padrao=0)</code> que tenta converter <code>texto</code> para int e retorna <code>padrao</code> se não conseguir.</p>`,
      start: r`def para_int(texto, padrao=0):
    pass
`, tests: [{ call: 'para_int("42")', expect: '42' }, { call: 'para_int("x")', expect: '0' }, { call: 'para_int("3.5", -1)', expect: '-1' }, { call: 'para_int(" 7 ")', expect: '7', oculto: true }], req: [{ node: 'Try', msg: 'Use try/except' }],
      dica: ['try: return int(texto)  except ValueError: return padrao'],
      sol: r`def para_int(texto, padrao=0):
    try:
        return int(texto)
    except ValueError:
        return padrao` }
  ]},
  { id: 'm8l2', titulo: 'raise e validação', min: 10, passos: [
    { t: 'teoria', h: 'Você também pode lançar erros', b: `<p>Com <code>raise</code> sua função avisa que recebeu algo inválido: <code>raise ValueError("mensagem")</code>. Quem chama decide o que fazer com <code>try/except ... as e</code>, onde <code>e</code> carrega a mensagem. Funções que falham alto e cedo são muito mais fáceis de depurar.</p>`,
      code: r`def sacar(saldo, valor):
    if valor <= 0:
        raise ValueError("valor deve ser positivo")
    if valor > saldo:
        raise ValueError("saldo insuficiente")
    return saldo - valor

print(sacar(100, 30))
try:
    sacar(100, 500)
except ValueError as e:
    print("Erro:", e)` },
    { t: 'prever', code: r`def f(x):
    if x < 0:
        raise ValueError("negativo")
    return x

try:
    print(f(-1))
except ValueError as e:
    print("pegou:", e)`, o: ['pegou: negativo', '-1', 'negativo', 'pegou: ValueError'], a: 0 },
    { t: 'desafio', h: 'Idade válida', q: `<p>Escreva <code>idade_valida(texto)</code> que retorna a idade como int. Se o texto não for um número inteiro, lance <code>ValueError("não é número")</code>. Se for menor que 0 ou maior que 130, lance <code>ValueError("fora do intervalo")</code>.</p>`,
      start: r`def idade_valida(texto):
    pass
`, tests: [{ call: 'idade_valida("20")', expect: '20' },
        { check: r`try:
    idade_valida("abc")
    assert False, "idade_valida('abc') deveria lançar ValueError"
except ValueError as e:
    assert str(e) == "não é número", "mensagem esperada: não é número; obtida: " + str(e)`, desc: 'Texto não numérico lança ValueError("não é número")' },
        { check: r`try:
    idade_valida("200")
    assert False, "idade_valida('200') deveria lançar ValueError"
except ValueError as e:
    assert str(e) == "fora do intervalo", "mensagem esperada: fora do intervalo; obtida: " + str(e)`, desc: '200 lança ValueError("fora do intervalo")' },
        { check: r`try:
    idade_valida("-1")
    assert False, "deveria lançar"
except ValueError as e:
    assert str(e) == "fora do intervalo"`, desc: 'negativo', oculto: true }],
      dica: ['Converta dentro de um try; no except ValueError, faça raise ValueError("não é número").', 'Depois do try, teste o intervalo e lance o outro erro.'],
      sol: r`def idade_valida(texto):
    try:
        idade = int(texto)
    except ValueError:
        raise ValueError("não é número")
    if idade < 0 or idade > 130:
        raise ValueError("fora do intervalo")
    return idade` }
  ]},
  { id: 'm8l3', titulo: 'Arquivos', min: 12, passos: [
    { t: 'teoria', h: 'Ler e gravar', b: `<p><code>open(nome, modo, encoding="utf-8")</code> abre um arquivo. Modos: <code>"r"</code> ler (padrão), <code>"w"</code> escrever do zero, <code>"a"</code> acrescentar no fim. Use sempre com <code>with</code>: o arquivo é fechado sozinho, mesmo se der erro.</p><p>Aqui no navegador existe um disco virtual, então você pode criar e ler arquivos à vontade. No seu computador é igual.</p>`,
      code: r`with open("gastos.txt", "w", encoding="utf-8") as f:
    f.write("almoço,25.90\n")
    f.write("ônibus,5.50\n")
    f.write("livro,59.00\n")

total = 0
with open("gastos.txt", encoding="utf-8") as f:
    for linha in f:
        item, valor = linha.strip().split(",")
        total += float(valor)
        print(f"{item:<8} R$ {float(valor):>6.2f}")
print(f"Total: R$ {total:.2f}")` },
    { t: 'quiz', q: 'Por que usar with open(...) as f?', o: ['O arquivo é fechado automaticamente, mesmo se der erro', 'A leitura fica mais rápida', 'É a única forma de abrir arquivos', 'Cria um backup do arquivo'], a: 0 },
    { t: 'lacuna', q: 'Complete para acrescentar uma linha no fim do arquivo.', code: r`with ___("notas.txt", "a", encoding="utf-8") as f:
    f.___("9.5\n")`, ans: [['open'], ['write']] },
    { t: 'desafio', h: 'Gravar e somar', q: `<p>Escreva <code>salvar_e_somar(valores, nome)</code> que grava cada número de <code>valores</code> numa linha do arquivo <code>nome</code> e depois <b>lê o arquivo</b> e retorna a soma como float.</p>`,
      start: r`def salvar_e_somar(valores, nome):
    pass
`, tests: [{ call: 'salvar_e_somar([1.5, 2, 3], "a.txt")', expect: '6.5' },
        { check: r`salvar_e_somar([10, 20], "b.txt")
assert open("b.txt").read().split() == ["10", "20"], "o arquivo deveria ter um número por linha"`, desc: 'O arquivo tem um número por linha' }],
      dica: ['Grave com f.write(f"{v}\\n") dentro de um for.', 'Abra de novo para ler e some float(linha) de cada linha.'],
      sol: r`def salvar_e_somar(valores, nome):
    with open(nome, "w", encoding="utf-8") as f:
        for v in valores:
            f.write(f"{v}\n")
    total = 0.0
    with open(nome, encoding="utf-8") as f:
        for linha in f:
            total += float(linha)
    return total` }
  ]},
  { id: 'm8b', titulo: 'Chefão: relatório de gastos', boss: true, min: 20, passos: [
    { t: 'desafio', h: 'Relatório por categoria', q: `<p>Um arquivo CSV tem cabeçalho e linhas <code>data,categoria,valor</code>. Escreva <code>relatorio(nome)</code> que retorna um dicionário <code>{categoria: total}</code> com totais arredondados a 2 casas. Linhas com valor inválido ou vazias devem ser <b>ignoradas</b> sem quebrar o programa.</p><pre class="codigo">data,categoria,valor
2027-01-02,comida,25.5
2027-01-03,transporte,5.5
2027-01-03,comida,10</pre><p>Para o arquivo acima: <code>{'comida': 35.5, 'transporte': 5.5}</code></p>`,
      start: r`def relatorio(nome):
    pass
`, tests: [
        { check: r`open("g.csv", "w", encoding="utf-8").write("data,categoria,valor\n2027-01-02,comida,25.5\n2027-01-03,transporte,5.5\n2027-01-03,comida,10\n")
res = relatorio("g.csv")
assert res == {"comida": 35.5, "transporte": 5.5}, "obtido: " + str(res)`, desc: 'Soma por categoria' },
        { check: r`open("h.csv", "w", encoding="utf-8").write("data,categoria,valor\n2027-02-01,lazer,abc\n\n2027-02-02,lazer,12.345\n2027-02-03,livros,30\n")
res = relatorio("h.csv")
assert res == {"lazer": 12.35, "livros": 30.0}, "obtido: " + str(res)`, desc: 'Ignora linhas inválidas e vazias' }],
      dica: ['Pule a primeira linha (cabeçalho) com next(f) ou um contador.', 'Para cada linha: partes = linha.strip().split(","); se len(partes) != 3, continue; tente float(partes[2]) num try.'],
      sol: r`def relatorio(nome):
    totais = {}
    with open(nome, encoding="utf-8") as f:
        next(f)  # pula o cabeçalho
        for linha in f:
            partes = linha.strip().split(",")
            if len(partes) != 3:
                continue
            data, cat, valor = partes
            try:
                v = float(valor)
            except ValueError:
                continue
            totais[cat] = totais.get(cat, 0) + v
    return {c: round(t, 2) for c, t in totais.items()}` }
  ]}
  ],
  videos: [{"t":"Curso em Vídeo · Mundo 3, aula 23 (Tratamento de erros)","d":"try, except e exceções.","u":"https://www.youtube.com/playlist?list=PLHz_AreHm4dksnH2jVTIVNviIMBVYyFnH"},{"t":"CS50P · Aulas 3 (Exceptions) e 6 (File I/O)","d":"Inglês com legendas.","u":"https://www.youtube.com/playlist?list=PLhQjrBD2T3817j24-GogXmWqO5Q5vYy0V"}] },

/* ================= MUNDO 9 ================= */
{ id: 'm9', nome: 'Objetos', curto: 'Objetos',
  desc: 'Programação orientada a objetos: classes, métodos, métodos especiais, herança e dataclasses. É como bibliotecas como pandas e Django são construídas.',
  licoes: [
  { id: 'm9l1', titulo: 'Classes e objetos', min: 12, passos: [
    { t: 'teoria', h: 'Uma classe é uma fôrma', b: `<p>Uma <b>classe</b> descreve um tipo de coisa: que dados ela guarda (<b>atributos</b>) e o que ela sabe fazer (<b>métodos</b>). Cada <b>objeto</b> criado a partir dela tem seus próprios dados.</p><ul><li><code>__init__</code> roda quando o objeto nasce e prepara os atributos</li><li><code>self</code> é o próprio objeto: <code>self.saldo</code> é o saldo <b>desta</b> conta</li></ul>`,
      code: r`class Conta:
    def __init__(self, titular, saldo=0):
        self.titular = titular
        self.saldo = saldo

    def depositar(self, valor):
        self.saldo += valor

    def extrato(self):
        return f"{self.titular}: R$ {self.saldo:.2f}"

c = Conta("Ana")
c.depositar(150)
print(c.extrato())
outra = Conta("Bia", 50)
print(outra.saldo, c.saldo)` },
    { t: 'prever', code: r`class Contador:
    def __init__(self):
        self.n = 0
    def inc(self):
        self.n += 1

a = Contador()
b = Contador()
a.inc(); a.inc(); b.inc()
print(a.n, b.n)`, o: ['2 1', '3 3', '1 1', '2 2'], a: 0, e: 'Cada objeto tem o seu próprio self.n.' },
    { t: 'quiz', q: 'Para que serve self?', o: ['É o próprio objeto: dá acesso aos atributos e métodos daquela instância', 'É uma palavra reservada que deixa o método mais rápido', 'É o nome da classe', 'É opcional e pode ser apagado'], a: 0 },
    { t: 'desafio', h: 'Retângulo', q: `<p>Crie a classe <code>Retangulo</code> com <code>__init__(self, largura, altura)</code> e os métodos <code>area()</code> e <code>perimetro()</code>.</p>`,
      start: r`class Retangulo:
    pass
`, tests: [{ call: 'Retangulo(3, 4).area()', expect: '12' }, { call: 'Retangulo(3, 4).perimetro()', expect: '14' }, { call: 'Retangulo(1.5, 2).area()', expect: '3.0', oculto: true }],
      dica: ['No __init__: self.largura = largura e self.altura = altura.', 'def area(self): return self.largura * self.altura'],
      sol: r`class Retangulo:
    def __init__(self, largura, altura):
        self.largura = largura
        self.altura = altura

    def area(self):
        return self.largura * self.altura

    def perimetro(self):
        return 2 * (self.largura + self.altura)` }
  ]},
  { id: 'm9l2', titulo: 'Métodos especiais', min: 11, passos: [
    { t: 'teoria', h: 'Ensinando o Python a lidar com seus objetos', b: `<p>Métodos com dois sublinhados de cada lado (<b>dunder</b>) conectam seus objetos aos recursos da linguagem:</p><ul><li><code>__str__</code>: o que o <code>print</code> mostra</li><li><code>__eq__</code>: como <code>==</code> compara</li><li><code>__add__</code>, <code>__mul__</code>: o que <code>+</code> e <code>*</code> fazem</li><li><code>__len__</code>: o que <code>len()</code> devolve</li></ul>`,
      code: r`class Ponto:
    def __init__(self, x, y):
        self.x, self.y = x, y
    def __str__(self):
        return f"({self.x}, {self.y})"
    def __add__(self, outro):
        return Ponto(self.x + outro.x, self.y + outro.y)
    def __eq__(self, outro):
        return self.x == outro.x and self.y == outro.y

p = Ponto(1, 2) + Ponto(3, 4)
print(p)
print(p == Ponto(4, 6))` },
    { t: 'prever', code: r`class Playlist:
    def __init__(self, musicas):
        self.musicas = musicas
    def __len__(self):
        return len(self.musicas)

p = Playlist(["a", "b", "c"])
print(len(p))`, o: ['3', '1', 'Erro', 'None'], a: 0 },
    { t: 'desafio', h: 'Frações', q: `<p>Crie a classe <code>Fracao(num, den)</code> com <code>__str__</code> devolvendo <code>"num/den"</code> e <code>__mul__</code> que multiplica duas frações (sem simplificar), devolvendo uma nova Fracao.</p>`,
      start: r`class Fracao:
    pass
`, tests: [{ call: 'str(Fracao(1, 2))', expect: "'1/2'" }, { call: 'str(Fracao(1, 2) * Fracao(3, 4))', expect: "'3/8'" }, { call: 'str(Fracao(2, 5) * Fracao(5, 2))', expect: "'10/10'", oculto: true }],
      dica: ['__mul__(self, outra) retorna Fracao(self.num * outra.num, self.den * outra.den).'],
      sol: r`class Fracao:
    def __init__(self, num, den):
        self.num = num
        self.den = den

    def __str__(self):
        return f"{self.num}/{self.den}"

    def __mul__(self, outra):
        return Fracao(self.num * outra.num, self.den * outra.den)` }
  ]},
  { id: 'm9l3', titulo: 'Herança', min: 12, passos: [
    { t: 'teoria', h: 'Classes filhas', b: `<p>Uma classe pode <b>herdar</b> de outra: ganha tudo o que a mãe tem e pode trocar (sobrescrever) ou acrescentar comportamentos. <code>super()</code> chama a versão da classe mãe.</p>`,
      code: r`class Animal:
    def __init__(self, nome):
        self.nome = nome
    def falar(self):
        return "..."
    def apresentar(self):
        return f"{self.nome} diz {self.falar()}"

class LoboGuara(Animal):
    def falar(self):
        return "Uuuh!"

class Seriema(Animal):
    def __init__(self, nome, altura):
        super().__init__(nome)
        self.altura = altura
    def falar(self):
        return "Cá-cá-cá!"

for a in [LoboGuara("Lobinho"), Seriema("Sê", 0.9)]:
    print(a.apresentar())` },
    { t: 'prever', code: r`class A:
    def f(self):
        return "A"
class B(A):
    pass
class C(A):
    def f(self):
        return "C" + super().f()

print(B().f(), C().f())`, o: ['A CA', 'A C', 'B CA', 'Erro'], a: 0, e: 'B não define f, então usa a de A. C sobrescreve f e chama a da mãe com super().' },
    { t: 'desafio', h: 'Conta especial', q: `<p>Crie <code>Conta(titular, saldo=0)</code> com <code>depositar(v)</code> e <code>sacar(v)</code>, que lança <code>ValueError("saldo insuficiente")</code> se <code>v</code> for maior que o saldo. Depois crie <code>ContaEspecial(Conta)</code> com um terceiro parâmetro <code>limite=500</code>, que permite sacar até <code>saldo + limite</code>.</p>`,
      start: r`class Conta:
    pass

class ContaEspecial(Conta):
    pass
`, tests: [
        { check: r`c = Conta("Ana", 100)
c.sacar(30)
assert c.saldo == 70, "saldo deveria ser 70, é " + str(c.saldo)`, desc: 'Conta comum saca dentro do saldo' },
        { check: r`c = Conta("Ana", 100)
try:
    c.sacar(150)
    assert False, "Conta comum não pode sacar além do saldo"
except ValueError:
    pass`, desc: 'Conta comum não deixa ficar negativa' },
        { check: r`e = ContaEspecial("Bia", 100)
e.sacar(550)
assert e.saldo == -450, "saldo deveria ser -450, é " + str(e.saldo)`, desc: 'Conta especial usa o limite' },
        { check: r`e = ContaEspecial("Bia", 0, 100)
try:
    e.sacar(101)
    assert False, "passou do limite"
except ValueError:
    pass`, desc: 'Respeita limite personalizado', oculto: true }],
      dica: ['Na ContaEspecial, o __init__ chama super().__init__(titular, saldo) e guarda self.limite.', 'Sobrescreva sacar: if v > self.saldo + self.limite: raise ValueError(...)'],
      sol: r`class Conta:
    def __init__(self, titular, saldo=0):
        self.titular = titular
        self.saldo = saldo

    def depositar(self, v):
        self.saldo += v

    def sacar(self, v):
        if v > self.saldo:
            raise ValueError("saldo insuficiente")
        self.saldo -= v

class ContaEspecial(Conta):
    def __init__(self, titular, saldo=0, limite=500):
        super().__init__(titular, saldo)
        self.limite = limite

    def sacar(self, v):
        if v > self.saldo + self.limite:
            raise ValueError("saldo insuficiente")
        self.saldo -= v` }
  ]},
  { id: 'm9l4', titulo: 'dataclasses', min: 10, passos: [
    { t: 'teoria', h: 'Classes de dados sem repetição', b: `<p>Muitas classes só guardam dados. O decorador <code>@dataclass</code> gera <code>__init__</code>, <code>__repr__</code> e <code>__eq__</code> a partir dos campos anotados com tipo. Para listas como valor padrão, use <code>field(default_factory=list)</code>.</p>`,
      code: r`from dataclasses import dataclass, field

@dataclass
class Tarefa:
    titulo: str
    prioridade: int = 1
    tags: list = field(default_factory=list)

t = Tarefa("Estudar Python", 3, ["férias"])
print(t)
print(t == Tarefa("Estudar Python", 3, ["férias"]))` },
    { t: 'quiz', q: 'O que @dataclass gera automaticamente?', o: ['__init__, __repr__ e __eq__ a partir dos campos', 'Um banco de dados', 'Validação dos tipos ao rodar', 'Nada, é só enfeite'], a: 0, e: 'Os tipos anotados não são verificados ao rodar; para validação de verdade existe o Pydantic, muito usado com FastAPI.' },
    { t: 'desafio', h: 'Estoque', q: `<p>Crie a dataclass <code>Produto</code> com <code>nome: str</code>, <code>preco: float</code> e <code>qtd: int = 0</code>, e a função <code>valor_estoque(produtos)</code> que soma <code>preco * qtd</code> de todos.</p>`,
      start: r`from dataclasses import dataclass

`, tests: [{ call: 'valor_estoque([Produto("a", 2.5, 4), Produto("b", 10)])', expect: '10.0' }, { call: 'Produto("x", 1.0) == Produto("x", 1.0, 0)', expect: 'True' }, { call: 'valor_estoque([])', expect: '0', oculto: true }],
      dica: ['@dataclass em cima de class Produto:, com os três campos.', 'return sum(p.preco * p.qtd for p in produtos)'],
      sol: r`from dataclasses import dataclass

@dataclass
class Produto:
    nome: str
    preco: float
    qtd: int = 0

def valor_estoque(produtos):
    total = 0
    for p in produtos:
        total += p.preco * p.qtd
    return total` }
  ]},
  { id: 'm9b', titulo: 'Chefão: biblioteca', boss: true, min: 22, passos: [
    { t: 'desafio', h: 'Sistema de biblioteca', q: `<p>Crie <code>Livro(titulo, autor)</code> com o atributo <code>emprestado</code> começando em <code>False</code>, e <code>Biblioteca()</code> com:</p><ul><li><code>adicionar(livro)</code></li><li><code>emprestar(titulo)</code>: retorna <code>True</code> e marca como emprestado se o livro existe e está disponível; senão <code>False</code></li><li><code>devolver(titulo)</code>: marca como disponível</li><li><code>disponiveis()</code>: lista de títulos disponíveis em ordem alfabética</li></ul>`,
      start: r`class Livro:
    pass

class Biblioteca:
    pass
`, tests: [
        { check: r`b = Biblioteca()
b.adicionar(Livro("Python Fluente", "Luciano Ramalho"))
b.adicionar(Livro("Dom Casmurro", "Machado de Assis"))
assert b.disponiveis() == ["Dom Casmurro", "Python Fluente"], "obtido: " + str(b.disponiveis())`, desc: 'Lista disponíveis em ordem' },
        { check: r`b = Biblioteca()
b.adicionar(Livro("A", "x"))
assert b.emprestar("A") is True
assert b.emprestar("A") is False, "não pode emprestar duas vezes"
assert b.disponiveis() == []`, desc: 'Empresta uma vez só' },
        { check: r`b = Biblioteca()
assert b.emprestar("Inexistente") is False`, desc: 'Livro inexistente retorna False' },
        { check: r`b = Biblioteca()
b.adicionar(Livro("A", "x"))
b.emprestar("A")
b.devolver("A")
assert b.disponiveis() == ["A"]
assert b.emprestar("A") is True`, desc: 'Devolver libera o livro', oculto: true }],
      dica: ['Biblioteca guarda um dicionário {titulo: Livro} criado no __init__.', 'disponiveis(): sorted(t for t, l in self.livros.items() if not l.emprestado)'],
      sol: r`class Livro:
    def __init__(self, titulo, autor):
        self.titulo = titulo
        self.autor = autor
        self.emprestado = False

class Biblioteca:
    def __init__(self):
        self.livros = {}

    def adicionar(self, livro):
        self.livros[livro.titulo] = livro

    def emprestar(self, titulo):
        livro = self.livros.get(titulo)
        if livro is None or livro.emprestado:
            return False
        livro.emprestado = True
        return True

    def devolver(self, titulo):
        if titulo in self.livros:
            self.livros[titulo].emprestado = False

    def disponiveis(self):
        return sorted(t for t, l in self.livros.items() if not l.emprestado)` }
  ]}
  ],
  videos: [{"t":"Curso em Vídeo · Python POO (\"Mundo 4\")","d":"Orientação a objetos do zero, em português.","u":"https://www.youtube.com/playlist?list=PLHz_AreHm4dn_RXXoa3Ameh77f95Hgwv3"},{"t":"Otávio Miranda · Python Orientado a Objetos","d":"12 vídeos, inclui dataclasses.","u":"https://www.youtube.com/playlist?list=PLbIBj8vQhvm34qAAEEH_PdL2tMG9rz-P7"},{"t":"CS50P · Aula 8: Object-Oriented Programming","d":"Inglês com legendas.","u":"https://www.youtube.com/playlist?list=PLhQjrBD2T3817j24-GogXmWqO5Q5vYy0V"}] },

/* ================= MUNDO 10 ================= */
{ id: 'm10', nome: 'Python pythônico', curto: 'Pythônico',
  desc: 'O jeito Python de escrever: compreensões, geradores, decoradores, biblioteca padrão e tipagem. É o que separa quem "sabe programar" de quem escreve Python profissional.',
  licoes: [
  { id: 'm10l1', titulo: 'Compreensões', min: 10, passos: [
    { t: 'teoria', h: 'Listas numa linha', b: `<p>Uma <b>compreensão</b> cria uma lista (ou dicionário, ou conjunto) a partir de outra sequência, numa linha legível:</p><p><code>[expressão for item in sequência if condição]</code></p><p>Use quando couber numa leitura só. Se precisar de vários ifs aninhados, um for normal é mais claro.</p>`,
      code: r`quadrados = [n ** 2 for n in range(1, 6)]
pares = [n for n in range(10) if n % 2 == 0]
print(quadrados, pares)
nomes = ["ana", "bia", "caio"]
tamanhos = {nome: len(nome) for nome in nomes}
print(tamanhos)
iniciais = {nome[0].upper() for nome in nomes}
print(sorted(iniciais))` },
    { t: 'prever', code: r`print([x * 2 for x in [1, 2, 3] if x != 2])`, o: ['[2, 6]', '[2, 4, 6]', '[1, 3]', '[2, 3, 6]'], a: 0 },
    { t: 'lacuna', q: 'Complete a compreensão.', code: r`palavras = ["sol", "lua", "estrela"]
maiusculas = [p.upper() ___ p ___ palavras]`, ans: [['for'], ['in']] },
    { t: 'desafio', h: 'Aprovados', q: `<p>Escreva <code>filtra_aprovados(notas)</code> que recebe um dicionário <code>{nome: nota}</code> e retorna a lista <b>ordenada</b> dos nomes com nota ≥ 5, usando uma compreensão.</p>`,
      start: r`def filtra_aprovados(notas):
    pass
`, tests: [{ call: 'filtra_aprovados({"Caio": 5, "Ana": 7, "Bia": 4.9})', expect: "['Ana', 'Caio']" }, { call: 'filtra_aprovados({})', expect: '[]' }], req: [{ node: 'ListComp', msg: 'Use uma compreensão de lista' }],
      dica: ['[nome for nome, nota in notas.items() if nota >= 5], e depois sorted().'],
      sol: r`def filtra_aprovados(notas):
    return sorted([nome for nome, nota in notas.items() if nota >= 5])` }
  ]},
  { id: 'm10l2', titulo: 'Geradores', min: 11, passos: [
    { t: 'teoria', h: 'Valores sob demanda', b: `<p>Uma função com <code>yield</code> vira um <b>gerador</b>: ela produz um valor por vez, pausando entre eles, em vez de montar uma lista inteira na memória. Expressões geradoras usam parênteses: <code>sum(n * n for n in range(10))</code>. É assim que se processa um arquivo de 10 GB linha por linha.</p>`,
      code: r`def contagem(n):
    while n > 0:
        yield n
        n -= 1

for x in contagem(3):
    print(x)

g = (n * n for n in range(1_000_000))
print(sum(g))` },
    { t: 'prever', code: r`def gen():
    yield 1
    yield 2

g = gen()
print(next(g), next(g))`, o: ['1 2', '1 1', '[1, 2]', 'Erro'], a: 0 },
    { t: 'desafio', h: 'Pares sob demanda', q: `<p>Escreva o gerador <code>pares_ate(n)</code> que produz os números pares de 0 até n (inclusive).</p>`,
      start: r`def pares_ate(n):
    pass
`, tests: [{ call: 'list(pares_ate(6))', expect: '[0, 2, 4, 6]' }, { call: 'list(pares_ate(0))', expect: '[0]' }, { call: 'list(pares_ate(5))', expect: '[0, 2, 4]', oculto: true }], req: [{ node: 'Yield', msg: 'Use yield' }],
      dica: ['for i in range(0, n + 1, 2): yield i'],
      sol: r`def pares_ate(n):
    for i in range(0, n + 1, 2):
        yield i` }
  ]},
  { id: 'm10l3', titulo: 'Decoradores', min: 12, passos: [
    { t: 'teoria', h: 'Funções que embrulham funções', b: `<p>Um <b>decorador</b> recebe uma função e devolve outra que a "embrulha", acrescentando comportamento (log, cronômetro, cache, verificação de login...). <code>@decorador</code> em cima do <code>def</code> é um atalho para <code>f = decorador(f)</code>. Você vai encontrar isso direto no FastAPI e no Flask.</p>`,
      code: r`def anunciar(func):
    def nova(*args):
        print(f"Chamando {func.__name__}{args}")
        resultado = func(*args)
        print(f"Resultado: {resultado}")
        return resultado
    return nova

@anunciar
def soma(a, b):
    return a + b

soma(2, 3)` },
    { t: 'prever', code: r`def dobra_resultado(f):
    def g(x):
        return f(x) * 2
    return g

@dobra_resultado
def mais_um(x):
    return x + 1

print(mais_um(4))`, o: ['10', '5', '9', '6'], a: 0, e: 'mais_um agora é g: calcula 4 + 1 = 5 e dobra para 10.' },
    { t: 'desafio', h: 'Contando chamadas', q: `<p>Escreva o decorador <code>conta_chamadas</code>. A função decorada deve continuar funcionando igual e ganhar um atributo <code>chamadas</code> (int) que aumenta a cada chamada.</p><pre class="codigo">@conta_chamadas
def oi():
    return "oi"

oi(); oi()
print(oi.chamadas)  # 2</pre>`,
      start: r`def conta_chamadas(func):
    pass
`, tests: [
        { check: r`@conta_chamadas
def oi():
    return "oi"
oi(); oi()
assert oi.chamadas == 2, "esperado 2, obtido " + str(oi.chamadas)`, desc: 'Conta duas chamadas' },
        { check: r`@conta_chamadas
def soma(a, b):
    return a + b
assert soma(2, 3) == 5, "a função precisa continuar devolvendo o resultado"
assert soma.chamadas == 1`, desc: 'Preserva o resultado e os argumentos' }],
      dica: ['Dentro do decorador, defina nova(*args, **kwargs) que soma 1 em nova.chamadas e retorna func(*args, **kwargs).', 'Antes de retornar nova, faça nova.chamadas = 0.'],
      sol: r`def conta_chamadas(func):
    def nova(*args, **kwargs):
        nova.chamadas += 1
        return func(*args, **kwargs)
    nova.chamadas = 0
    return nova` }
  ]},
  { id: 'm10l4', titulo: 'Biblioteca padrão e tipos', min: 12, passos: [
    { t: 'teoria', h: 'Pilhas incluídas', b: `<p>O Python já vem com uma biblioteca enorme. Algumas peças que você vai usar sempre:</p><ul><li><code>collections</code>: <code>Counter</code> (contagens), <code>defaultdict</code></li><li><code>datetime</code>: datas e diferenças entre datas</li><li><code>json</code>: o formato de todas as APIs da web</li><li><code>random</code>, <code>math</code>, <code>itertools</code>, <code>pathlib</code>, <code>csv</code></li></ul><p><b>Anotações de tipo</b> (<code>def media(notas: list[float]) -&gt; float</code>) não mudam o que o programa faz, mas ajudam editores e ferramentas como mypy e pyright a achar bugs antes de rodar. No mercado, código tipado é o padrão.</p>`,
      code: r`from collections import Counter
from datetime import date
import json

votos = Counter("ABACABA")
print(votos.most_common(2))

inicio_aulas = date(2027, 3, 15)
print("Dias de férias:", (inicio_aulas - date(2026, 12, 21)).days)

dados = {"nome": "Ana", "linguagens": ["Python", "SQL"]}
texto = json.dumps(dados, ensure_ascii=False)
print(texto)
print(json.loads(texto)["linguagens"][0])

def media(notas: list[float]) -> float:
    return sum(notas) / len(notas)
print(media([7.0, 8.0]))` },
    { t: 'prever', code: r`from collections import Counter
print(Counter("banana").most_common(1))`, o: ["[('a', 3)]", "[('b', 1)]", "{'a': 3}", "('a', 3)"], a: 0 },
    { t: 'quiz', q: 'O que as anotações de tipo, como def f(x: int) -> str, fazem quando o programa roda?', o: ['Nada: o Python não as verifica ao rodar; servem para leitura, editores e ferramentas como mypy', 'Convertem x para int automaticamente', 'Dão erro se x não for int', 'Deixam o programa mais rápido'], a: 0 },
    { t: 'desafio', h: 'Linguagens mais citadas', q: `<p>Escreva <code>top_linguagens(json_texto, n)</code>. <code>json_texto</code> é um JSON com uma lista de pessoas, cada uma com <code>"nome"</code> e <code>"linguagens"</code> (lista). Retorne as <code>n</code> linguagens mais citadas como lista de tuplas <code>(linguagem, contagem)</code>, da mais para a menos citada; empates em ordem alfabética.</p>`,
      start: r`import json
from collections import Counter

def top_linguagens(json_texto, n):
    pass
`, tests: [{ call: `top_linguagens('[{"nome":"Ana","linguagens":["Python","SQL"]},{"nome":"Bia","linguagens":["Python","Go"]},{"nome":"Caio","linguagens":["SQL","Python"]}]', 2)`, expect: "[('Python', 3), ('SQL', 2)]" }, { call: `top_linguagens('[{"nome":"Zé","linguagens":["Rust","Go"]}]', 5)`, expect: "[('Go', 1), ('Rust', 1)]" }, { call: `top_linguagens('[]', 3)`, expect: '[]', oculto: true }],
      dica: ['pessoas = json.loads(json_texto); depois um Counter que você alimenta com cont.update(p["linguagens"]).', 'sorted(cont.items(), key=lambda par: (-par[1], par[0]))[:n]'],
      sol: r`import json
from collections import Counter

def top_linguagens(json_texto, n):
    cont = Counter()
    for pessoa in json.loads(json_texto):
        cont.update(pessoa["linguagens"])
    return sorted(cont.items(), key=lambda par: (-par[1], par[0]))[:n]` }
  ]},
  { id: 'm10b', titulo: 'Chefão final: análise de gastos', boss: true, min: 25, passos: [
    { t: 'teoria', h: 'O último chefão', b: `<p>Este desafio parece trabalho de estágio em dados: transformar linhas brutas num resumo. Use o que quiser: dicionários, <code>defaultdict</code>, compreensões, funções auxiliares. Escreva primeiro uma versão que funcione; depois deixe bonita.</p>` },
    { t: 'desafio', h: 'resumo(linhas)', q: `<p><code>linhas</code> é uma lista de strings <code>"AAAA-MM-DD;categoria;valor"</code>. Escreva <code>resumo(linhas)</code> que retorna um dicionário com:</p><ul><li><code>"total"</code>: soma de tudo, arredondada a 2 casas</li><li><code>"por_mes"</code>: <code>{"AAAA-MM": total do mês}</code>, arredondado a 2 casas</li><li><code>"maior_categoria"</code>: a categoria com maior total (empate: ordem alfabética); <code>None</code> se não houver linhas</li></ul>`,
      start: r`from collections import defaultdict

def resumo(linhas):
    pass
`, tests: [
        { call: 'resumo(["2027-01-05;comida;30", "2027-01-20;transporte;12.5", "2027-02-01;comida;20.25"])', expect: "{'total': 62.75, 'por_mes': {'2027-01': 42.5, '2027-02': 20.25}, 'maior_categoria': 'comida'}" },
        { call: 'resumo([])', expect: "{'total': 0, 'por_mes': {}, 'maior_categoria': None}" },
        { call: 'resumo(["2027-03-01;lazer;10", "2027-03-02;cursos;10"])', expect: "{'total': 20.0, 'por_mes': {'2027-03': 20.0}, 'maior_categoria': 'cursos'}", oculto: true }],
      dica: ['data, cat, valor = linha.split(";") e mes = data[:7].', 'Para a maior categoria: min(por_cat, key=lambda c: (-por_cat[c], c)), se por_cat não estiver vazio.'],
      sol: r`from collections import defaultdict

def resumo(linhas):
    por_mes = defaultdict(float)
    por_cat = defaultdict(float)
    for linha in linhas:
        data, cat, valor = linha.split(";")
        v = float(valor)
        por_mes[data[:7]] += v
        por_cat[cat] += v
    maior = min(por_cat, key=lambda c: (-por_cat[c], c)) if por_cat else None
    return {
        "total": round(sum(por_mes.values()), 2),
        "por_mes": {m: round(t, 2) for m, t in por_mes.items()},
        "maior_categoria": maior,
    }` }
  ]}
  ],
  videos: [{"t":"Otávio Miranda · Type Hints do básico ao avançado","d":"19 vídeos sobre tipagem moderna.","u":"https://www.youtube.com/playlist?list=PLbIBj8vQhvm04EuddtleOAoEmfU9vwQlN"},{"t":"Otávio Miranda · Ambiente Python moderno (uv, Ruff, Pyright, VS Code)","d":"37 min. O setup que o mercado usa.","u":"https://www.youtube.com/watch?v=HuAc85cLRx0"},{"t":"Python Fluente, 2ª ed. (grátis online)","d":"Geradores, decoradores e o \"jeito Python\", de Luciano Ramalho.","u":"https://pythonfluente.com/2/"}] }
);

window.EXEMPLOS = [
  { t: 'Olá, mundo', c: r`nome = input("Seu nome: ")
print(f"Olá, {nome}! Bem-vindo(a) ao playground.")` },
  { t: 'Jogo de adivinhação', in: '50\n25\n37\n43\n40\n42\n41', c: r`import random

random.seed(7)          # tire esta linha para o número mudar a cada vez
secreto = random.randint(1, 100)
tentativas = 0
while True:
    palpite = int(input("Palpite (1 a 100): "))
    tentativas += 1
    if palpite < secreto:
        print("Maior!")
    elif palpite > secreto:
        print("Menor!")
    else:
        print(f"Acertou em {tentativas} tentativas!")
        break` },
  { t: 'Barras de asteriscos', c: r`for i in range(1, 6):
    print(f"{i:>2} | " + "*" * (i * 3))` },
  { t: 'Fibonacci com gerador', c: r`def fibonacci():
    a, b = 0, 1
    while True:
        yield a
        a, b = b, a + b

for i, f in zip(range(15), fibonacci()):
    print(i, f)` },
  { t: 'Dias até a volta às aulas', c: r`from datetime import date

volta = date(2027, 3, 15)   # início das aulas de 2027.1 na UnB
hoje = date.today()
print("Faltam", (volta - hoje).days, "dias para as aulas.")` },
  { t: 'Contador de palavras', in: 'o pequi e o baru e o buriti', c: r`from collections import Counter

texto = input("Texto: ")
for palavra, n in Counter(texto.lower().split()).most_common(3):
    print(palavra, n)` },
  { t: 'Classe com dataclass', c: r`from dataclasses import dataclass

@dataclass
class Aluno:
    nome: str
    notas: list

    def media(self) -> float:
        return sum(self.notas) / len(self.notas)

a = Aluno("Ana", [8, 9.5, 7])
print(a, f"média {a.media():.2f}")` }
];
})();
