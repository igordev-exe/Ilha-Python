import sys, io, os, json, ast, math, re, types, tempfile, traceback, contextlib, builtins

DICAS = {
    'NameError': 'Você usou um nome que o Python não conhece. Confira a grafia (maiúsculas contam!) e se a variável foi criada antes de ser usada.',
    'SyntaxError': 'O Python não entendeu a "gramática" da linha. Procure parênteses, aspas ou dois-pontos (:) faltando.',
    'IndentationError': 'Problema de recuo. Depois de uma linha que termina em ":" o bloco precisa de 4 espaços a mais.',
    'TabError': 'Misturou TAB e espaços no recuo. Use só espaços (4 por nível).',
    'TypeError': 'Tipos que não combinam (ex.: texto + número) ou número errado de argumentos. Converta com int(), float() ou str().',
    'ValueError': 'O tipo está certo, mas o valor não serve. Ex.: int("abc") ou int("3.5").',
    'ZeroDivisionError': 'Divisão por zero. Verifique o divisor antes de dividir.',
    'IndexError': 'Posição inexistente. Índices vão de 0 até len(x) - 1.',
    'KeyError': 'Essa chave não está no dicionário. Use "chave in dic" ou dic.get(chave).',
    'AttributeError': 'Esse valor não tem esse método/atributo. Confira o nome e o tipo (type()).',
    'EOFError': 'O programa chamou input() mas não havia entrada. Escreva os valores na caixa Entradas, um por linha.',
    'RecursionError': 'Recursão sem fim: falta um caso base que pare a função.',
    'UnboundLocalError': 'Variável usada dentro da função antes de receber valor ali dentro.',
    'ModuleNotFoundError': 'Esse módulo não existe aqui. A biblioteca padrão (math, random, json...) funciona.',
    'AssertionError': 'Uma verificação (assert) falhou.',
    'FileNotFoundError': 'Arquivo não encontrado. Confira o nome e se ele foi criado antes.',
    'StopIteration': 'O iterador acabou: não há mais itens para next().',
}
ARQ = '<seu código>'
LIM = 20000


@contextlib.contextmanager
def _como_main(g):
    """Roda o código como o módulo __main__ de verdade (unittest.main(), dataclasses e pickle procuram nomes lá)."""
    mod = types.ModuleType('__main__')
    mod.__dict__.update(g)
    antigo, argv = sys.modules.get('__main__'), sys.argv
    sys.modules['__main__'] = mod
    sys.argv = ['seu_codigo.py']  # unittest.main() lê os argumentos daqui
    try:
        yield mod.__dict__
    finally:
        sys.modules['__main__'] = antigo
        sys.argv = argv


def _dica(nome, msg):
    m = msg.lower()
    if nome == 'SyntaxError':
        if 'unterminated string' in m or 'eol while scanning' in m:
            return 'Você abriu aspas e esqueceu de fechar na mesma linha.'
        if "expected ':'" in m:
            return 'Faltou dois-pontos (:) no final da linha (depois de if, elif, else, for, while, def ou class).'
        if 'was never closed' in m or 'unexpected eof' in m:
            return 'Algum parêntese (, colchete [ ou chave { foi aberto e não foi fechado.'
        if "maybe you meant '=='" in m or 'cannot assign to' in m:
            return 'Para comparar valores use == (dois iguais). Um = sozinho serve para guardar valor em variável.'
    elif nome == 'TypeError':
        if 'is not callable' in m:
            return 'Tentou chamar um valor como função (com parênteses). Confira se faltou * na multiplicação (ex.: 2 * x) ou se uma variável sobrescreveu uma função (como print ou list).'
        if 'can only concatenate str' in m or 'unsupported operand type' in m:
            return 'Você misturou texto (str) com número (int/float). Converta com int(), float() ou str() — ou use f-string.'
        if 'positional argument' in m:
            return 'A quantidade de argumentos passados para a função não bate com os parâmetros definidos no def.'
        if 'is not subscriptable' in m:
            return 'Você usou colchetes [] em um valor que não é lista, texto ou dicionário (talvez um número ou None).'
    elif nome == 'AttributeError':
        if "'nonetype' object" in m:
            return 'O valor é None (vazio). Costuma acontecer quando uma função esqueceu o return ou você fez lista = lista.sort() / lista.append() (esses métodos devolvem None).'
    elif nome == 'NameError':
        sug = re.search(r"Did you mean: '([^']+)'", msg)
        if sug:
            return f"Nome não encontrado. Você quis dizer '{sug.group(1)}'? Maiúsculas e acentos contam!"
    elif nome == 'ValueError':
        if 'invalid literal for int' in m or 'could not convert string to float' in m:
            return 'Tentou converter um texto que não é número válido para int/float (ex.: texto vazio, letras ou vírgula no lugar de ponto).'
        if 'values to unpack' in m:
            return 'O número de variáveis à esquerda do = não bate com a quantidade de valores à direita.'
    return DICAS.get(nome, '')


