const $ = (selector) => document.querySelector(selector);
const storageKey = 'placarQuizState';
const saved = JSON.parse(sessionStorage.getItem(storageKey) || '{}');
const state = { questions: [], current: Number(saved.current || 0), scores: saved.scores || { a: 0, b: 0 }, names: saved.names || { a: 'Time A', b: 'Time B' }, selected: null };

function persist() { sessionStorage.setItem(storageKey, JSON.stringify({ current: state.current, scores: state.scores, names: state.names, selected: state.selected, awarded: false })); }
function showToast(message) { const toast = $('#toast'); toast.textContent = message; toast.classList.add('show'); window.clearTimeout(showToast.timeout); showToast.timeout = window.setTimeout(() => toast.classList.remove('show'), 2200); }
function renderScores() { $('#scoreA').textContent = state.scores.a; $('#scoreB').textContent = state.scores.b; $('#teamANameLabel').textContent = state.names.a; $('#teamBNameLabel').textContent = state.names.b; }
function renderQuestion() {
  const question = state.questions[state.current];
  state.selected = null;
  $('#questionNumber').textContent = `Pergunta ${String(state.current + 1).padStart(2, '0')}`;
  $('#questionCategory').textContent = question.category;
  $('#questionText').textContent = question.question;
  $('#answers').innerHTML = question.alternatives.map((alternative, index) => `<button class="answer-button" data-index="${index}" type="button"><span class="answer-letter">${String.fromCharCode(65 + index)}</span>${alternative}</button>`).join('');
  document.querySelectorAll('.answer-button').forEach((button) => button.addEventListener('click', () => selectAnswer(button)));
  renderScores();
}
function selectAnswer(button) { document.querySelectorAll('.answer-button').forEach((item) => item.classList.remove('selected')); button.classList.add('selected'); state.selected = Number(button.dataset.index); $('#hintText').textContent = 'Alternativa selecionada. Confirme para ver o resultado.'; }
function confirmAnswer() { if (state.selected === null) { showToast('Escolha uma alternativa para confirmar.'); return; } persist(); window.location.href = 'resultado.html'; }
function startGame(event) { event.preventDefault(); state.names = { a: $('#teamAInput').value.trim() || 'Time A', b: $('#teamBInput').value.trim() || 'Time B' }; state.current = 0; state.scores = { a: 0, b: 0 }; persist(); window.location.href = 'index.html?play=1'; }
function resetGame() { sessionStorage.removeItem(storageKey); window.location.href = 'index.html'; }

async function init() { const response = await fetch('perguntas_300_parte4.json'); const data = await response.json(); state.questions = data.map((item, index) => ({ id: index + 1, category: item.tema, question: item.pergunta, alternatives: item.alternativas, correct: item.respostaCorreta, source: item.fonte })); if (new URLSearchParams(location.search).has('finished')) { showToast('Jogo concluído.'); } renderQuestion(); }
const isPlaying = new URLSearchParams(location.search).get('play') === '1';
document.body.classList.toggle('is-playing', isPlaying);
$('#statusLabel').textContent = isPlaying ? 'Jogo em andamento' : 'Preparação';
$('#revealButton').addEventListener('click', confirmAnswer); $('#resetButton').addEventListener('click', resetGame);
if (isPlaying) { init(); } else { $('#setupForm').addEventListener('submit', startGame); $('#teamAInput').focus(); }
