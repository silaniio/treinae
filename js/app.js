
const KEY = 'anilha';

const app = document.getElementById('app');
const timer = document.getElementById('timer');

const C = [
  '#d23b3b',
  '#1f57c3',
  '#d99a00',
  '#23875a',
  '#6b7280'
];

const L = 'ABCDE';

let db = { students: [] };

let view = {
  s: null,
  w: 0,
  train: false
};

let done = {};
let clock = null;
let timerTimeout = null;
let role = null;
let erro = '';
let tela = '';

try {
  db = JSON.parse(localStorage.getItem(KEY)) || db;

  if (!Array.isArray(db.students)) {
    db = { students: [] };
  }
} catch (e) {
  db = { students: [] };
}

const save = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(db));
  } catch (e) {
    console.error('Não foi possível salvar os dados:', e);
  }
};

const esc = (value) =>
  String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[char]);

function render() {
  const nova = [role, view.s, view.train, view.w].join();

  if (nova !== tela) {
    tela = nova;
    app.scrollTop = 0;
  }

  const s = db.students.find(x => x.id === view.s);

  // TELA DE LOGIN
  if (!role) {
    app.innerHTML = `
      <div class="hero">
        <div class="bar" aria-hidden="true">
          <i class="g"></i>
          <i class="y"></i>
          <i class="z"></i>
          <i class="a"></i>
          <b></b>
          <i class="a"></i>
          <i class="z"></i>
          <i class="y"></i>
          <i class="g"></i>
        </div>

        <h1>Treinaê</h1>
        <p>Seu treino, carga por carga.</p>
      </div>

      <p>
        <small>
          Login de demonstração: não utilize uma senha real.
        </small>
      </p>

      <form data-f="login" class="item">

        <div class="row">
          <input
            name="email"
            type="email"
            placeholder="E-mail"
            aria-label="E-mail"
            required
          >
        </div>

        <div class="row" style="margin:8px 0">
          <input
            name="senha"
            type="password"
            placeholder="Senha"
            aria-label="Senha"
            minlength="6"
            required
          >
        </div>

        <div class="row" style="margin-bottom:8px">
          <label>
            <input type="radio" name="tipo"
              value="personal" checked>
            Sou personal
          </label>

          <label>
            <input type="radio" name="tipo"
              value="aluno">
            Sou aluno
          </label>
        </div>

        <button class="p">Entrar</button>

        <p role="alert">${esc(erro)}</p>
      </form>
    `;

    return;
  }

  // PAINEL DO PERSONAL
  if (!s) {
    app.innerHTML = `
      <div class="row">
        <span class="grow"></span>
        <button data-a="out">Sair</button>
      </div>

      <h1>Treinaê</h1>

      <p>Seus alunos, sem limite de cadastro.</p>

      <form class="row" data-f="student">

        <input
          name="nome"
          placeholder="Nome do aluno"
          required
        >

        <input
          name="email"
          type="email"
          placeholder="E-mail do aluno"
          required
        >

        <input
          name="obj"
          placeholder="Objetivo"
        >

        <button class="p">Cadastrar aluno</button>

      </form>

      <h2>Alunos (${db.students.length})</h2>

      ${
        db.students.map(x => `
          <div class="item row">

            <div class="grow">
              <b>${esc(x.nome)}</b>
              <br>

              <small>
                ${esc(x.obj || 'Sem objetivo definido')}
                · ${x.hist.length} treinos feitos
              </small>
            </div>

            <button
              data-a="open"
              data-v="${x.id}"
            >
              Abrir ficha
            </button>

          </div>
        `).join('') ||
        '<p><small>Cadastre o primeiro aluno para montar a ficha dele.</small></p>'
      }
    `;

    return;
  }

  // TELA DA FICHA
  const w = s.w[view.w] || [];

  app.innerHTML = `
    <div class="row">

      ${
        role === 'personal'
          ? '<button data-a="back">Voltar</button>'
          : ''
      }

      <span class="grow"></span>

      ${
        role === 'personal'
          ? `
            <button data-a="mode" class="p">
              ${view.train ? 'Editar ficha' : 'Modo aluno'}
            </button>
          `
          : ''
      }

      <button data-a="out">Sair</button>

    </div>

    <h1 style="margin-top:16px">
      ${esc(s.nome)}
    </h1>

    <div class="row">

      ${[...L].map((l, i) => `
        <button
          class="plate"
          style="--c:${C[i]}"
          aria-pressed="${i === view.w}"
          aria-label="Treino ${l}"
          data-a="w"
          data-v="${i}"
        >
          ${l}
        </button>
      `).join('')}

    </div>

    <h2>Treino ${L[view.w]}</h2>

    ${
      w.map((e, i) => `
        <div class="item row">

          ${
            view.train
              ? `
                <input
                  type="checkbox"
                  data-a="chk"
                  data-v="${i}"
                  ${done[i] ? 'checked' : ''}
                  aria-label="Feito"
                >
              `
              : ''
          }

          <div class="grow">
            <b>${esc(e.n)}</b>
            <br>

            <small>
              ${esc(e.s)} séries de ${esc(e.r)}
              · ${esc(e.c || '–')} kg
              · descanso ${esc(e.d)} s
            </small>
          </div>

          ${
            view.train
              ? `
                <button data-a="rest" data-v="${i}">
                  Descansar
                </button>
              `
              : `
                <button data-a="del" data-v="${i}">
                  Remover
                </button>
              `
          }

        </div>
      `).join('') ||
      '<p><small>Nenhum exercício neste treino ainda.</small></p>'
    }

    ${
      view.train
        ? (
            w.length
              ? '<button class="p" data-a="finish">Concluir treino</button>'
              : ''
          )
        : `
          <form data-f="ex">

            <div class="row">
              <input
                name="n"
                placeholder="Exercício"
                list="ex"
                required
              >
            </div>

            <div class="row" style="margin:8px 0">

              <input
                name="s"
                type="number"
                min="1"
                placeholder="Séries"
                value="3"
                required
              >

              <input
                name="r"
                placeholder="Reps"
                value="12"
                required
              >

              <input
                name="c"
                type="number"
                min="0"
                step="0.5"
                placeholder="Carga kg"
              >

              <input
                name="d"
                type="number"
                min="0"
                value="60"
                aria-label="Descanso em segundos"
                required
              >

            </div>

            <button class="p">
              Adicionar exercício
            </button>

          </form>

          <datalist id="ex">
            ${
              [
                'Agachamento livre',
                'Supino reto',
                'Remada curvada',
                'Levantamento terra',
                'Leg press',
                'Puxada frontal',
                'Desenvolvimento',
                'Rosca direta',
                'Tríceps na polia',
                'Prancha'
              ].map(x => `
                <option value="${x}">
              `).join('')
            }
          </datalist>
        `
    }

    ${
      s.hist.length
        ? `
          <h2>Histórico</h2>

          ${
            s.hist.slice(-5).reverse().map(h => `
              <div>
                <small>${esc(h)}</small>
              </div>
            `).join('')
          }
        `
        : ''
    }
  `;
}