def _fmt(e):
    nome = type(e).__name__
    linha = None
    if isinstance(e, SyntaxError):
        linha = e.lineno
    else:
        for fr in traceback.extract_tb(e.__traceback__):
            if fr.filename == ARQ:
                linha = fr.lineno
    msg = str(e)
    return {'tipo': nome, 'msg': f'{nome}: {msg}', 'linha': linha, 'dica': _dica(nome, msg)}


class _Limite(Exception):
    pass


class _Saida(io.StringIO):
    def write(self, s):
        if self.tell() > 200000:
            raise _Limite()
        return super().write(s)


def _exec(code, stdin, eco):
    out = _Saida()
    fila = [str(x) for x in (stdin or [])]

    def _input(prompt=''):
        if eco:
            out.write(str(prompt))
        if not fila:
            raise EOFError('input() sem entrada disponível')
        v = fila.pop(0)
        if eco:
            out.write(v + '\n')
        return v

    err = None
    with _como_main({'__builtins__': builtins, 'input': _input}) as g, contextlib.redirect_stdout(out), contextlib.redirect_stderr(out):
        try:
            exec(compile(code, ARQ, 'exec'), g)
        except SystemExit:
            pass
        except _Limite:
            err = {'tipo': 'Saída grande demais', 'msg': 'O programa imprimiu texto demais e foi interrompido.', 'linha': None,
                   'dica': 'Quase sempre é um laço infinito com print dentro: a condição do while um dia fica falsa?'}
        except BaseException as e:  # noqa
            err = _fmt(e)
    s = out.getvalue()
    if len(s) > LIM:
        s = s[:LIM] + '\n... (saída cortada)'
    return s, err, g


def _norm(s):
    linhas = [l.rstrip() for l in str(s).replace('\r', '').split('\n')]
    while linhas and linhas[-1] == '':
        linhas.pop()
    return '\n'.join(linhas)


def _igual(a, b):
    if isinstance(a, float) or isinstance(b, float):
        try:
            return math.isclose(a, b, rel_tol=1e-6, abs_tol=1e-9)
        except Exception:
            return False
    if isinstance(a, (list, tuple)) and isinstance(b, (list, tuple)) and type(a) == type(b) and len(a) == len(b):
        return all(_igual(x, y) for x, y in zip(a, b))
    return a == b


def _req(code, reqs):
    res = []
    try:
        arv = ast.parse(code)
    except SyntaxError:
        return res
    nos = list(ast.walk(arv))
    tipos = {type(n).__name__ for n in nos}
    chamadas = set()
    for n in nos:
        if isinstance(n, ast.Call):
            f = n.func
            if isinstance(f, ast.Name):
                chamadas.add(f.id)
            elif isinstance(f, ast.Attribute):
                chamadas.add(f.attr)
    for r in reqs or []:
        if 'node' in r:
            ok = r['node'] in tipos
        elif 'call' in r:
            ok = r['call'] in chamadas
        elif 'nocall' in r:
            ok = r['nocall'] not in chamadas
        elif 'nonode' in r:
            ok = r['nonode'] not in tipos
        else:
            ok = True
        res.append({'ok': ok, 'msg': r.get('msg', '')})
    return res


def _rep(v):
    try:
        if isinstance(v, type):
            return 'classe ' + v.__name__
        if callable(v) and hasattr(v, '__name__'):
            return 'função ' + v.__name__ + '()'
        r = repr(v)
    except Exception:  # noqa
        r = '?'
    return r if len(r) <= 80 else r[:77] + '...'


class _FimRastro(BaseException):
    pass


