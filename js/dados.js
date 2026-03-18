// =====================================================
// dados.js — Inicialização e acesso aos dados
// CEP SENAC — Sistema de Agendamento Psicológico
// =====================================================

const DB_KEYS = {
  alunos: 'cep_alunos',
  consultas: 'cep_consultas',
  admin: 'cep_admin',
  sessao: 'cep_sessao'
};

// Dados iniciais do sistema
function inicializarDados() {
  // Admin padrão
  if (!localStorage.getItem(DB_KEYS.admin)) {
    localStorage.setItem(DB_KEYS.admin, JSON.stringify({
      usuario: 'admin',
      senha: 'senac2024',
      nome: 'Dra. Ana Paula',
      cargo: 'Psicóloga CEP'
    }));
  }

  // Alunos de demonstração
  if (!localStorage.getItem(DB_KEYS.alunos)) {
    const alunosDemo = [
      {
        id: 'alu001',
        nome: 'Maria Clara Souza',
        matricula: '2024001',
        cpf: '123.456.789-00',
        curso: 'Desenvolvimento de Sistemas',
        turma: 'DS-31A',
        telefone: '(11) 98765-4321',
        email: 'mariaclara@aluno.senac.br',
        senha: '12345678900',
        statusCadastro: 'aprovado',
        dataCadastro: '2024-03-01',
        primeirAcesso: false
      },
      {
        id: 'alu002',
        nome: 'João Pedro Lima',
        matricula: '2024002',
        cpf: '987.654.321-00',
        curso: 'Design Gráfico',
        turma: 'DG-21B',
        telefone: '(11) 91234-5678',
        email: 'joaopedro@aluno.senac.br',
        senha: '98765432100',
        statusCadastro: 'pendente',
        dataCadastro: '2024-03-10',
        primeirAcesso: true
      },
      {
        id: 'alu003',
        nome: 'Ana Beatriz Costa',
        matricula: '2024003',
        cpf: '456.789.123-00',
        curso: 'Administração',
        turma: 'ADM-11C',
        telefone: '(11) 99887-6655',
        email: 'anabeatriz@aluno.senac.br',
        senha: '45678912300',
        statusCadastro: 'aprovado',
        dataCadastro: '2024-02-20',
        primeirAcesso: false
      },
      {
        id: 'alu004',
        nome: 'Lucas Ferreira',
        matricula: '2024004',
        cpf: '321.654.987-00',
        curso: 'Marketing',
        turma: 'MKT-41A',
        telefone: '(11) 97766-5544',
        email: 'lucasferreira@aluno.senac.br',
        senha: '32165498700',
        statusCadastro: 'pendente',
        dataCadastro: '2024-03-12',
        primeirAcesso: true
      }
    ];
    localStorage.setItem(DB_KEYS.alunos, JSON.stringify(alunosDemo));
  }

  // Consultas de demonstração
  if (!localStorage.getItem(DB_KEYS.consultas)) {
    const consultasDemo = [
      {
        id: 'con001',
        idAluno: 'alu001',
        motivo: 'Ansiedade e dificuldades nos estudos',
        dataPreferencial: '2024-03-15',
        horarioPreferencial: '10:00',
        turno: 'manha',
        observacaoAluno: 'Estou com muita dificuldade de concentração',
        observacaoPsicologa: 'Aluno demonstra sinais de ansiedade antecipatória. Agendar retorno.',
        statusConsulta: 'realizada',
        dataCriacao: '2024-03-10'
      },
      {
        id: 'con002',
        idAluno: 'alu001',
        motivo: 'Retorno — acompanhamento',
        dataPreferencial: '2024-03-22',
        horarioPreferencial: '14:00',
        turno: 'tarde',
        observacaoAluno: '',
        observacaoPsicologa: '',
        statusConsulta: 'confirmada',
        dataCriacao: '2024-03-16'
      },
      {
        id: 'con003',
        idAluno: 'alu003',
        motivo: 'Problemas de relacionamento com colegas',
        dataPreferencial: '2024-03-18',
        horarioPreferencial: '09:00',
        turno: 'manha',
        observacaoAluno: 'Estou me sentindo excluída do grupo',
        observacaoPsicologa: 'Caso prioritário — monitorar.',
        statusConsulta: 'aguardando',
        dataCriacao: '2024-03-14'
      },
      {
        id: 'con004',
        idAluno: 'alu003',
        motivo: 'Dificuldades financeiras gerando estresse',
        dataPreferencial: '2024-03-05',
        horarioPreferencial: '15:00',
        turno: 'tarde',
        observacaoAluno: '',
        observacaoPsicologa: 'Aluno não compareceu sem aviso.',
        statusConsulta: 'nao_compareceu',
        dataCriacao: '2024-03-01'
      },
      {
        id: 'con005',
        idAluno: 'alu001',
        motivo: 'Orientação de carreira',
        dataPreferencial: '2024-02-28',
        horarioPreferencial: '11:00',
        turno: 'manha',
        observacaoAluno: '',
        observacaoPsicologa: '',
        statusConsulta: 'cancelada',
        dataCriacao: '2024-02-25'
      }
    ];
    localStorage.setItem(DB_KEYS.consultas, JSON.stringify(consultasDemo));
  }
}

