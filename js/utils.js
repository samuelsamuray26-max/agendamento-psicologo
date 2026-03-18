// =====================================================
// utils.js — Funções utilitárias
// CEP SENAC — Sistema de Agendamento Psicológico
// =====================================================

// Toast notifications
function showToast(msg, tipo = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const icons = { success: '✅', danger: '❌', warning: '⚠️', info: 'ℹ️' };
  const toast = document.createElement('div');
  toast.className = `toast ${tipo}`;
  toast.innerHTML = `<span>${icons[tipo] || '📢'}</span><span>${msg}</span>`;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3500);
}

// Badge de status consulta
function badgeConsulta(status) {
  const map = {
    aguardando: ['badge-aguardando', '⏳ Aguardando análise'],
    confirmada: ['badge-confirmada', '✅ Confirmada'],
    realizada: ['badge-realizada', '✔ Realizada'],
    cancelada: ['badge-cancelada', '✖ Cancelada'],
    nao_compareceu: ['badge-falta', '⚠️ Não compareceu']
  };
  const [cls, label] = map[status] || ['badge-pendente', status];
  return `<span class="badge ${cls}">${label}</span>`;
}

// Badge de status cadastro
function badgeCadastro(status) {
  const map = {
    pendente: ['badge-pendente', '⏳ Pendente'],
    aprovado: ['badge-aprovado', '✅ Aprovado'],
    rejeitado: ['badge-rejeitado', '✖ Rejeitado']
  };
  const [cls, label] = map[status] || ['badge-pendente', status];
  return `<span class="badge ${cls}">${label}</span>`;
}

// Modal genérico
function abrirModal(html) {
  fecharModal();
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.id = 'modal-dinamico';
  overlay.innerHTML = `<div class="modal">${html}</div>`;
  overlay.addEventListener('click', e => { if (e.target === overlay) fecharModal(); });
  document.body.appendChild(overlay);
}
function fecharModal() {
  const m = document.getElementById('modal-dinamico');
  if (m) m.remove();
}

// Confirmar ação
function confirmar(msg, callback) {
  abrirModal(`
    <div class="modal-header">
      <h3>⚠️ Confirmação</h3>
      <button class="modal-close" onclick="fecharModal()">×</button>
    </div>
    <div class="modal-body">
      <p style="font-size:15px;">${msg}</p>
    </div>
    <div class="modal-footer">
      <button class="btn btn-outline" onclick="fecharModal()">Cancelar</button>
      <button class="btn btn-danger" id="btn-confirmar-acao">Confirmar</button>
    </div>
  `);
  document.getElementById('btn-confirmar-acao').onclick = () => { fecharModal(); callback(); };
}

// Formatar CPF
function formatarCPF(cpf) {
  return cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
}

// Validar CPF simples
function validarCPFSimples(cpf) {
  return cpf.replace(/\D/g, '').length === 11;
}

// Obter mês por índice
const MESES = ['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'];

function getMesAbrev(dataStr) {
  if (!dataStr) return '';
  const [,m] = dataStr.split('-');
  return MESES[parseInt(m)-1] || '';
}

function getDia(dataStr) {
  if (!dataStr) return '';
  return dataStr.split('-')[2] || '';
}

// Turno label
function turnoLabel(turno) {
  const map = { manha: '🌅 Manhã', tarde: '🌤 Tarde', noite: '🌙 Noite' };
  return map[turno] || turno;
}

// Guard de autenticação
function requireAuth(tipo) {
  const sessao = getSessao();
  if (!sessao || sessao.tipo !== tipo) {
    window.location.href = 'index.html';
    return false;
  }
  return true;
}