def _tracar(code, stdin):
    """Modo Raio-X: grava cada linha executada com as variáveis visíveis naquele momento (até 400 passos)."""
    out = _Saida()
    fila = [str(x) for x in (stdin or [])]

    def _input(prompt=''):
        out.write(str(prompt))
        if not fila:
            raise EOFError('input() sem entrada disponível')
        v = fila.pop(0)
        out.write(v + '\n')
        return v

    passos, info = [], {'cortado': False}
    main = _como_main({'__builtins__': builtins, 'input': _input})
    g = main.__enter__()

    def _vars(fr):
        d = g if fr.f_code.co_name == '<module>' else fr.f_locals
        return {k: _rep(v) for k, v in list(d.items()) if not k.startswith('__') and k != 'input' and type(v).__name__ != 'module'}

    def _prof(fr):
        n, f = 0, fr.f_back
        while f is not None:
            if f.f_code.co_filename == ARQ:
                n += 1
            f = f.f_back
        return n

    def rastro(fr, ev, arg):
        if fr.f_code.co_filename != ARQ:
            return None
        if ev == 'line' or (ev == 'return' and fr.f_code.co_name != '<module>'):
            if len(passos) >= 400:
                info['cortado'] = True
                raise _FimRastro()
            p = {'l': fr.f_lineno, 'f': fr.f_code.co_name, 'v': _vars(fr), 's': len(out.getvalue()), 'd': _prof(fr)}
            if ev == 'return':
                p['ret'] = _rep(arg)
            passos.append(p)
        return rastro

    err = None
    with contextlib.redirect_stdout(out), contextlib.redirect_stderr(out):
        try:
            cod = compile(code, ARQ, 'exec')
            sys.settrace(rastro)
            exec(cod, g)
        except _FimRastro:
            pass
        except SystemExit:
            pass
        except _Limite:
            err = {'tipo': 'Saída grande demais', 'msg': 'O programa imprimiu texto demais e foi interrompido.', 'linha': None, 'dica': ''}
        except BaseException as e:  # noqa
            err = _fmt(e)
        finally:
            sys.settrace(None)
            main.__exit__(None, None, None)
    s = out.getvalue()[:LIM]
    passos.append({'l': None, 'f': '<module>', 'v': {k: _rep(v) for k, v in list(g.items()) if not k.startswith('__') and k != 'input' and type(v).__name__ != 'module'}, 's': len(s), 'd': 0, 'fim': True})
    return {'passos': passos, 'saida': s, 'erro': err, 'cortado': info['cortado']}


def rodar(job_json):
    job = json.loads(job_json)
    code = job.get('code', '')
    if job.get('modo') == 'tracar':
        return json.dumps(_tracar(code, job.get('stdin', [])))
    if job.get('modo') == 'rodar':
        s, err, _ = _exec(code, job.get('stdin', []), True)
        return json.dumps({'saida': s, 'erro': err})
    resultados = []
    for t in job.get('tests', []):
        r = {'desc': t.get('desc', ''), 'oculto': bool(t.get('oculto'))}
        # cada teste começa numa pasta vazia: arquivos criados por um teste não vazam para o próximo
        pasta, volta = tempfile.mkdtemp(prefix='teste-'), os.getcwd()
        os.chdir(pasta)
        try:
            s, err, g = _exec(code, t.get('in', []), False)
            r.update(_conferir(t, s, err, g))
        finally:
            os.chdir(volta)
        resultados.append(r)
    reqs = _req(code, job.get('req', []))
    tudo = all(r['ok'] for r in resultados) and all(x['ok'] for x in reqs)
    return json.dumps({'ok': tudo, 'testes': resultados, 'req': reqs})


def _conferir(t, s, err, g):
    r = {}
    if 'in' in t:
        r['entrada'] = t['in']
    if err and 'out' in t:
        r.update(ok=False, obtido=s, esperado=t['out'], erro=err)
    elif err:
        r.update(ok=False, erro=err, esperado=t.get('expect', ''))
    elif 'out' in t:
        r.update(ok=_norm(s) == _norm(t['out']), obtido=s, esperado=t['out'])
    elif 'call' in t:
        r['chamada'] = t['call']
        buf = io.StringIO()
        try:
            with contextlib.redirect_stdout(buf):
                val = eval(t['call'], g)
            esp = eval(t['expect'], {})
            r.update(ok=_igual(val, esp), obtido=repr(val), esperado=repr(esp))
        except BaseException as e:  # noqa
            r.update(ok=False, erro=_fmt(e), esperado=t['expect'])
    elif 'check' in t:
        try:
            with contextlib.redirect_stdout(io.StringIO()):
                exec(t['check'], g)
            r['ok'] = True
        except BaseException as e:  # noqa
            r.update(ok=False, erro=_fmt(e))
    return r