// CRUD Alunos
function getAlunos() {
  return JSON.parse(localStorage.getItem(DB_KEYS.alunos) || '[]');
}
function saveAlunos(alunos) {
  localStorage.setItem(DB_KEYS.alunos, JSON.stringify(alunos));
}
function getAlunoPorId(id) {
  return getAlunos().find(a => a.id === id);
}
function getAlunoPorMatricula(matricula) {
  return getAlunos().find(a => a.matricula === matricula);
}
function salvarAluno(aluno) {
  const alunos = getAlunos();
  const idx = alunos.findIndex(a => a.id === aluno.id);
  if (idx >= 0) alunos[idx] = aluno;
  else alunos.push(aluno);
  saveAlunos(alunos);
}

// CRUD Consultas
function getConsultas() {
  return JSON.parse(localStorage.getItem(DB_KEYS.consultas) || '[]');
}
function saveConsultas(consultas) {
  localStorage.setItem(DB_KEYS.consultas, JSON.stringify(consultas));
}
function getConsultasPorAluno(idAluno) {
  return getConsultas().filter(c => c.idAluno === idAluno);
}
function salvarConsulta(consulta) {
  const consultas = getConsultas();
  const idx = consultas.findIndex(c => c.id === consulta.id);
  if (idx >= 0) consultas[idx] = consulta;
  else consultas.push(consulta);
  saveConsultas(consultas);
}

// Sessão
function getSessao() {
  return JSON.parse(localStorage.getItem(DB_KEYS.sessao) || 'null');
}
function setSessao(dados) {
  localStorage.setItem(DB_KEYS.sessao, JSON.stringify(dados));
}
function limparSessao() {
  localStorage.removeItem(DB_KEYS.sessao);
}

// Admin
function getAdmin() {
  return JSON.parse(localStorage.getItem(DB_KEYS.admin));
}

// Utils
function gerarId(prefix) {
  return prefix + Date.now().toString(36) + Math.random().toString(36).substr(2, 4);
}

function formatarData(dataStr) {
  if (!dataStr) return '—';
  const [y, m, d] = dataStr.split('-');
  return `${d}/${m}/${y}`;
}

function formatarDataHora(dataStr) {
  if (!dataStr) return '—';
  const d = new Date(dataStr);
  return d.toLocaleDateString('pt-BR') + ' ' + d.toLocaleTimeString('pt-BR', { hour:'2-digit', minute:'2-digit' });
}

// Dashboard stats
function getStats() {
  const alunos = getAlunos();
  const consultas = getConsultas();
  return {
    totalAlunos: alunos.filter(a => a.statusCadastro === 'aprovado').length,
    pendentesAprovacao: alunos.filter(a => a.statusCadastro === 'pendente').length,
    aguardando: consultas.filter(c => c.statusConsulta === 'aguardando').length,
    confirmadas: consultas.filter(c => c.statusConsulta === 'confirmada').length,
    realizadas: consultas.filter(c => c.statusConsulta === 'realizada').length,
    canceladas: consultas.filter(c => c.statusConsulta === 'cancelada').length,
    faltas: consultas.filter(c => c.statusConsulta === 'nao_compareceu').length,
  };
}
