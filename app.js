const state = { questions: [], current: 0, scores: { a: 0, b: 0 }, selected: null, revealed: false, awarded: false };
const $ = (selector) => document.querySelector(selector);

async function loadQuestions() {
  try {
    const response = await fetch('questions.json');
    if (!response.ok) throw new Error('Não foi possível carregar questions.json');
    const data = await response.json();
    state.questions = data.questions;
    renderQuestion();
  } catch (error) {
    $('#questionText').textContent = 'Não foi possível carregar as perguntas.';
    $('#hintText').textContent = 'Abra o projeto por um servidor local para carregar o arquivo JSON.';
    console.error(error);
  }
}

function renderQuestion() {
  const question = state.questions[state.current];
  state.selected = null; state.revealed = false; state.awarded = false;
  $('#questionNumber').textContent = `Pergunta ${String(state.current + 1).padStart(2, '0')}`;
  $('#questionCategory').textContent = question.category;
  $('#questionText').textContent = question.question;
  $('#roundBadge').textContent = `${String(state.current + 1).padStart(2, '0')} / ${String(state.questions.length).padStart(2, '0')}`;
  $('#answers').innerHTML = question.alternatives.map((alternative, index) => `<button class="answer-button" data-index="${index}" type="button"><span class="answer-letter">${String.fromCharCode(65 + index)}</span>${alternative}</button>`).join('');
  document.querySelectorAll('.answer-button').forEach((button) => button.addEventListener('click', () => selectAnswer(button)));
  $('#revealButton').disabled = false; $('#revealButton').textContent = 'Confirmar resposta ↗'; $('#nextButton').disabled = true; $('#pointsForm').hidden = true; $('#hintText').textContent = 'Escolha uma alternativa e confirme quando estiver pronto.';
  updateStateMessage('Aguardando resposta', 'Revele a resposta para liberar a pontuação.', '?');
}

function selectAnswer(button) { if (state.revealed) return; document.querySelectorAll('.answer-button').forEach((item) => item.classList.remove('selected')); button.classList.add('selected'); state.selected = Number(button.dataset.index); $('#hintText').textContent = 'Alternativa selecionada. Revele a resposta para conferir.'; }
function revealAnswer() {
  if (state.selected === null) { showToast('Escolha uma alternativa para confirmar.'); return; }
  state.revealed = true; const correct = state.questions[state.current].correct;
  document.querySelectorAll('.answer-button').forEach((button) => { const index = Number(button.dataset.index); if (index === correct) button.classList.add('correct'); else if (index === state.selected) button.classList.add('wrong'); button.disabled = true; });
  const isCorrect = state.selected === correct; updateStateMessage(isCorrect ? 'Resposta correta!' : 'Resposta incorreta', isCorrect ? 'Agora escolha o time que receberá os pontos.' : 'A rodada pode seguir para a próxima pergunta.', isCorrect ? '✓' : '×');
  $('#pointsForm').hidden = !isCorrect; $('#nextButton').disabled = !isCorrect; $('#revealButton').disabled = true; $('#hintText').textContent = isCorrect ? 'Pontue o time que acertou a pergunta.' : 'A resposta correta está destacada em verde.';
}
function updateStateMessage(title, description, icon) { $('#answerState').innerHTML = `<span class="state-icon">${icon}</span><div><strong>${title}</strong><p>${description}</p></div>`; }
function award(team) { if (!state.revealed || state.awarded) return; const points = Math.max(0, Number($('#pointsInput').value) || 0); state.scores[team] += points; state.awarded = true; $('#scoreA').textContent = String(state.scores.a).padStart(2, '0'); $('#scoreB').textContent = String(state.scores.b).padStart(2, '0'); $('#pointsForm').hidden = true; $('#nextButton').disabled = false; updateStateMessage(`+${points} pontos para o Time ${team.toUpperCase()}`, 'Pontuação registrada. Avance quando quiser.', '✓'); showToast(`Time ${team.toUpperCase()} recebeu ${points} pontos.`); }
function nextQuestion() { if (!state.awarded) return; if (state.current < state.questions.length - 1) { state.current += 1; renderQuestion(); } else { $('#statusLabel').textContent = 'Jogo concluído'; $('#nextButton').disabled = true; showToast('Todas as perguntas foram respondidas.'); } }
function resetGame() { state.current = 0; state.scores = { a: 0, b: 0 }; $('#scoreA').textContent = '00'; $('#scoreB').textContent = '00'; $('#statusLabel').textContent = 'Jogo em andamento'; renderQuestion(); }
function showToast(message) { const toast = $('#toast'); toast.textContent = message; toast.classList.add('show'); window.clearTimeout(showToast.timeout); showToast.timeout = window.setTimeout(() => toast.classList.remove('show'), 2300); }

$('#revealButton').addEventListener('click', revealAnswer); $('#nextButton').addEventListener('click', nextQuestion); $('#resetButton').addEventListener('click', resetGame); document.querySelectorAll('.team-action').forEach((button) => button.addEventListener('click', () => award(button.dataset.team))); loadQuestions();