// CADASTROS E FORMULÁRIOS
app.addEventListener('submit', ev => {
  ev.preventDefault();

  const d = Object.fromEntries(
    new FormData(ev.target)
  );

  if (ev.target.dataset.f === 'login') {
    erro = '';

    if (d.tipo === 'personal') {
      role = 'personal';
    } else {
      const al = db.students.find(
        x => (x.email || '').toLowerCase() === d.email.toLowerCase()
      );

      if (al) {
        role = 'aluno';

        view = {
          s: al.id,
          w: 0,
          train: true
        };

        done = {};
      } else {
        erro = 'E-mail não cadastrado. Peça ao seu personal para cadastrar você.';
      }
    }

    render();
    return;
  }

  if (ev.target.dataset.f === 'student') {
    const email = d.email.trim().toLowerCase();

    if (db.students.some(x => x.email.toLowerCase() === email)) {
      alert('Já existe um aluno cadastrado com esse e-mail.');
      return;
    }

    db.students.push({
      id: Date.now(),
      ...d,
      email,
      w: [[], [], [], [], []],
      hist: []
    });
  }

  if (ev.target.dataset.f === 'ex') {
    const aluno = db.students.find(x => x.id === view.s);

    if (!aluno) return;

    aluno.w[view.w].push({
      n: d.n.trim(),
      s: d.s,
      r: d.r,
      c: d.c,
      d: d.d
    });
  }

  save();
  render();
});

// AÇÕES DOS BOTÕES
app.addEventListener('click', ev => {
  const b = ev.target.closest('[data-a]');

  if (!b) return;

  const a = b.dataset.a;
  const v = Number(b.dataset.v);

  const s = db.students.find(x => x.id === view.s);

  if (a === 'chk') {
    done[v] = b.checked;
    return;
  }

  if (a === 'open') {
    view = {
      s: v,
      w: 0,
      train: false
    };

    done = {};
  }

  if (a === 'out') {
    pararTimer();

    role = null;

    view = {
      s: null,
      w: 0,
      train: false
    };

    done = {};
  }

  if (a === 'back') {
    view.s = null;
    view.train = false;
  }

  if (a === 'mode') {
    view.train = !view.train;
    done = {};
  }

  if (a === 'w') {
    view.w = v;
    done = {};
  }

  if (a === 'del' && s) {
    s.w[view.w].splice(v, 1);
    save();
  }

  if (a === 'rest' && s) {
    rest(Number(s.w[view.w][v].d) || 60);
    return;
  }

  if (a === 'finish' && s) {
    const total = s.w[view.w].length;

    const n = Object.values(done).filter(Boolean).length;

    s.hist.push(
      `${new Date().toLocaleDateString('pt-BR')}: treino ${L[view.w]}, ${n} de ${total} exercícios`
    );

    done = {};
    save();
  }

  render();
});

// CRONÔMETRO DE DESCANSO
function pararTimer() {
  clearInterval(clock);
  clearTimeout(timerTimeout);

  clock = null;
  timerTimeout = null;

  timer.hidden = true;
  timer.textContent = '';
}

function rest(sec) {
  pararTimer();

  const end = Date.now() + sec * 1000;

  timer.hidden = false;

  const tick = () => {
    const left = Math.ceil((end - Date.now()) / 1000);

    if (left <= 0) {
      clearInterval(clock);
      clock = null;

      timer.textContent = 'Descanso encerrado';

      timerTimeout = setTimeout(() => {
        timer.hidden = true;
      }, 3000);

      return;
    }

    timer.textContent = `Descanso: ${left} s`;
  };

  tick();

  clock = setInterval(tick, 250);
}

// INICIALIZAÇÃO
render();