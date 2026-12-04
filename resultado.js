const $ = (selector) => document.querySelector(selector);
const storageKey = 'placarQuizState';
const saved = JSON.parse(sessionStorage.getItem(storageKey) || '{}');
const state = { questions: [], current: Number(saved.current || 0), scores: saved.scores || { a: 0, b: 0 }, names: saved.names || { a: 'Time A', b: 'Time B' }, selected: Number(saved.selected), correct: 0, awarded: Boolean(saved.awarded) };

function persist() { sessionStorage.setItem(storageKey, JSON.stringify({ current: state.current, scores: state.scores, names: state.names, selected: state.selected, awarded: state.awarded })); }
function showToast(message) { const toast = $('#toast'); toast.textContent = message; toast.classList.add('show'); window.clearTimeout(showToast.timeout); showToast.timeout = window.setTimeout(() => toast.classList.remove('show'), 2200); }
function renderScores() { $('#scoreA').textContent = state.scores.a; $('#scoreB').textContent = state.scores.b; $('#teamANameLabel').textContent = state.names.a; $('#teamBNameLabel').textContent = state.names.b; $('#teamAActionLabel').textContent = state.names.a; $('#teamBActionLabel').textContent = state.names.b; }
function render() {
  const question = state.questions[state.current];
  state.correct = question.correct;
  const isCorrect = state.selected === state.correct;
  $('#questionNumber').textContent = `Pergunta ${String(state.current + 1).padStart(2, '0')}`;
  $('#questionCategory').textContent = question.category;
  $('#questionText').textContent = question.question;
  $('#selectedAnswer').textContent = question.alternatives[state.selected] || 'Nenhuma opção';
  $('#correctAnswer').textContent = question.alternatives[state.correct];
  $('#resultIcon').textContent = isCorrect ? '✓' : '🥧';
  $('#resultIcon').classList.toggle('pie-result', !isCorrect);
  $('#resultKicker').textContent = isCorrect ? 'Resposta correta' : 'Torta voando';
  $('#resultTitle').textContent = isCorrect ? 'Você acertou!' : 'Torta na cara!';
  $('#resultFeedback').textContent = isCorrect ? 'A resposta correta vale 1 ponto.' : 'Nenhum ponto é somado nesta rodada. A torta ficou para a próxima!';
  $('#awardBlock').hidden = !isCorrect || state.awarded;
  $('#nextButton').hidden = isCorrect && !state.awarded;
  $('#nextLabel').textContent = state.current < state.questions.length - 1 ? 'Próxima pergunta' : 'Finalizar jogo';
  if (state.awarded) $('#nextButton').hidden = false;
  renderScores();
}
function award(team) { if (state.awarded) return; state.scores[team] += 1; state.awarded = true; persist(); render(); showToast(`1 ponto para o Time ${team.toUpperCase()}.`); }
function next() { sessionStorage.setItem(storageKey, JSON.stringify({ current: state.current + 1, scores: state.scores, names: state.names, selected: null, awarded: false })); window.location.href = state.current < state.questions.length - 1 ? 'index.html?play=1' : 'final.html'; }
function reset() { sessionStorage.removeItem(storageKey); window.location.href = 'index.html'; }

async function init() { const response = await fetch('perguntas_300_parte4.json'); const data = await response.json(); state.questions = data.map((item, index) => ({ id: index + 1, category: item.tema, question: item.pergunta, alternatives: item.alternativas, correct: item.respostaCorreta, source: item.fonte })); if (!Number.isInteger(state.selected)) state.selected = -1; render(); }
document.querySelectorAll('.team-action').forEach((button) => button.addEventListener('click', () => award(button.dataset.team)));
$('#nextButton').addEventListener('click', next); $('#resetButton').addEventListener('click', reset); init();
